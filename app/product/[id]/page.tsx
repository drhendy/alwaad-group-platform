import { notFound } from "next/navigation"; import { getProduct } from "@/lib/store"; import { categoryName } from "@/lib/categories"; import { egp } from "@/lib/format"; import AddToCartButton from "@/components/AddToCartButton";
export const dynamic = "force-dynamic";
export default async function ProductPage({ params }: { params: { id: string } }) {
  const product = await getProduct(params.id); if (!product) notFound();
  const discount = product.compare_at_price && Number(product.compare_at_price) > Number(product.price) ? Math.round((1 - Number(product.price) / Number(product.compare_at_price)) * 100) : 0;
  return (
    <div className="grid gap-6 rounded-3xl border bg-white p-5 shadow-sm sm:grid-cols-2">
      <div className="relative aspect-square rounded-2xl bg-gray-50">
        {product.image_url ? <img src={product.image_url} alt={product.name} className="h-full w-full object-contain p-4" /> : <span className="flex h-full items-center justify-center text-7xl">📦</span>}
        {discount > 0 && <span className="absolute top-3 right-3 rounded-full bg-red-600 px-2 py-0.5 text-xs font-bold text-white">خصم {discount}%</span>}
      </div>
      <div>
        <p className="text-sm font-bold text-brand-blue">{product.brand} · {categoryName(product.category)}</p>
        <h1 className="mt-1 text-2xl font-extrabold text-gray-900">{product.name}</h1>
        <p className="mt-4 text-3xl font-extrabold text-brand-deep">{egp(Number(product.price))}</p>
        {discount > 0 && <p className="text-gray-400 line-through">{egp(Number(product.compare_at_price))}</p>}
        <p className="mt-2 text-sm font-semibold">{product.stock > 0 ? `✅ متوفر (${product.stock})` : "❌ غير متوفر حاليًا"}</p>
        {product.description && <div className="mt-4 whitespace-pre-line rounded-2xl bg-gray-50 p-4 text-sm leading-7 text-gray-700">{product.description}</div>}
        <AddToCartButton product={product} className="mt-5 w-full py-3 text-base" />
        <p className="mt-3 text-center text-xs text-gray-500">ضيفه للسلة واعمل إتمام طلب، وفريق المتجر هيتواصل معاك للتأكيد — مفيش دفع إلكتروني.</p>
      </div>
    </div>
  );
}
