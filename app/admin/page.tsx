import Link from "next/link";
import { authConfigured, getAccess, getAuthServerClient, getCurrentUser } from "@/lib/auth";
import { hasPerm, isStaff, ROLE_LABELS, type Profile } from "@/lib/permissions";
import AdminClient from "./AdminClient";
import type { Order, Product, Sale } from "@/lib/types";
export const dynamic = "force-dynamic";
export default async function AdminPage() {
  if (!authConfigured()) return (
    <div className="mx-auto max-w-2xl rounded-3xl border bg-white p-6 shadow-sm">
      <h1 className="text-2xl font-extrabold text-brand-deep">مساحة عمل الوعد جروب</h1>
      <p className="mt-3 leading-7 text-gray-700">المنصة مبنية وجاهزة، ولسه محتاجة توصيل قاعدة بياناتها الحقيقية (Supabase) عشان الحسابات وإضافة المنتجات والمبيعات تشتغل وتحفظ لكل الزوار.</p>
      <ol className="mt-4 list-decimal space-y-2 pr-5 leading-7 text-gray-700">
        <li>أنشئ مشروع Supabase جديدًا خاصًا بالوعد جروب.</li>
        <li>شغّل ملف <code dir="ltr">supabase/schema.sql</code> في SQL Editor.</li>
        <li>ضع متغيرات Supabase في إعدادات Vercel ثم أعد النشر.</li>
        <li>أنشئ حسابك من صفحة إنشاء الحساب ببريد المشرف المسجل في ملف SQL، ثم ادخل هنا.</li>
      </ol>
    </div>
  );
  const user = await getCurrentUser();
  if (!user) return <div className="mx-auto max-w-md rounded-3xl border bg-white p-6 text-center shadow-sm"><p className="font-bold">سجّل دخولك الأول عشان تدخل مساحة العمل.</p><Link href="/login?next=/admin" className="mt-4 inline-block rounded-lg bg-brand-blue px-5 py-2 font-bold text-white">تسجيل الدخول</Link></div>;
  const ctx = await getAccess();
  if (!ctx || !isStaff(ctx.access)) return (
    <div className="mx-auto max-w-md rounded-3xl border bg-white p-6 text-center shadow-sm">
      <p className="text-4xl">🔒</p>
      <p className="mt-2 font-bold">{ctx?.access.status === "suspended" ? "حسابك موقوف مؤقتًا من إدارة المنصة." : "حسابك مستخدم عادي، ومساحة العمل لفريق المنصة فقط."}</p>
      <p className="mt-1 text-sm text-gray-500">لو إنت من فريق الوعد جروب، اطلب من الأدمن يرقّي حسابك ويضبط صلاحياتك من لوحة الإدارة.</p>
      <p className="mt-1 text-sm text-gray-500" dir="ltr">{user.email}</p>
      <Link href="/" className="mt-4 inline-block rounded-lg bg-brand-blue px-5 py-2 font-bold text-white">رجوع للمتجر</Link>
    </div>
  );
  const { access } = ctx;
  const sb = getAuthServerClient()!;
  const canProducts = ["create_product","edit_product","edit_price","delete_product","publish_product","record_sale","export_reports"].some((k) => hasPerm(access, k as never));
  const [{ data: products }, { data: sales }, { data: privates }, { data: profiles }, { data: orders }] = await Promise.all([
    canProducts ? sb.from("products").select("*").order("created_at", { ascending: false }) : Promise.resolve({ data: [] }),
    hasPerm(access, "view_sales") ? sb.from("sales").select("*").order("sold_at", { ascending: false }) : Promise.resolve({ data: [] }),
    hasPerm(access, "view_cost") ? sb.from("product_private").select("*") : Promise.resolve({ data: [] }),
    access.isAdmin ? sb.from("profiles").select("*").order("created_at", { ascending: true }) : Promise.resolve({ data: [] }),
    hasPerm(access, "manage_orders")
      ? sb.from("orders").select("*, items:order_items(*)").order("created_at", { ascending: false }).limit(200)
      : Promise.resolve({ data: [] }),
  ]);
  const sortedOrders = ((orders ?? []) as Order[]).sort((a, b) =>
    (a.status === "new" ? 0 : 1) - (b.status === "new" ? 0 : 1) ||
    String(b.created_at).localeCompare(String(a.created_at)));
  const costById = new Map(((privates ?? []) as { product_id: string; cost: number }[]).map((r) => [r.product_id, Number(r.cost)]));
  const merged = ((products ?? []) as Record<string, unknown>[]).map((p) => ({ ...p, cost: costById.get(String(p.id)) ?? 0 })) as Product[];
  return (
    <AdminClient
      initialProducts={merged}
      initialSales={(sales ?? []) as Sale[]}
      initialUsers={(profiles ?? []) as Profile[]}
      initialOrders={sortedOrders}
      access={access}
      roleLabel={ROLE_LABELS[access.role]}
    />
  );
}
