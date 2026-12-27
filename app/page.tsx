import Link from "next/link"; import { LOGO_DATA_URI } from "@/lib/logo"; import Image from "next/image"; import { CATEGORIES } from "@/lib/categories"; import { getPublishedProducts } from "@/lib/store"; import Section from "@/components/Section";
export const dynamic = "force-dynamic";
export default async function Home() {
  const products = await getPublishedProducts();
  const offers = products.filter((p) => p.compare_at_price && Number(p.compare_at_price) > Number(p.price));
  const latest = [...products];
  const best = [...products].sort((a, b) => (b.sales_count ?? 0) - (a.sales_count ?? 0));
  return (
    <div>
      <section className="overflow-hidden rounded-3xl bg-gradient-to-l from-brand-deep to-brand-blue text-white">
        <div className="flex flex-col items-center gap-4 px-6 py-10 text-center sm:flex-row sm:text-right">
          <Image src={LOGO_DATA_URI} alt="لوجو الوعد جروب" width={120} height={120} className="rounded-2xl bg-white object-contain p-1" />
          <div>
            <h1 className="text-3xl font-extrabold sm:text-4xl">الوعد جروب</h1>
            <p className="mt-1 text-sky-200">AL.WAAD GROUP · HOME APPLIANCES</p>
            <p className="mt-3 text-lg font-semibold">جهاز أحسن… وسعر أوفر ❤️</p>
            <p className="mt-1 text-sm text-sky-100">أجهزة كهربائية ومنزلية من فرعينا في إسكندرية والقاهرة.</p>
          </div>
        </div>
      </section>
      <section className="mt-10">
        <h2 className="mb-4 text-xl font-extrabold text-brand-deep">تصفح الفئات</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {CATEGORIES.map((c) => (
            <Link key={c.slug} href={`/category/${c.slug}`} className="rounded-2xl border bg-white p-4 text-center shadow-sm transition hover:shadow-md">
              <span className="text-4xl">{c.icon}</span><p className="mt-2 font-bold text-gray-900">{c.name}</p><p className="mt-0.5 text-xs text-gray-500">{c.hint}</p>
            </Link>
          ))}
        </div>
      </section>
      <Section title="🔥 عروض تحبها" products={offers} />
      <Section title="🆕 أحدث المنتجات" products={latest} />
      <Section title="⭐ الأكثر مبيعًا" products={best} />
    </div>
  );
}
