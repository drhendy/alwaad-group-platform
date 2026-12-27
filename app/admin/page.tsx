import Link from "next/link"; import { authConfigured, getAuthServerClient, getCurrentAdmin, getCurrentUser } from "@/lib/auth"; import AdminClient from "./AdminClient"; import type { Product, Sale } from "@/lib/types";
export const dynamic = "force-dynamic";
export default async function AdminPage() {
  if (!authConfigured()) return (
    <div className="mx-auto max-w-2xl rounded-3xl border bg-white p-6 shadow-sm">
      <h1 className="text-2xl font-extrabold text-brand-deep">مساحة عمل الوعد جروب</h1>
      <p className="mt-3 leading-7 text-gray-700">المنصة مبنية وجاهزة، ولسه محتاجة توصيل قاعدة بياناتها الحقيقية (Supabase) عشان الحسابات وإضافة المنتجات والمبيعات تشتغل وتحفظ لكل الزوار.</p>
      <ol className="mt-4 list-decimal space-y-2 pr-5 leading-7 text-gray-700">
        <li>أنشئ مشروع Supabase جديدًا خاصًا بالوعد جروب.</li>
        <li>شغّل ملف <code dir="ltr">supabase/schema.sql</code> في SQL Editor.</li>
        <li>ضع <code dir="ltr">NEXT_PUBLIC_SUPABASE_URL</code> و<code dir="ltr">NEXT_PUBLIC_SUPABASE_ANON_KEY</code> و<code dir="ltr">SUPABASE_ANON_KEY</code> في إعدادات Vercel ثم أعد النشر.</li>
        <li>أنشئ حسابك من صفحة إنشاء الحساب ببريد المشرف المسجل في ملف SQL، ثم ادخل هنا.</li>
      </ol>
      <p className="mt-4 rounded-xl bg-sky-50 p-3 text-sm text-sky-900">بعد اعتماد الموقع، الخطوة التالية رفع منتجات قناة تيليجرام الوعد جروب (صورة واسم ومواصفات وسعر ورابط المنشور) من نموذج الإضافة هنا.</p>
    </div>
  );
  const user = await getCurrentUser();
  if (!user) return <div className="mx-auto max-w-md rounded-3xl border bg-white p-6 text-center shadow-sm"><p className="font-bold">سجّل دخولك الأول عشان تدخل مساحة العمل.</p><Link href="/login?next=/admin" className="mt-4 inline-block rounded-lg bg-brand-blue px-5 py-2 font-bold text-white">تسجيل الدخول</Link></div>;
  const admin = await getCurrentAdmin();
  if (!admin) return <div className="mx-auto max-w-md rounded-3xl border bg-white p-6 text-center shadow-sm"><p className="text-4xl">🔒</p><p className="mt-2 font-bold">مساحة العمل متاحة لصاحب المنصة فقط.</p><p className="mt-1 text-sm text-gray-500" dir="ltr">{user.email}</p></div>;
  const sb = getAuthServerClient()!;
  const [{ data: products }, { data: sales }, { data: privates }] = await Promise.all([
    sb.from("products").select("*").order("created_at", { ascending: false }),
    sb.from("sales").select("*").order("sold_at", { ascending: false }),
    sb.from("product_private").select("*"),
  ]);
  const costById = new Map((privates ?? []).map((r: { product_id: string; cost: number }) => [r.product_id, Number(r.cost)]));
  const merged = (products ?? []).map((p: Record<string, unknown>) => ({ ...p, cost: costById.get(String(p.id)) ?? 0 })) as Product[];
  return <AdminClient initialProducts={merged} initialSales={(sales ?? []) as Sale[]} email={admin.email ?? ""} />;
}
