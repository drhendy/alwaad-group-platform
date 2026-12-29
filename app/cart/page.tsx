"use client";
import Link from "next/link"; import { useEffect, useState } from "react";
import {
  readCart, writeCart, readSavedCart, saveCartSnapshot, type CartItem, type SavedCart,
} from "@/components/AddToCartButton";
import { egp } from "@/lib/format";

export default function CartPage() {
  const [items, setItems] = useState<CartItem[]>([]);
  const [saved, setSaved] = useState<SavedCart | null>(null);
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const local = readCart(); setItems(local); setSaved(readSavedCart());
    fetch("/api/cart").then((r) => r.json()).then((d) => {
      if (d?.saved?.items?.length) {
        setSaved(d.saved); saveCartSnapshot(d.saved.items);
        if (local.length === 0) { setItems(d.saved.items); writeCart(d.saved.items); setMsg("رجّعنا سلتك المحفوظة على حسابك ✅"); }
      }
    }).catch(() => {});
  }, []);

  const save = (next: CartItem[]) => { setItems(next); writeCart(next); };
  const total = items.reduce((s, i) => s + i.price * i.qty, 0);

  async function saveForLater() {
    if (items.length === 0) return;
    setBusy(true);
    setSaved(saveCartSnapshot(items));
    let onAccount = false;
    try {
      const res = await fetch("/api/cart", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ items }) });
      onAccount = res.ok;
    } catch {}
    setMsg(onAccount
      ? "اتحفظت سلتك على حسابك ✅ هتلاقيها لما ترجع، حتى من جهاز تاني."
      : "اتحفظت سلتك على الجهاز ده ✅ هتلاقيها لما ترجع من نفس المتصفح. سجّل دخولك لو عايزها محفوظة على حسابك.");
    setBusy(false);
  }
  function restoreSaved() {
    if (!saved?.items?.length) return;
    save(saved.items); setMsg("رجّعنا السلة المحفوظة ✅ تقدر تكمل وتعمل إتمام طلب.");
  }

  if (items.length === 0) return (
    <div className="rounded-3xl border border-dashed bg-white px-4 py-14 text-center">
      <p className="text-5xl">🛒</p><p className="mt-3 text-lg font-bold">سلتك فاضية</p>
      {msg && <p className="mx-auto mt-3 max-w-md rounded-xl bg-sky-50 p-3 text-sm font-semibold text-sky-900">{msg}</p>}
      {saved?.items?.length ? (
        <button onClick={restoreSaved} className="mt-4 rounded-lg bg-brand-blue px-5 py-2 font-bold text-white">
          استرجاع السلة المحفوظة ({saved.items.reduce((s, i) => s + i.qty, 0)} منتج)
        </button>
      ) : null}
      <div><Link href="/" className="mt-4 inline-block rounded-lg border px-5 py-2 font-bold">تصفح المنتجات</Link></div>
    </div>
  );

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
      <div className="space-y-3">
        <h1 className="text-2xl font-extrabold text-brand-deep">سلة التسوق</h1>
        {msg && <p className="rounded-xl bg-sky-50 p-3 text-sm font-semibold text-sky-900">{msg}</p>}
        {items.map((i) => (
          <div key={i.id} className="flex items-center gap-3 rounded-2xl border bg-white p-3 shadow-sm">
            {i.image_url ? <img src={i.image_url} alt={i.name} className="h-20 w-20 rounded-xl object-contain" /> : <span className="flex h-20 w-20 items-center justify-center rounded-xl bg-gray-50 text-3xl">📦</span>}
            <div className="min-w-0 flex-1"><p className="text-xs font-bold text-brand-blue">{i.brand}</p><p className="truncate font-semibold">{i.name}</p><p className="text-sm text-gray-500">{egp(i.price)} للوحدة</p><p className="font-extrabold text-brand-deep">{egp(i.price * i.qty)}</p></div>
            <div className="flex items-center gap-2">
              <button aria-label="إنقاص" onClick={() => save(items.map((x) => x.id === i.id ? { ...x, qty: Math.max(1, x.qty - 1) } : x))} className="h-8 w-8 rounded-lg border font-bold">−</button>
              <span className="w-6 text-center font-bold">{i.qty}</span>
              <button aria-label="زيادة" onClick={() => save(items.map((x) => x.id === i.id ? { ...x, qty: Math.min(99, x.qty + 1) } : x))} className="h-8 w-8 rounded-lg border font-bold">+</button>
              <button onClick={() => save(items.filter((x) => x.id !== i.id))} className="rounded-lg px-2 py-1 text-sm font-bold text-red-600">حذف</button>
            </div>
          </div>
        ))}
        <Link href="/" className="inline-block text-sm font-bold text-brand-blue underline">+ ضيف منتجات تانية</Link>
      </div>
      <aside className="h-fit rounded-3xl border bg-white p-5 shadow-sm">
        <h2 className="text-lg font-extrabold">ملخص الطلب</h2>
        <div className="mt-3 flex justify-between text-sm"><span>عدد المنتجات</span><b>{items.reduce((s, i) => s + i.qty, 0)}</b></div>
        <div className="mt-2 flex justify-between"><span>الإجمالي</span><b className="text-brand-deep">{egp(total)}</b></div>
        <div className="mt-4 rounded-2xl bg-sky-50 p-4 text-sm leading-6 text-sky-900">
          مفيش دفع إلكتروني هنا. دوس <b>إتمام الطلب</b> وسجّل بياناتك، وفريق المتجر هيتواصل معاك لتأكيد الطلب والسعر النهائي والتوصيل.
        </div>
        <Link href="/checkout" className="mt-4 block w-full rounded-lg bg-brand-blue py-3 text-center font-extrabold text-white hover:bg-brand-deep">إتمام الطلب</Link>
        <button disabled={busy} onClick={saveForLater} className="mt-2 w-full rounded-lg border-2 border-brand-blue py-3 font-extrabold text-brand-blue disabled:opacity-50">حفظ السلة</button>
        {saved?.items?.length ? (
          <button onClick={restoreSaved} className="mt-2 w-full rounded-lg bg-gray-100 py-2 text-sm font-bold">
            استرجاع آخر سلة محفوظة ({saved.items.reduce((s, i) => s + i.qty, 0)} منتج)
          </button>
        ) : null}
      </aside>
    </div>
  );
}
