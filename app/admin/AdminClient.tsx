"use client";
import { useMemo, useState } from "react"; import { createBrowserClient } from "@supabase/ssr";
import { CATEGORIES, categoryName } from "@/lib/categories"; import { egp } from "@/lib/format"; import type { Product, Sale } from "@/lib/types";

const empty = { name: "", brand: "", category: "large-appliances", description: "", price: "", compare_at_price: "", cost: "", stock: "1", image_url: "", source_url: "", is_published: true, is_featured: false };
type Form = typeof empty;

export default function AdminClient({ initialProducts, initialSales, email }: { initialProducts: Product[]; initialSales: Sale[]; email: string }) {
  const [products, setProducts] = useState(initialProducts);
  const [sales, setSales] = useState(initialSales);
  const [form, setForm] = useState<Form>(empty);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [msg, setMsg] = useState(""); const [busy, setBusy] = useState(false);
  const [sale, setSale] = useState({ product_id: "", product_name: "", quantity: "1", unit_price: "", unit_cost: "", sold_at: new Date().toISOString().slice(0, 10), notes: "" });
  const [target, setTarget] = useState(() => (typeof window !== "undefined" ? localStorage.getItem("alwaad-monthly-target") ?? "" : ""));

  const month = new Date().toISOString().slice(0, 7);
  const monthSales = useMemo(() => sales.filter((s) => String(s.sold_at).slice(0, 7) === month), [sales, month]);
  const monthRevenue = monthSales.reduce((sum, s) => sum + Number(s.total), 0);
  const monthProfit = monthSales.reduce((sum, s) => sum + Number(s.profit), 0);
  const targetNum = Number(target) || 0;

  async function uploadImage(file: File) {
    setBusy(true); setMsg("جارٍ رفع الصورة…");
    try {
      const sb = createBrowserClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);
      const path = `${Date.now()}-${file.name.replace(/[^\w.-]+/g, "-")}`;
      const { error } = await sb.storage.from("product-images").upload(path, file);
      if (error) throw error;
      const { data } = sb.storage.from("product-images").getPublicUrl(path);
      setForm((f) => ({ ...f, image_url: data.publicUrl })); setMsg("اترفعت الصورة ✅");
    } catch (e) { setMsg(`تعذر رفع الصورة: ${e instanceof Error ? e.message : e} — تقدر تلصق رابط صورة بدلًا من الرفع.`); }
    setBusy(false);
  }

  async function submitProduct(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setMsg("");
    const res = await fetch("/api/admin/products", { method: editingId ? "PUT" : "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(editingId ? { ...form, id: editingId } : form) });
    const data = await res.json();
    if (!res.ok) setMsg(data.error ?? "حصل خطأ");
    else {
      setProducts((list) => editingId ? list.map((p) => p.id === editingId ? data.product : p) : [data.product, ...list]);
      setForm(empty); setEditingId(null); setMsg(editingId ? "اتحفظ التعديل ✅" : "اتضاف المنتج ✅");
    }
    setBusy(false);
  }
  function edit(p: Product) {
    setEditingId(p.id);
    setForm({ name: p.name, brand: p.brand, category: p.category, description: p.description ?? "", price: String(p.price), compare_at_price: p.compare_at_price ? String(p.compare_at_price) : "", cost: String(p.cost ?? ""), stock: String(p.stock), image_url: p.image_url ?? "", source_url: p.source_url ?? "", is_published: p.is_published, is_featured: p.is_featured });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  async function removeProduct(id: string) {
    if (!confirm("حذف المنتج نهائيًا؟")) return;
    const res = await fetch("/api/admin/products", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id }) });
    if (res.ok) setProducts((list) => list.filter((p) => p.id !== id)); else setMsg((await res.json()).error ?? "تعذر الحذف");
  }
  async function submitSale(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setMsg("");
    const res = await fetch("/api/admin/sales", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(sale) });
    const data = await res.json();
    if (!res.ok) setMsg(data.error ?? "حصل خطأ");
    else { setSales((list) => [data.sale, ...list]); setMsg("اتسجلت البيعة ✅"); }
    setBusy(false);
  }

  const input = "w-full rounded-lg border px-3 py-2 text-sm";
  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h1 className="text-2xl font-extrabold text-brand-deep">مساحة عمل الوعد جروب</h1>
        <span className="text-sm text-gray-500" dir="ltr">{email}</span>
      </div>
      {msg && <p className="rounded-xl bg-sky-50 p-3 text-sm font-semibold text-sky-900">{msg}</p>}

      <section className="grid gap-3 sm:grid-cols-4">
        {[["منتجات", products.length], ["منشورة", products.filter((p) => p.is_published).length], ["مبيعات الشهر", egp(monthRevenue)], ["ربح الشهر", egp(monthProfit)]].map(([label, value]) => (
          <div key={String(label)} className="rounded-2xl border bg-white p-4 shadow-sm"><p className="text-sm text-gray-500">{label}</p><p className="mt-1 text-xl font-extrabold text-brand-deep">{value}</p></div>
        ))}
      </section>

      <section className="rounded-3xl border bg-white p-5 shadow-sm">
        <h2 className="font-extrabold">هدف الدخل الشهري</h2>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <input type="number" min="0" value={target} onChange={(e) => { setTarget(e.target.value); localStorage.setItem("alwaad-monthly-target", e.target.value); }} placeholder="المبلغ المستهدف شهريًا (جنيه)" className="w-64 rounded-lg border px-3 py-2 text-sm" />
          {targetNum > 0 && <span className="text-sm font-semibold">حققت {Math.min(100, Math.round((monthRevenue / targetNum) * 100))}% من الهدف بمبيعات الشهر</span>}
        </div>
        {targetNum > 0 && <div className="mt-3 h-3 overflow-hidden rounded-full bg-gray-100"><div className="h-full bg-brand-blue" style={{ width: `${Math.min(100, (monthRevenue / targetNum) * 100)}%` }} /></div>}
      </section>

      <section className="rounded-3xl border bg-white p-5 shadow-sm">
        <h2 className="font-extrabold">{editingId ? "تعديل منتج" : "إضافة منتج"}</h2>
        <p className="mt-1 text-sm text-gray-500">لرفع منتجات قناة تيليجرام الوعد جروب: الصق صورة المنتج واسمه ومواصفاته وسعره ورابط منشور المصدر، وراجع قبل النشر.</p>
        <form onSubmit={submitProduct} className="mt-4 grid gap-3 sm:grid-cols-2">
          <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="اسم المنتج *" className={input} />
          <input value={form.brand} onChange={(e) => setForm({ ...form, brand: e.target.value })} placeholder="البراند (فريش، شارب…)" className={input} />
          <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className={input}>
            {CATEGORIES.map((c) => <option key={c.slug} value={c.slug}>{c.icon} {c.name}</option>)}
          </select>
          <input type="number" min="0" step="any" required value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} placeholder="سعر البيع (جنيه) *" className={input} />
          <input type="number" min="0" step="any" value={form.compare_at_price} onChange={(e) => setForm({ ...form, compare_at_price: e.target.value })} placeholder="السعر قبل الخصم (اختياري)" className={input} />
          <input type="number" min="0" step="any" value={form.cost} onChange={(e) => setForm({ ...form, cost: e.target.value })} placeholder="التكلفة (داخلية، لا تظهر للزوار)" className={input} />
          <input type="number" min="0" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} placeholder="المخزون" className={input} />
          <input dir="ltr" value={form.source_url} onChange={(e) => setForm({ ...form, source_url: e.target.value })} placeholder="رابط منشور المصدر (تيليجرام)" className={`${input} text-left`} />
          <div className="sm:col-span-2">
            <input dir="ltr" value={form.image_url} onChange={(e) => setForm({ ...form, image_url: e.target.value })} placeholder="رابط صورة المنتج" className={`${input} text-left`} />
            <label className="mt-2 inline-block cursor-pointer rounded-lg border px-3 py-2 text-sm font-bold">أو ارفع صورة من الجهاز
              <input type="file" accept="image/*" className="hidden" onChange={(e) => e.target.files?.[0] && uploadImage(e.target.files[0])} />
            </label>
            {form.image_url && <img src={form.image_url} alt="معاينة المنتج" className="mt-2 h-28 w-28 rounded-xl border object-contain" />}
          </div>
          <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="المواصفات والوصف والضمان…" rows={4} className={`${input} sm:col-span-2`} />
          <label className="flex items-center gap-2 text-sm font-semibold"><input type="checkbox" checked={form.is_published} onChange={(e) => setForm({ ...form, is_published: e.target.checked })} /> منشور للزوار</label>
          <label className="flex items-center gap-2 text-sm font-semibold"><input type="checkbox" checked={form.is_featured} onChange={(e) => setForm({ ...form, is_featured: e.target.checked })} /> مميز</label>
          <div className="flex gap-2 sm:col-span-2">
            <button disabled={busy} className="rounded-lg bg-brand-blue px-6 py-2.5 font-extrabold text-white disabled:bg-gray-300">{editingId ? "حفظ التعديل" : "إضافة المنتج"}</button>
            {editingId && <button type="button" onClick={() => { setEditingId(null); setForm(empty); }} className="rounded-lg border px-4 py-2.5 font-bold">إلغاء</button>}
          </div>
        </form>
      </section>

      <section className="rounded-3xl border bg-white p-5 shadow-sm">
        <h2 className="font-extrabold">المنتجات ({products.length})</h2>
        {products.length === 0 ? <p className="mt-3 text-sm text-gray-500">لا منتجات بعد. أول منتجات هتيجي من قناة تيليجرام الوعد جروب بعد اعتماد الموقع.</p> : (
          <div className="mt-3 divide-y">{products.map((p) => (
            <div key={p.id} className="flex flex-wrap items-center gap-3 py-3">
              {p.image_url ? <img src={p.image_url} alt={p.name} className="h-14 w-14 rounded-lg object-contain" /> : <span className="flex h-14 w-14 items-center justify-center rounded-lg bg-gray-50 text-2xl">📦</span>}
              <div className="min-w-0 flex-1"><p className="truncate font-semibold">{p.name}</p><p className="text-xs text-gray-500">{p.brand} · {categoryName(p.category)} · مخزون {p.stock} · {p.is_published ? "منشور" : "مسودة"}{p.source_url ? <> · <a href={p.source_url} target="_blank" className="text-brand-blue underline">منشور المصدر</a></> : null}</p></div>
              <b className="text-brand-deep">{egp(Number(p.price))}</b>
              <button onClick={() => edit(p)} className="rounded-lg border px-3 py-1.5 text-sm font-bold">تعديل</button>
              <button onClick={() => removeProduct(p.id)} className="rounded-lg px-3 py-1.5 text-sm font-bold text-red-600">حذف</button>
            </div>))}
          </div>
        )}
      </section>

      <section className="rounded-3xl border bg-white p-5 shadow-sm">
        <h2 className="font-extrabold">تسجيل بيعة</h2>
        <form onSubmit={submitSale} className="mt-4 grid gap-3 sm:grid-cols-3">
          <select value={sale.product_id} onChange={(e) => { const p = products.find((x) => x.id === e.target.value); setSale({ ...sale, product_id: e.target.value, product_name: p?.name ?? sale.product_name, unit_price: p ? String(p.price) : sale.unit_price, unit_cost: p ? String(p.cost ?? "") : sale.unit_cost }); }} className={input}>
            <option value="">منتج خارج الكتالوج</option>
            {products.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
          </select>
          <input required value={sale.product_name} onChange={(e) => setSale({ ...sale, product_name: e.target.value })} placeholder="اسم المنتج *" className={input} />
          <input type="date" value={sale.sold_at} onChange={(e) => setSale({ ...sale, sold_at: e.target.value })} className={input} />
          <input type="number" min="1" value={sale.quantity} onChange={(e) => setSale({ ...sale, quantity: e.target.value })} placeholder="الكمية" className={input} />
          <input type="number" min="0" step="any" required value={sale.unit_price} onChange={(e) => setSale({ ...sale, unit_price: e.target.value })} placeholder="سعر البيع للوحدة" className={input} />
          <input type="number" min="0" step="any" value={sale.unit_cost} onChange={(e) => setSale({ ...sale, unit_cost: e.target.value })} placeholder="تكلفة الوحدة" className={input} />
          <input value={sale.notes} onChange={(e) => setSale({ ...sale, notes: e.target.value })} placeholder="ملاحظات" className={`${input} sm:col-span-2`} />
          <button disabled={busy} className="rounded-lg bg-brand-blue px-6 py-2.5 font-extrabold text-white disabled:bg-gray-300">تسجيل البيعة</button>
        </form>
        {sales.length > 0 && <div className="mt-4 divide-y">{sales.slice(0, 20).map((s) => (
          <div key={s.id} className="flex flex-wrap items-center gap-3 py-2 text-sm"><span className="text-gray-500">{String(s.sold_at).slice(0, 10)}</span><span className="flex-1 font-semibold">{s.product_name} × {s.quantity}</span><span>بيع {egp(Number(s.total))}</span><b className="text-green-700">ربح {egp(Number(s.profit))}</b></div>
        ))}</div>}
      </section>
    </div>
  );
}
