import { NextResponse, type NextRequest } from "next/server";
import { getAuthServerClient, getCurrentUser } from "@/lib/auth";
// سلة محفوظة مرتبطة بحساب العميل المسجل (الزائر تُحفظ سلته في متصفحه).
export async function GET() {
  const user = await getCurrentUser(); const sb = getAuthServerClient();
  if (!user || !sb) return NextResponse.json({ saved: null, loggedIn: false });
  const { data } = await sb.from("saved_carts").select("items, updated_at").eq("user_id", user.id).maybeSingle();
  return NextResponse.json({ saved: data ? { items: data.items, saved_at: data.updated_at } : null, loggedIn: true });
}
export async function PUT(req: NextRequest) {
  const user = await getCurrentUser(); const sb = getAuthServerClient();
  if (!user || !sb) return NextResponse.json({ error: "سجّل دخولك الأول عشان تحفظ السلة على حسابك" }, { status: 401 });
  const b = await req.json().catch(() => ({}));
  const items = Array.isArray(b.items) ? b.items.slice(0, 100) : [];
  const { error } = await sb.from("saved_carts")
    .upsert({ user_id: user.id, items, updated_at: new Date().toISOString() }, { onConflict: "user_id" });
  return error ? NextResponse.json({ error: error.message }, { status: 400 }) : NextResponse.json({ ok: true });
}
export async function DELETE() {
  const user = await getCurrentUser(); const sb = getAuthServerClient();
  if (!user || !sb) return NextResponse.json({ ok: true });
  await sb.from("saved_carts").delete().eq("user_id", user.id);
  return NextResponse.json({ ok: true });
}
