"use client";
import Link from "next/link"; import { useEffect, useState } from "react"; import { CART_KEY, readCart, type CartItem } from "@/components/AddToCartButton"; import { egp } from "@/lib/format";
export default function CartPage() {
  const [items, setItems] = useState<CartItem[]>([]);
  useEffect(() => setItems(readCart()), []);
  const save = (next: CartItem[]) => { setItems(next); localStorage.setItem(CART_KEY, JSON.stringify(next)); window.dispatchEvent(new Event("alwaad-cart")); };
  const total = items.reduce((s, i) => s + i.price * i.qty, 0);
  if (items.length === 0) return <div className="rounded-3xl border border-dashed bg-white px-4 py-14 text-center"><p className="text-5xl">🛒</p><p className="mt-3 text-lg font-bold">سلتك فاضية</p><Link href="/" className="mt-4 inline-block rounded-lg bg-brand-blue px-5 py-2 font-bold text-white">تصفح المنتجات</Link></div>;
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
      <div className="space-y-3">
        <h1 className="text-2xl font-extrabold text-brand-deep">سلة التسوق</h1>
        {items.map((i) => (
          <div key={i.id} className="flex items-center gap-3 rounded-2xl border bg-white p-3 shadow-sm">
            {i.image_url ? <img src={i.image_url} alt={i.name} className="h-20 w-20 rounded-xl object-contain" /> : <span className="flex h-20 w-20 items-center justify-center rounded-xl bg-gray-50 text-3xl">📦</span>}
            <div className="min-w-0 flex-1"><p className="text-xs font-bold text-brand-blue">{i.brand}</p><p className="truncate font-semibold">{i.name}</p><p className="font-extrabold text-brand-deep">{egp(i.price * i.qty)}</p></div>
            <div className="flex items-center gap-2">
              <button aria-label="إنقاص" onClick={() => save(items.map((x) => x.id === i.id ? { ...x, qty: Math.max(1, x.qty - 1) } : x))} className="h-8 w-8 rounded-lg border font-bold">−</button>
              <span className="w-6 text-center font-bold">{i.qty}</span>
              <button aria-label="زيادة" onClick={() => save(items.map((x) => x.id === i.id ? { ...x, qty: x.qty + 1 } : x))} className="h-8 w-8 rounded-lg border font-bold">+</button>
              <button onClick={() => save(items.filter((x) => x.id !== i.id))} className="rounded-lg px-2 py-1 text-sm font-bold text-red-600">حذف</button>
            </div>
          </div>
        ))}
      </div>
      <aside className="h-fit rounded-3xl border bg-white p-5 shadow-sm">
        <h2 className="text-lg font-extrabold">ملخص الطلب</h2>
        <div className="mt-3 flex justify-between text-sm"><span>الإجمالي</span><b>{egp(total)}</b></div>
        <div className="mt-4 rounded-2xl bg-amber-50 p-4 text-sm leading-6 text-amber-900">
          <b>خطوة الدفع لسه ما اتفعّلتش.</b><br />بنجهز خطة الدفع الخاصة بالمتجر، وهتظهر هنا أول ما تعتمد. لحد وقتها تقدر تحتفظ بمنتجاتك في السلة أو تتواصل مع الفرع.
        </div>
        <button disabled className="mt-4 w-full cursor-not-allowed rounded-lg bg-gray-300 py-3 font-extrabold text-gray-600">إتمام الشراء — قريبًا</button>
      </aside>
    </div>
  );
}
