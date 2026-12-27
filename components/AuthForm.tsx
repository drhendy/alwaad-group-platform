"use client";
import { useState } from "react"; import Link from "next/link"; import { createBrowserClient } from "@supabase/ssr";
export default function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const [email, setEmail] = useState(""); const [password, setPassword] = useState("");
  const [msg, setMsg] = useState(""); const [busy, setBusy] = useState(false);
  const configured = Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setMsg("");
    const sb = createBrowserClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);
    if (mode === "signup") {
      const { error } = await sb.auth.signUp({ email, password, options: { emailRedirectTo: `${location.origin}/auth/callback` } });
      setMsg(error ? error.message : "تم إنشاء الحساب كمستخدم عادي. لو وصلك بريد تأكيد، فعّله ثم سجّل دخولك.");
    } else {
      const { error } = await sb.auth.signInWithPassword({ email, password });
      if (error) setMsg(error.message);
      else { const next = new URLSearchParams(location.search).get("next") || "/admin"; location.href = next; return; }
    }
    setBusy(false);
  }
  return (
    <div className="mx-auto max-w-md rounded-3xl border bg-white p-6 shadow-sm">
      <h1 className="text-2xl font-extrabold text-brand-deep">{mode === "login" ? "تسجيل الدخول" : "إنشاء حساب"}</h1>
      {mode === "signup" && <p className="mt-3 rounded-xl bg-sky-50 p-3 text-sm leading-6 text-sky-900">إنشاء الحساب للشراء كمستخدم عادي. حسابات فريق العمل (مدير مبيعات أو مندوب) يفعّلها الأدمن بنفسه بعد إنشاء الحساب.</p>}
      {!configured && <p className="mt-3 rounded-xl bg-amber-50 p-3 text-sm text-amber-900">الحسابات هتتفعّل بعد توصيل قاعدة بيانات المتجر (Supabase) من إدارة المنصة.</p>}
      <form onSubmit={submit} className="mt-5 space-y-3">
        <input required type="email" dir="ltr" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="البريد الإلكتروني" className="w-full rounded-lg border px-3 py-2.5 text-left" />
        <input required type="password" dir="ltr" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="كلمة المرور" className="w-full rounded-lg border px-3 py-2.5 text-left" />
        {msg && <p className="rounded-xl bg-gray-50 p-3 text-sm">{msg}</p>}
        <button disabled={busy || !configured} className="w-full rounded-lg bg-brand-blue py-3 font-extrabold text-white disabled:bg-gray-300">{busy ? "جارٍ التنفيذ…" : mode === "login" ? "دخول" : "إنشاء الحساب"}</button>
      </form>
      <p className="mt-4 text-center text-sm">{mode === "login" ? <>لسه معندكش حساب؟ <Link href="/signup" className="font-bold text-brand-blue">إنشاء حساب</Link></> : <>عندك حساب؟ <Link href="/login" className="font-bold text-brand-blue">تسجيل الدخول</Link></>}</p>
    </div>
  );
}
