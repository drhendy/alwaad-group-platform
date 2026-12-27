import { NextResponse, type NextRequest } from "next/server"; import { getAuthServerClient, getCurrentAdmin } from "@/lib/auth";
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
async function guard() { const admin = await getCurrentAdmin(); const sb = getAuthServerClient(); return admin && sb ? sb : null; }
export async function POST(req: NextRequest) {
  const sb = await guard(); if (!sb) return NextResponse.json({ error: "إدارة المنصة متاحة لصاحبها فقط" }, { status: 403 });
  const raw = await req.json(); const body = clean(raw);
  if (!body.name) return NextResponse.json({ error: "اسم المنتج مطلوب" }, { status: 400 });
  const { data, error } = await sb.from("products").insert(body).select().single();
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  const cost = Number(raw.cost) || 0;
  await sb.from("product_private").upsert({ product_id: data.id, cost });
  return NextResponse.json({ product: { ...data, cost } });
}
export async function PUT(req: NextRequest) {
  const sb = await guard(); if (!sb) return NextResponse.json({ error: "إدارة المنصة متاحة لصاحبها فقط" }, { status: 403 });
  const raw = await req.json(); const { id } = raw; if (!id) return NextResponse.json({ error: "id مطلوب" }, { status: 400 });
  const { data, error } = await sb.from("products").update(clean(raw)).eq("id", id).select().single();
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  const cost = Number(raw.cost) || 0;
  await sb.from("product_private").upsert({ product_id: id, cost });
  return NextResponse.json({ product: { ...data, cost } });
}
export async function DELETE(req: NextRequest) {
  const sb = await guard(); if (!sb) return NextResponse.json({ error: "إدارة المنصة متاحة لصاحبها فقط" }, { status: 403 });
  const { id } = await req.json();
  const { error } = await sb.from("products").delete().eq("id", id);
  return error ? NextResponse.json({ error: error.message }, { status: 400 }) : NextResponse.json({ ok: true });
}
