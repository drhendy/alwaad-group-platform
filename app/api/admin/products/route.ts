import { NextResponse, type NextRequest } from "next/server";
import { getAccess, getAuthServerClient } from "@/lib/auth";
import { hasPerm } from "@/lib/permissions";
const FIELDS = ["name","brand","category","description","price","compare_at_price","stock","image_url","source_url","is_published","is_featured"] as const;
function clean(body: Record<string, unknown>) {
  const out: Record<string, unknown> = {};
  for (const k of FIELDS) if (k in body) out[k] = body[k];
  if ("price" in out) out.price = Number(out.price) || 0;
  if ("compare_at_price" in out) out.compare_at_price = out.compare_at_price === "" || out.compare_at_price == null ? null : Number(out.compare_at_price);
  if ("stock" in out) out.stock = Math.max(0, parseInt(String(out.stock)) || 0);
  for (const k of ["image_url","source_url"]) if (out[k] === "") out[k] = null;
  return out;
}
const deny = (msg: string) => NextResponse.json({ error: msg }, { status: 403 });
export async function POST(req: NextRequest) {
  const ctx = await getAccess(); const sb = getAuthServerClient();
  if (!ctx || !sb) return deny("سجّل دخولك الأول");
  if (!hasPerm(ctx.access, "create_product")) return deny("ليس لديك صلاحية رفع إعلان جديد");
  const raw = await req.json(); const body = clean(raw);
  if (!body.name) return NextResponse.json({ error: "اسم المنتج مطلوب" }, { status: 400 });
  if (!hasPerm(ctx.access, "publish_product")) body.is_published = false; // يبقى مسودة حتى ينشره من له الصلاحية
  if (!hasPerm(ctx.access, "upload_images")) body.image_url = null;
  const { data, error } = await sb.from("products").insert(body).select().single();
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  let cost = 0;
  if (hasPerm(ctx.access, "view_cost")) {
    cost = Number(raw.cost) || 0;
    await sb.from("product_private").upsert({ product_id: data.id, cost });
  }
  return NextResponse.json({ product: { ...data, cost } });
}
export async function PUT(req: NextRequest) {
  const ctx = await getAccess(); const sb = getAuthServerClient();
  if (!ctx || !sb) return deny("سجّل دخولك الأول");
  const a = ctx.access;
  if (!hasPerm(a, "edit_product") && !hasPerm(a, "edit_price") && !hasPerm(a, "publish_product"))
    return deny("ليس لديك صلاحية تعديل المنتجات");
  const raw = await req.json(); const { id } = raw;
  if (!id) return NextResponse.json({ error: "id مطلوب" }, { status: 400 });
  const { data: old } = await sb.from("products").select("*").eq("id", id).maybeSingle();
  if (!old) return NextResponse.json({ error: "المنتج غير موجود" }, { status: 404 });
  const body = clean(raw);
  const num = (v: unknown) => (v == null ? null : Number(v));
  if ((num(body.price) !== num(old.price) || num(body.compare_at_price) !== num(old.compare_at_price)) && !hasPerm(a, "edit_price"))
    return deny("ليس لديك صلاحية تعديل السعر");
  if ("is_published" in body && Boolean(body.is_published) !== Boolean(old.is_published) && !hasPerm(a, "publish_product"))
    return deny("ليس لديك صلاحية نشر أو إخفاء المنتجات");
  if ("image_url" in body && (body.image_url ?? null) !== (old.image_url ?? null) && !hasPerm(a, "upload_images"))
    return deny("ليس لديك صلاحية تحميل أو تغيير الصور");
  const dataFields = ["name","brand","category","description","stock","source_url","is_featured"] as const;
  if (dataFields.some((k) => k in body && String(body[k] ?? "") !== String(old[k] ?? "")) && !hasPerm(a, "edit_product"))
    return deny("ليس لديك صلاحية تعديل بيانات المنتج");
  const { data, error } = await sb.from("products").update(body).eq("id", id).select().single();
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  let cost = 0;
  if (hasPerm(a, "view_cost")) {
    cost = Number(raw.cost) || 0;
    await sb.from("product_private").upsert({ product_id: id, cost });
  }
  return NextResponse.json({ product: { ...data, cost } });
}
export async function DELETE(req: NextRequest) {
  const ctx = await getAccess(); const sb = getAuthServerClient();
  if (!ctx || !sb) return deny("سجّل دخولك الأول");
  if (!hasPerm(ctx.access, "delete_product")) return deny("ليس لديك صلاحية حذف منتج");
  const { id } = await req.json();
  const { error } = await sb.from("products").delete().eq("id", id);
  return error ? NextResponse.json({ error: error.message }, { status: 400 }) : NextResponse.json({ ok: true });
}
