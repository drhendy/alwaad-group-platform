import Link from "next/link"; import type { Product } from "@/lib/types"; import ProductCard from "./ProductCard";
export function EmptyState({ title, hint }: { title: string; hint?: string }) {
  return <div className="rounded-2xl border border-dashed bg-white px-4 py-10 text-center"><p className="text-4xl">🛍️</p><p className="mt-2 font-bold text-gray-800">{title}</p>{hint && <p className="mt-1 text-sm text-gray-500">{hint}</p>}</div>;
}
export default function Section({ title, products, href }: { title: string; products: Product[]; href?: string }) {
  return (
    <section className="mt-10">
      <div className="mb-4 flex items-center justify-between"><h2 className="text-xl font-extrabold text-brand-deep">{title}</h2>{href && products.length > 0 && <Link href={href} className="text-sm font-bold text-brand-blue">عرض الكل ←</Link>}</div>
      {products.length === 0 ? <EmptyState title="لسه بنجهز القسم ده" hint="المنتجات هتظهر هنا قريبًا بعد اعتمادها ونشرها من إدارة المتجر." />
        : <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">{products.slice(0, 8).map((p) => <ProductCard key={p.id} product={p} />)}</div>}
    </section>
  );
}
