import { NextResponse, type NextRequest } from "next/server";
import { getAccess, getAuthServerClient } from "@/lib/auth";
import { defaultPermissions, normalizePermissions, type Role } from "@/lib/permissions";
const deny = (msg: string) => NextResponse.json({ error: msg }, { status: 403 });
export async function GET() {
  const ctx = await getAccess(); const sb = getAuthServerClient();
  if (!ctx || !sb || !ctx.access.isAdmin) return deny("إدارة المستخدمين للأدمن فقط");
  const { data, error } = await sb.from("profiles").select("*").order("created_at", { ascending: true });
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ users: data ?? [] });
}
export async function PUT(req: NextRequest) {
  const ctx = await getAccess(); const sb = getAuthServerClient();
  if (!ctx || !sb || !ctx.access.isAdmin) return deny("إدارة المستخدمين والصلاحيات للأدمن فقط");
  const b = await req.json();
  const roles: Role[] = ["admin", "sales_manager", "delegate", "customer"];
  if (!b.user_id || !roles.includes(b.role)) return NextResponse.json({ error: "بيانات غير صحيحة" }, { status: 400 });
  const { data: target } = await sb.from("profiles").select("*").eq("user_id", b.user_id).maybeSingle();
  if (!target) return NextResponse.json({ error: "المستخدم غير موجود" }, { status: 404 });
  const { data: ownerRow } = await sb.from("admins").select("email").ilike("email", target.email).maybeSingle();
  if (ownerRow && b.role !== "admin")
    return deny("لا يمكن تخفيض أدمن صاحب المنصة");
  const permissions = b.permissions ? normalizePermissions(b.permissions, b.role) : defaultPermissions(b.role);
  const status = b.status === "suspended" && !ownerRow ? "suspended" : "active";
  const { data, error } = await sb.from("profiles")
    .update({ role: b.role, status, permissions }).eq("user_id", b.user_id).select("*").single();
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ user: data });
}
