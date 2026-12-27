// المصادقة عبر Supabase Auth — الإدارة لصاحب المنصة فقط (جدول admins).
import { createServerClient, type CookieOptions } from "@supabase/ssr";
import { cookies } from "next/headers";
import type { SupabaseClient, User } from "@supabase/supabase-js";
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
