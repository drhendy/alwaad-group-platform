import { NextResponse, type NextRequest } from "next/server";
import { getAccess, getAuthServerClient } from "@/lib/auth";
import { hasPerm } from "@/lib/permissions";
const deny = (msg: string) => NextResponse.json({ error: msg }, { status: 403 });
export async function POST(req: NextRequest) {
  const ctx = await getAccess(); const sb = getAuthServerClient();
  if (!ctx || !sb) return deny("سجّل دخولك الأول");
  if (!hasPerm(ctx.access, "record_sale")) return deny("ليس لديك صلاحية تسجيل بيعة");
  const b = await req.json();
  const quantity = Math.max(1, parseInt(String(b.quantity)) || 1);
  const unit_price = Number(b.unit_price) || 0;
  const unit_cost = hasPerm(ctx.access, "view_cost") ? Number(b.unit_cost) || 0 : 0; // قاعدة البيانات تملأ التكلفة داخليًا
  const row = { product_id: b.product_id || null, product_name: String(b.product_name || ""), quantity, unit_price, unit_cost,
    total: unit_price * quantity, profit: (unit_price - unit_cost) * quantity,
    sold_at: b.sold_at || new Date().toISOString().slice(0, 10), notes: b.notes || null };
  if (!row.product_name) return NextResponse.json({ error: "اسم المنتج مطلوب" }, { status: 400 });
  // المخزون وعدّاد المبيعات والتكلفة تُضبط بتريجرات قاعدة البيانات.
  if (hasPerm(ctx.access, "view_sales")) {
    const { data, error } = await sb.from("sales").insert(row).select().single();
    if (error) return NextResponse.json({ error: error.message }, { status: 400 });
    return NextResponse.json({ sale: data });
  }
  const { error } = await sb.from("sales").insert(row);
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ sale: { ...row, id: `local-${Date.now()}`, unit_cost: 0, profit: 0, created_at: new Date().toISOString() } });
}
export async function DELETE(req: NextRequest) {
  const ctx = await getAccess(); const sb = getAuthServerClient();
  if (!ctx || !sb || !ctx.access.isAdmin) return deny("حذف المبيعات للأدمن فقط");
  const { id } = await req.json();
  const { error } = await sb.from("sales").delete().eq("id", id);
  return error ? NextResponse.json({ error: error.message }, { status: 400 }) : NextResponse.json({ ok: true });
}
