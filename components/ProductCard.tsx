import Link from "next/link"; import type { Product } from "@/lib/types"; import { egp } from "@/lib/format"; import AddToCartButton from "./AddToCartButton";
export default function ProductCard({ product }: { product: Product }) {
  const discount = product.compare_at_price && Number(product.compare_at_price) > Number(product.price)
    ? Math.round((1 - Number(product.price) / Number(product.compare_at_price)) * 100) : 0;
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border bg-white shadow-sm transition hover:shadow-md">
      <Link href={`/product/${product.id}`} className="relative block aspect-square bg-gray-50">
        {product.image_url ? <img src={product.image_url} alt={product.name} className="h-full w-full object-contain p-3" /> : <span className="flex h-full items-center justify-center text-5xl">📦</span>}
        {discount > 0 && <span className="absolute top-2 right-2 rounded-full bg-red-600 px-2 py-0.5 text-xs font-bold text-white">خصم {discount}%</span>}
      </Link>
      <div className="flex flex-1 flex-col gap-1 p-3">
        <p className="text-xs font-bold text-brand-blue">{product.brand}</p>
        <Link href={`/product/${product.id}`} className="line-clamp-2 min-h-[2.5rem] text-sm font-semibold text-gray-900">{product.name}</Link>
        <p className="mt-auto text-lg font-extrabold text-brand-deep">{egp(Number(product.price))}</p>
        {discount > 0 && <p className="text-sm text-gray-400 line-through">{egp(Number(product.compare_at_price))}</p>}
        <p className="text-xs text-gray-500">{product.stock > 0 ? "متوفر" : "غير متوفر حاليًا"}</p>
        <AddToCartButton product={product} className="mt-2 w-full" />
      </div>
    </article>
  );
}
