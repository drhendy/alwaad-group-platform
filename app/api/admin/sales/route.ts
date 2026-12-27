import { NextResponse, type NextRequest } from "next/server"; import { getAuthServerClient, getCurrentAdmin } from "@/lib/auth";
async function guard() { const admin = await getCurrentAdmin(); const sb = getAuthServerClient(); return admin && sb ? sb : null; }
export async function POST(req: NextRequest) {
  const sb = await guard(); if (!sb) return NextResponse.json({ error: "إدارة المنصة متاحة لصاحبها فقط" }, { status: 403 });
  const b = await req.json();
  const quantity = Math.max(1, parseInt(String(b.quantity)) || 1);
  const unit_price = Number(b.unit_price) || 0; const unit_cost = Number(b.unit_cost) || 0;
  const row = { product_id: b.product_id || null, product_name: String(b.product_name || ""), quantity, unit_price, unit_cost,
    total: unit_price * quantity, profit: (unit_price - unit_cost) * quantity,
    sold_at: b.sold_at || new Date().toISOString().slice(0, 10), notes: b.notes || null };
  if (!row.product_name) return NextResponse.json({ error: "اسم المنتج مطلوب" }, { status: 400 });
  const { data, error } = await sb.from("sales").insert(row).select().single();
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  if (row.product_id) {
    const { data: p } = await sb.from("products").select("stock,sales_count").eq("id", row.product_id).maybeSingle();
    if (p) await sb.from("products").update({ stock: Math.max(0, p.stock - quantity), sales_count: (p.sales_count ?? 0) + quantity }).eq("id", row.product_id);
  }
  return NextResponse.json({ sale: data });
}
export async function DELETE(req: NextRequest) {
  const sb = await guard(); if (!sb) return NextResponse.json({ error: "إدارة المنصة متاحة لصاحبها فقط" }, { status: 403 });
  const { id } = await req.json();
  const { error } = await sb.from("sales").delete().eq("id", id);
  return error ? NextResponse.json({ error: error.message }, { status: 400 }) : NextResponse.json({ ok: true });
}
