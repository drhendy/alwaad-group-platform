// المصادقة والصلاحيات عبر Supabase Auth.
// كل حساب جديد مستخدم عادي (customer) بلا أي صلاحية إدارية؛
// الأدمن وحده يرقّيه من لوحة الإدارة إلى مدير مبيعات أو مندوب ويضبط صلاحياته.
import { createServerClient, type CookieOptions } from "@supabase/ssr";
import { cookies } from "next/headers";
import type { SupabaseClient, User } from "@supabase/supabase-js";
import { defaultPermissions, normalizePermissions, type Access, type Profile, type Role } from "./permissions";
const url = () => process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
const key = () => process.env.SUPABASE_ANON_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";
export const authConfigured = () => Boolean(url() && key());
export function getAuthServerClient(): SupabaseClient | null {
  if (!authConfigured()) return null;
  const cookieStore = cookies();
  return createServerClient(url(), key(), {
    cookies: {
      getAll() { return cookieStore.getAll(); },
      setAll(list: { name: string; value: string; options: CookieOptions }[]) {
        try { list.forEach(({ name, value, options }) => cookieStore.set(name, value, options)); } catch {}
      },
    },
  });
}
export async function getCurrentUser(): Promise<User | null> {
  const sb = getAuthServerClient(); if (!sb) return null;
  const { data } = await sb.auth.getUser(); return data.user ?? null;
}
export async function isAdminEmail(email?: string | null): Promise<boolean> {
  if (!email) return false;
  const sb = getAuthServerClient(); if (!sb) return false;
  const { data } = await sb.from("admins").select("email").eq("email", email).maybeSingle();
  return Boolean(data);
}
export async function getCurrentAdmin(): Promise<User | null> {
  const user = await getCurrentUser();
  return user && (await isAdminEmail(user.email)) ? user : null;
}
// يضمن وجود صف profile للمستخدم الحالي (التريجر في قاعدة البيانات ينشئه عادةً عند التسجيل).
export async function ensureProfile(user: User): Promise<Profile | null> {
  const sb = getAuthServerClient(); if (!sb) return null;
  const { data } = await sb.from("profiles").select("*").eq("user_id", user.id).maybeSingle();
  if (data) return data as Profile;
  const { data: inserted } = await sb.from("profiles")
    .insert({ user_id: user.id, email: user.email ?? "", role: "customer", status: "active", permissions: {} })
    .select("*").maybeSingle();
  return (inserted as Profile) ?? null;
}
export async function getAccess(): Promise<{ user: User; access: Access } | null> {
  const user = await getCurrentUser(); if (!user) return null;
  const admin = await isAdminEmail(user.email);
  const profile = await ensureProfile(user);
  const role: Role = admin ? "admin" : ((profile?.role as Role) ?? "customer");
  const status = profile?.status === "suspended" && !admin ? "suspended" : "active";
  const permissions = admin
    ? defaultPermissions("admin")
    : status === "suspended"
      ? normalizePermissions({}, "customer")
      : normalizePermissions(profile?.permissions, role);
  return { user, access: { email: user.email ?? "", role, status, isAdmin: admin, permissions } };
}
