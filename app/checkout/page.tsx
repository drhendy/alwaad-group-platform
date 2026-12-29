"use client";
import Link from "next/link"; import { useEffect, useState } from "react";
import { readCart, clearCart, type CartItem } from "@/components/AddToCartButton";
import { egp } from "@/lib/format";
import { GOVERNORATES, normalizeEgyptianMobile } from "@/lib/orders";

export default function CheckoutPage() {
  const [items, setItems] = useState<CartItem[]>([]);
  const [form, setForm] = useState({ customer_name: "", phone: "", whatsapp: "", governorate: "", address: "", notes: "" });
  const [msg, setMsg] = useState(""); const [busy, setBusy] = useState(false);
  const [done, setDone] = useState<{ order_number: string; total: number } | null>(null);
  useEffect(() => setItems(readCart()), []);
  const total = items.reduce((s, i) => s + i.price * i.qty, 0);
  const input = "w-full rounded-lg border px-3 py-2.5 text-sm";
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  async function submit(e: React.FormEvent) {
    e.preventDefault(); setMsg("");
    if (form.customer_name.trim().length < 2) { setMsg("اكتب اسمك بالكامل"); return; }
    if (!normalizeEgyptianMobile(form.phone)) { setMsg("اكتب رقم موبايل مصري صحيح (11 رقم يبدأ بـ01)"); return; }
    if (form.whatsapp.trim() && !normalizeEgyptianMobile(form.whatsapp)) { setMsg("رقم الواتساب مش صحيح، راجعه أو سيبه فاضي"); return; }
    if (!form.governorate) { setMsg("اختر المحافظة"); return; }
    if (form.address.trim().length < 5) { setMsg("اكتب العنوان بالتفصيل"); return; }
    setBusy(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, items: items.map((i) => ({ id: i.id, qty: i.qty })) }),
      });
      const data = await res.json();
      if (!res.ok) { setMsg(data.error ?? "تعذر إرسال الطلب، جرّب تاني"); setBusy(false); return; }
      clearCart(); fetch("/api/cart", { method: "DELETE" }).catch(() => {});
      setDone({ order_number: data.order_number, total: Number(data.total) || total });
    } catch { setMsg("تعذر إرسال الطلب، اتأكد من النت وجرّب تاني"); }
    setBusy(false);
  }

  if (done) return (
    <div className="mx-auto max-w-lg rounded-3xl border bg-white p-8 text-center shadow-sm">
      <p className="text-5xl">✅</p>
      <h1 className="mt-3 text-2xl font-extrabold text-brand-deep">وصلنا طلبك، شكرًا ليك!</h1>
      <p className="mt-3 text-lg">رقم الطلب: <b dir="ltr">{done.order_number}</b></p>
      <p className="mt-1">إجمالي الطلب: <b className="text-brand-deep">{egp(done.total)}</b></p>
      <p className="mt-3 leading-7 text-gray-600">فريق متجر الوعد جروب هيتواصل معاك على رقمك لتأكيد الطلب والسعر النهائي وترتيب التوصيل. مفيش أي دفع إلكتروني مطلوب دلوقتي.</p>
      <Link href="/" className="mt-5 inline-block rounded-lg bg-brand-blue px-5 py-2 font-bold text-white">كمل تصفح المنتجات</Link>
    </div>
  );

  if (items.length === 0) return (
    <div className="mx-auto max-w-lg rounded-3xl border bg-white p-8 text-center shadow-sm">
      <p className="text-5xl">🛒</p><h1 className="mt-3 text-2xl font-extrabold text-brand-deep">سلتك فاضية</h1>
      <p className="mt-2 leading-7 text-gray-600">ضيف المنتجات اللي محتاجها للسلة الأول، وبعدين ارجع هنا لإتمام الطلب.</p>
      <Link href="/" className="mt-5 inline-block rounded-lg bg-brand-blue px-5 py-2 font-bold text-white">تصفح المنتجات</Link>
    </div>
  );

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
      <section className="rounded-3xl border bg-white p-5 shadow-sm">
        <h1 className="text-2xl font-extrabold text-brand-deep">إتمام الطلب</h1>
        <p className="mt-2 rounded-xl bg-sky-50 p-3 text-sm leading-6 text-sky-900">
          سجّل بياناتك وهنبعت طلبك للمتجر. <b>مفيش دفع إلكتروني</b> — فريق المتجر هيتواصل معاك لتأكيد الطلب والسعر النهائي والتوصيل قبل أي خطوة.
        </p>
        {msg && <p className="mt-3 rounded-xl bg-red-50 p-3 text-sm font-semibold text-red-800">{msg}</p>}
        <form onSubmit={submit} className="mt-4 grid gap-3 sm:grid-cols-2">
          <label className="text-sm font-semibold">الاسم بالكامل *
            <input required value={form.customer_name} onChange={set("customer_name")} placeholder="مثال: أحمد محمد" className={`${input} mt-1`} /></label>
          <label className="text-sm font-semibold">رقم الموبايل *
            <input required dir="ltr" inputMode="tel" value={form.phone} onChange={set("phone")} placeholder="01xxxxxxxxx" className={`${input} mt-1 text-left`} /></label>
          <label className="text-sm font-semibold">رقم الواتساب (لو مختلف)
            <input dir="ltr" inputMode="tel" value={form.whatsapp} onChange={set("whatsapp")} placeholder="اختياري" className={`${input} mt-1 text-left`} /></label>
          <label className="text-sm font-semibold">المحافظة *
            <select required value={form.governorate} onChange={set("governorate")} className={`${input} mt-1`}>
              <option value="">اختر المحافظة</option>
              {GOVERNORATES.map((g) => <option key={g} value={g}>{g}</option>)}
            </select></label>
          <label className="text-sm font-semibold sm:col-span-2">العنوان بالتفصيل *
            <input required value={form.address} onChange={set("address")} placeholder="المدينة / الحي / الشارع / علامة مميزة" className={`${input} mt-1`} /></label>
          <label className="text-sm font-semibold sm:col-span-2">ملاحظات (اختياري)
            <textarea value={form.notes} onChange={set("notes")} rows={3} placeholder="أي حاجة تحب نعرفها عن الطلب أو ميعاد التواصل" className={`${input} mt-1`} /></label>
          <button disabled={busy} className="rounded-lg bg-brand-blue py-3 font-extrabold text-white hover:bg-brand-deep disabled:bg-gray-300 sm:col-span-2">
            {busy ? "جارٍ إرسال الطلب…" : "إرسال الطلب"}
          </button>
          <Link href="/cart" className="text-center text-sm font-bold text-brand-blue underline sm:col-span-2">رجوع للسلة وتعديل المنتجات</Link>
        </form>
      </section>
      <aside className="h-fit rounded-3xl border bg-white p-5 shadow-sm">
        <h2 className="text-lg font-extrabold">ملخص الطلب</h2>
        <div className="mt-3 space-y-3">
          {items.map((i) => (
            <div key={i.id} className="flex items-center gap-3">
              {i.image_url ? <img src={i.image_url} alt={i.name} className="h-14 w-14 rounded-lg object-contain" /> : <span className="flex h-14 w-14 items-center justify-center rounded-lg bg-gray-50 text-2xl">📦</span>}
              <div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold">{i.name}</p><p className="text-xs text-gray-500">{egp(i.price)} × {i.qty}</p></div>
              <b className="text-sm">{egp(i.price * i.qty)}</b>
            </div>
          ))}
        </div>
        <div className="mt-4 flex justify-between border-t pt-3"><span>الإجمالي</span><b className="text-lg text-brand-deep">{egp(total)}</b></div>
        <p className="mt-2 text-xs leading-5 text-gray-500">السعر النهائي ومصاريف التوصيل بيتأكدوا معاك في مكالمة التأكيد من فريق المتجر.</p>
      </aside>
    </div>
  );
}
