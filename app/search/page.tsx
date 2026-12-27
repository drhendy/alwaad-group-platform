import { getPublishedProducts } from "@/lib/store"; import ProductCard from "@/components/ProductCard"; import { EmptyState } from "@/components/Section";
export const dynamic = "force-dynamic";
export default async function SearchPage({ searchParams }: { searchParams: { q?: string } }) {
  const q = (searchParams.q ?? "").trim();
  const all = await getPublishedProducts();
  const products = q ? all.filter((p) => `${p.name} ${p.brand} ${p.description}`.includes(q)) : all;
  return <div><h1 className="mb-5 text-2xl font-extrabold text-brand-deep">{q ? `نتائج البحث عن «${q}»` : "كل المنتجات"}</h1>
    {products.length === 0 ? <EmptyState title="مفيش منتجات مطابقة لسه" hint="جرّب كلمة تانية، أو ارجع بعد رفع منتجات المتجر." />
    : <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">{products.map((p) => <ProductCard key={p.id} product={p} />)}</div>}</div>;
}
