import { notFound } from "next/navigation"; import { CATEGORIES, categoryName } from "@/lib/categories"; import { getPublishedProducts } from "@/lib/store"; import ProductCard from "@/components/ProductCard"; import { EmptyState } from "@/components/Section";
export const dynamic = "force-dynamic";
export default async function CategoryPage({ params }: { params: { slug: string } }) {
  if (!CATEGORIES.some((c) => c.slug === params.slug)) notFound();
  const products = (await getPublishedProducts()).filter((p) => p.category === params.slug);
  return <div><h1 className="mb-5 text-2xl font-extrabold text-brand-deep">{categoryName(params.slug)}</h1>
    {products.length === 0 ? <EmptyState title="لا توجد منتجات منشورة في الفئة دي لسه" hint="منتجات الوعد جروب هتترفع وتظهر هنا بعد اعتماد الموقع." />
    : <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">{products.map((p) => <ProductCard key={p.id} product={p} />)}</div>}</div>;
}
