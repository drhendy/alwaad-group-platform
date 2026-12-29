import { NextResponse, type NextRequest } from "next/server";
import { getAccess, getAuthServerClient } from "@/lib/auth";
import { hasPerm } from "@/lib/permissions";
import { ORDER_STATUSES, type OrderStatus } from "@/lib/orders";
const deny = (msg: string) => NextResponse.json({ error: msg }, { status: 403 });
// قراءة/تحديث الطلبات بصلاحية manage_orders (الأدمن ومدير المبيعات افتراضيًا).
export async function GET() {
  const ctx = await getAccess(); const sb = getAuthServerClient();
  if (!ctx || !sb) return deny("سجّل دخولك الأول");
  if (!hasPerm(ctx.access, "manage_orders")) return deny("ليس لديك صلاحية إدارة الطلبات");
  const { data, error } = await sb.from("orders")
    .select("*, items:order_items(*)")
    .order("created_at", { ascending: false }).limit(200);
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  const rank = (s: string) => (s === "new" ? 0 : 1);
  const orders = (data ?? []).sort((a, b) =>
    rank(a.status) - rank(b.status) || String(b.created_at).localeCompare(String(a.created_at)));
  return NextResponse.json({ orders });
}
export async function PATCH(req: NextRequest) {
  const ctx = await getAccess(); const sb = getAuthServerClient();
  if (!ctx || !sb) return deny("سجّل دخولك الأول");
  if (!hasPerm(ctx.access, "manage_orders")) return deny("ليس لديك صلاحية إدارة الطلبات");
  const b = await req.json().catch(() => ({}));
  if (!b.id || !ORDER_STATUSES.includes(b.status as OrderStatus))
    return NextResponse.json({ error: "بيانات غير صحيحة" }, { status: 400 });
  const { data, error } = await sb.from("orders")
    .update({ status: b.status, updated_at: new Date().toISOString() })
    .eq("id", b.id).select("*").single();
  return error ? NextResponse.json({ error: error.message }, { status: 400 }) : NextResponse.json({ order: data });
}
