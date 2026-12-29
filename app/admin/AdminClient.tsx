"use client";
import { useMemo, useState } from "react"; import { createBrowserClient } from "@supabase/ssr";
import { CATEGORIES, categoryName } from "@/lib/categories"; import { egp } from "@/lib/format";
import type { Order, Product, Sale } from "@/lib/types";
import { ORDER_STATUSES, ORDER_STATUS_LABELS, whatsappLink, type OrderStatus } from "@/lib/orders";
import {
  PERMISSION_KEYS, PERMISSION_LABELS, ROLE_LABELS, defaultPermissions, normalizePermissions,
  type Access, type PermissionKey, type Permissions, type Profile, type Role,
} from "@/lib/permissions";

const empty = { name: "", brand: "", category: "large-appliances", description: "", price: "", compare_at_price: "", cost: "", stock: "1", image_url: "", source_url: "", is_published: true, is_featured: false };
type Form = typeof empty;

export default function AdminClient({ initialProducts, initialSales, initialUsers, initialOrders, access, roleLabel }:
  { initialProducts: Product[]; initialSales: Sale[]; initialUsers: Profile[]; initialOrders: Order[]; access: Access; roleLabel: string }) {
  const can = (k: PermissionKey) => access.isAdmin || access.permissions[k];
  const [products, setProducts] = useState(initialProducts);
  const [sales, setSales] = useState(initialSales);
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const [users, setUsers] = useState<Profile[]>(initialUsers.map((u) => ({ ...u, permissions: normalizePermissions(u.permissions, u.role) })));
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
    if (!can("upload_images")) { setMsg("ليس لديك صلاحية تحميل صور"); return; }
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
      setForm(empty); setEditingId(null);
      setMsg(editingId ? "اتحفظ التعديل ✅" : data.product.is_published ? "اتضاف المنتج واتنشر ✅" : "اتضاف المنتج كمسودة، وهيتنشر بعد اعتماد من له صلاحية النشر ✅");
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
    else { if (can("view_sales")) setSales((list) => [data.sale, ...list]); setMsg("اتسجلت البيعة ✅"); }
    setBusy(false);
  }

  async function changeOrderStatus(o: Order, status: OrderStatus) {
    setBusy(true); setMsg("");
    const res = await fetch("/api/admin/orders", { method: "PATCH", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: o.id, status }) });
    const data = await res.json();
    if (!res.ok) setMsg(data.error ?? "تعذر تحديث حالة الطلب");
    else {
      setOrders((list) => list.map((x) => (x.id === o.id ? { ...x, status } : x))
        .sort((a, b) => (a.status === "new" ? 0 : 1) - (b.status === "new" ? 0 : 1) ||
          String(b.created_at).localeCompare(String(a.created_at))));
      setMsg(`طلب ${o.order_number} بقى «${ORDER_STATUS_LABELS[status]}» ✅`);
    }
    setBusy(false);
  }
  const newOrders = orders.filter((o) => o.status === "new").length;

  // إدارة المستخدمين (أدمن فقط)
  function patchUser(id: string, patch: Partial<Profile>) {
    setUsers((list) => list.map((u) => (u.user_id === id ? { ...u, ...patch } : u)));
  }
  function changeRole(u: Profile, role: Role) {
    patchUser(u.user_id, { role, permissions: defaultPermissions(role) });
  }
  function togglePerm(u: Profile, k: PermissionKey) {
    patchUser(u.user_id, { permissions: { ...u.permissions, [k]: !u.permissions[k] } as Permissions });
  }
  async function saveUser(u: Profile) {
    setBusy(true); setMsg("");
    const res = await fetch("/api/admin/users", { method: "PUT", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ user_id: u.user_id, role: u.role, status: u.status, permissions: u.permissions }) });
    const data = await res.json();
    if (!res.ok) setMsg(data.error ?? "تعذر حفظ المستخدم");
    else {
      patchUser(u.user_id, { ...data.user, permissions: normalizePermissions(data.user.permissions, data.user.role) });
      setMsg(`اتحفظت صلاحيات ${u.email} ✅`);
    }
    setBusy(false);
  }

  const input = "w-full rounded-lg border px-3 py-2 text-sm disabled:bg-gray-100 disabled:text-gray-400";
  const showProductForm = can("create_product") || (editingId !== null && (can("edit_product") || can("edit_price") || can("publish_product")));
  const showProducts = ["create_product","edit_product","edit_price","delete_product","publish_product","record_sale","export_reports"].some((k) => can(k as PermissionKey));
  const stats: [string, string | number][] = [];
  if (can("manage_orders")) stats.push(["طلبات جديدة", newOrders]);
  if (showProducts) stats.push(["منتجات", products.length], ["منشورة", products.filter((p) => p.is_published).length]);
  if (can("view_sales")) stats.push(["مبيعات الشهر", egp(monthRevenue)]);
  if (can("view_sales") && can("view_cost")) stats.push(["ربح الشهر", egp(monthProfit)]);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h1 className="text-2xl font-extrabold text-brand-deep">مساحة عمل الوعد جروب</h1>
        <span className="text-sm text-gray-500">{roleLabel} · <span dir="ltr">{access.email}</span></span>
      </div>
      {msg && <p className="rounded-xl bg-sky-50 p-3 text-sm font-semibold text-sky-900">{msg}</p>}

      {stats.length > 0 && (
        <section className="grid gap-3 sm:grid-cols-4">
          {stats.map(([label, value]) => (
            <div key={label} className="rounded-2xl border bg-white p-4 shadow-sm"><p className="text-sm text-gray-500">{label}</p><p className="mt-1 text-xl font-extrabold text-brand-deep">{value}</p></div>
          ))}
        </section>
      )}


      {can("manage_orders") && (
        <section className="rounded-3xl border bg-white p-5 shadow-sm">
          <h2 className="flex items-center gap-2 font-extrabold">طلبات العملاء
            {newOrders > 0 && <span className="rounded-full bg-red-600 px-2 py-0.5 text-xs font-extrabold text-white">{newOrders} جديد</span>}
          </h2>
          <p className="mt-1 text-sm text-gray-500">الطلبات الجديدة الأول. اتصل بالعميل أو كلّمه واتساب لتأكيد الطلب والسعر النهائي والتوصيل، وبعدين حدّث الحالة.</p>
          {orders.length === 0 ? <p className="mt-3 text-sm text-gray-500">لا طلبات بعد. أول ما عميل يعمل إتمام طلب هيظهر هنا.</p> : (
            <div className="mt-4 space-y-4">
              {orders.map((o) => (
                <div key={o.id} className={`rounded-2xl border p-4 ${o.status === "new" ? "border-red-200 bg-red-50/40" : ""}`}>
                  <div className="flex flex-wrap items-center gap-3">
                    <b dir="ltr">{o.order_number}</b>
                    <span className={`rounded-full px-2 py-0.5 text-xs font-extrabold ${o.status === "new" ? "bg-red-600 text-white" : "bg-gray-100"}`}>{ORDER_STATUS_LABELS[o.status]}</span>
                    <span className="text-xs text-gray-400">{String(o.created_at).slice(0, 16).replace("T", " ")}</span>
                    <b className="mr-auto text-brand-deep">{egp(Number(o.total))}</b>
                  </div>
                  <p className="mt-2 text-sm"><b>{o.customer_name}</b> · {o.governorate} · {o.address}</p>
                  <p className="mt-1 text-sm text-gray-600">الموبايل: <span dir="ltr">{o.phone}</span>{o.whatsapp && o.whatsapp !== o.phone ? <> · واتساب: <span dir="ltr">{o.whatsapp}</span></> : null}</p>
                  {o.notes && <p className="mt-1 text-sm text-gray-600">ملاحظات: {o.notes}</p>}
                  <ul className="mt-2 space-y-1 text-sm">
                    {(o.items ?? []).map((it) => (
                      <li key={it.id} className="flex flex-wrap gap-2"><span className="flex-1">{it.product_name} × {it.quantity}</span><span>{egp(Number(it.unit_price))} للوحدة</span><b>{egp(Number(it.line_total))}</b></li>
                    ))}
                  </ul>
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <a href={`tel:+20${o.phone.replace(/^0/, "")}`} className="rounded-lg bg-brand-blue px-4 py-2 text-sm font-extrabold text-white">📞 اتصال</a>
                    <a href={whatsappLink(o.whatsapp || o.phone)} target="_blank" className="rounded-lg bg-green-600 px-4 py-2 text-sm font-extrabold text-white">واتساب</a>
                    <select disabled={busy} value={o.status} onChange={(e) => changeOrderStatus(o, e.target.value as OrderStatus)} className="rounded-lg border px-3 py-2 text-sm font-bold">
                      {ORDER_STATUSES.map((st) => <option key={st} value={st}>{ORDER_STATUS_LABELS[st]}</option>)}
                    </select>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {can("export_reports") && (
        <section className="rounded-3xl border bg-white p-5 shadow-sm">
          <h2 className="font-extrabold">استخراج تقارير</h2>
          <p className="mt-1 text-sm text-gray-500">ملفات CSV تفتح في Excel بالعربي.</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <a href="/api/admin/reports?type=sales" className="rounded-lg bg-brand-blue px-4 py-2 text-sm font-extrabold text-white">تقرير المبيعات CSV</a>
            <a href="/api/admin/reports?type=products" className="rounded-lg border px-4 py-2 text-sm font-extrabold">تقرير المنتجات CSV</a>
          </div>
        </section>
      )}

      {access.isAdmin && (
        <section className="rounded-3xl border bg-white p-5 shadow-sm">
          <h2 className="font-extrabold">المستخدمون والصلاحيات</h2>
          <p className="mt-2 rounded-xl bg-amber-50 p-3 text-sm leading-7 text-amber-900">
            كل حساب جديد بيتعمل من بره مستخدم عادي بيشتري، ومالوش أي صلاحية إدارية.
            إنت بس يا دكتور اللي ترقّي من هنا من تريد إلى مدير مبيعات أو مندوب، وتشغّل أو تقفل كل صلاحية بنفسك ثم تدوس حفظ.
            اختيار الدور بيظبط صلاحيات افتراضية، وتقدر تعدّل أي مفتاح بعدها.
          </p>
          {users.length === 0 ? <p className="mt-3 text-sm text-gray-500">لا حسابات مسجلة بعد. أول ما حد ينشئ حسابه هيظهر هنا.</p> : (
            <div className="mt-4 space-y-4">
              {users.map((u) => {
                const isOwner = u.role === "admin" && u.email.toLowerCase() === access.email.toLowerCase();
                return (
                  <div key={u.user_id} className="rounded-2xl border p-4">
                    <div className="flex flex-wrap items-center gap-3">
                      <b dir="ltr" className="text-sm">{u.email}</b>
                      <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs font-bold">{ROLE_LABELS[u.role]}</span>
                      {u.status === "suspended" && <span className="rounded-full bg-red-100 px-2 py-0.5 text-xs font-bold text-red-700">موقوف</span>}
                      <span className="text-xs text-gray-400">سجّل {String(u.created_at).slice(0, 10)}</span>
                    </div>
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <select disabled={isOwner} value={u.role} onChange={(e) => changeRole(u, e.target.value as Role)} className="rounded-lg border px-3 py-2 text-sm disabled:bg-gray-100">
                        <option value="customer">مستخدم عادي / عميل</option>
                        <option value="delegate">مندوب</option>
                        <option value="sales_manager">مدير مبيعات</option>
                        <option value="admin">أدمن</option>
                      </select>
                      <select disabled={isOwner} value={u.status} onChange={(e) => patchUser(u.user_id, { status: e.target.value as Profile["status"] })} className="rounded-lg border px-3 py-2 text-sm disabled:bg-gray-100">
                        <option value="active">نشط</option>
                        <option value="suspended">موقوف</option>
                      </select>
                      <button disabled={busy || isOwner} onClick={() => saveUser(u)} className="rounded-lg bg-brand-blue px-5 py-2 text-sm font-extrabold text-white disabled:bg-gray-300">حفظ</button>
                      {isOwner && <span className="text-xs font-semibold text-gray-500">حسابك يا دكتور: أدمن كامل دائمًا ولا يمكن تخفيضه.</span>}
                    </div>
                    <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                      {PERMISSION_KEYS.map((k) => {
                        const locked = isOwner || u.role === "customer" || (k === "manage_users" && u.role !== "admin");
                        return (
                          <label key={k} className={`flex items-center justify-between gap-2 rounded-lg border px-3 py-2 text-sm font-semibold ${locked ? "bg-gray-50 text-gray-400" : ""}`}>
                            <span>{PERMISSION_LABELS[k]}</span>
                            <input type="checkbox" disabled={locked} checked={u.role === "admin" ? true : Boolean(u.permissions[k])}
                              onChange={() => togglePerm(u, k)} className="h-5 w-5 accent-sky-700" />
                          </label>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      )}

      {can("view_sales") && (
        <section className="rounded-3xl border bg-white p-5 shadow-sm">
          <h2 className="font-extrabold">هدف الدخل الشهري</h2>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <input type="number" min="0" value={target} onChange={(e) => { setTarget(e.target.value); localStorage.setItem("alwaad-monthly-target", e.target.value); }} placeholder="المبلغ المستهدف شهريًا (جنيه)" className="w-64 rounded-lg border px-3 py-2 text-sm" />
            {targetNum > 0 && <span className="text-sm font-semibold">حققت {Math.min(100, Math.round((monthRevenue / targetNum) * 100))}% من الهدف بمبيعات الشهر</span>}
          </div>
          {targetNum > 0 && <div className="mt-3 h-3 overflow-hidden rounded-full bg-gray-100"><div className="h-full bg-brand-blue" style={{ width: `${Math.min(100, (monthRevenue / targetNum) * 100)}%` }} /></div>}
        </section>
      )}

      {showProductForm && (
        <section className="rounded-3xl border bg-white p-5 shadow-sm">
          <h2 className="font-extrabold">{editingId ? "تعديل منتج" : "رفع إعلان / منتج جديد"}</h2>
          {!editingId && !can("publish_product") && <p className="mt-1 text-sm text-amber-700">الإعلان هيتحفظ مسودة، ومدير المبيعات أو الأدمن هو اللي ينشره للزوار.</p>}
          <form onSubmit={submitProduct} className="mt-4 grid gap-3 sm:grid-cols-2">
            <input required disabled={Boolean(editingId) && !can("edit_product")} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="اسم المنتج *" className={input} />
            <input disabled={Boolean(editingId) && !can("edit_product")} value={form.brand} onChange={(e) => setForm({ ...form, brand: e.target.value })} placeholder="البراند (فريش، شارب…)" className={input} />
            <select disabled={Boolean(editingId) && !can("edit_product")} value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className={input}>
              {CATEGORIES.map((c) => <option key={c.slug} value={c.slug}>{c.icon} {c.name}</option>)}
            </select>
            <input type="number" min="0" step="any" required disabled={Boolean(editingId) && !can("edit_price")} value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} placeholder="سعر البيع (جنيه) *" className={input} />
            <input type="number" min="0" step="any" disabled={Boolean(editingId) && !can("edit_price")} value={form.compare_at_price} onChange={(e) => setForm({ ...form, compare_at_price: e.target.value })} placeholder="السعر قبل الخصم (اختياري)" className={input} />
            {can("view_cost") && <input type="number" min="0" step="any" value={form.cost} onChange={(e) => setForm({ ...form, cost: e.target.value })} placeholder="التكلفة (داخلية، لا تظهر للزوار)" className={input} />}
            <input type="number" min="0" disabled={Boolean(editingId) && !can("edit_product")} value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} placeholder="المخزون" className={input} />
            <input dir="ltr" disabled={Boolean(editingId) && !can("edit_product")} value={form.source_url} onChange={(e) => setForm({ ...form, source_url: e.target.value })} placeholder="رابط منشور المصدر (تيليجرام)" className={`${input} text-left`} />
            {can("upload_images") ? (
              <div className="sm:col-span-2">
                <input dir="ltr" value={form.image_url} onChange={(e) => setForm({ ...form, image_url: e.target.value })} placeholder="رابط صورة المنتج" className={`${input} text-left`} />
                <label className="mt-2 inline-block cursor-pointer rounded-lg border px-3 py-2 text-sm font-bold">أو ارفع صورة من الجهاز
                  <input type="file" accept="image/*" className="hidden" onChange={(e) => e.target.files?.[0] && uploadImage(e.target.files[0])} />
                </label>
                {form.image_url && <img src={form.image_url} alt="معاينة المنتج" className="mt-2 h-28 w-28 rounded-xl border object-contain" />}
              </div>
            ) : <p className="text-sm text-gray-500 sm:col-span-2">تحميل الصور غير متاح بصلاحياتك الحالية.</p>}
            <textarea disabled={Boolean(editingId) && !can("edit_product")} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="المواصفات والوصف والضمان…" rows={4} className={`${input} sm:col-span-2`} />
            {can("publish_product") && <label className="flex items-center gap-2 text-sm font-semibold"><input type="checkbox" checked={form.is_published} onChange={(e) => setForm({ ...form, is_published: e.target.checked })} /> منشور للزوار</label>}
            <label className="flex items-center gap-2 text-sm font-semibold"><input type="checkbox" disabled={Boolean(editingId) && !can("edit_product")} checked={form.is_featured} onChange={(e) => setForm({ ...form, is_featured: e.target.checked })} /> مميز</label>
            <div className="flex gap-2 sm:col-span-2">
              <button disabled={busy} className="rounded-lg bg-brand-blue px-6 py-2.5 font-extrabold text-white disabled:bg-gray-300">{editingId ? "حفظ التعديل" : "رفع الإعلان"}</button>
              {editingId && <button type="button" onClick={() => { setEditingId(null); setForm(empty); }} className="rounded-lg border px-4 py-2.5 font-bold">إلغاء</button>}
            </div>
          </form>
        </section>
      )}

      {showProducts && (
        <section className="rounded-3xl border bg-white p-5 shadow-sm">
          <h2 className="font-extrabold">المنتجات ({products.length})</h2>
          {products.length === 0 ? <p className="mt-3 text-sm text-gray-500">لا منتجات بعد.</p> : (
            <div className="mt-3 divide-y">{products.map((p) => (
              <div key={p.id} className="flex flex-wrap items-center gap-3 py-3">
                {p.image_url ? <img src={p.image_url} alt={p.name} className="h-14 w-14 rounded-lg object-contain" /> : <span className="flex h-14 w-14 items-center justify-center rounded-lg bg-gray-50 text-2xl">📦</span>}
                <div className="min-w-0 flex-1"><p className="truncate font-semibold">{p.name}</p><p className="text-xs text-gray-500">{p.brand} · {categoryName(p.category)} · مخزون {p.stock} · {p.is_published ? "منشور" : "مسودة"}{p.source_url ? <> · <a href={p.source_url} target="_blank" className="text-brand-blue underline">منشور المصدر</a></> : null}</p></div>
                <b className="text-brand-deep">{egp(Number(p.price))}</b>
                {(can("edit_product") || can("edit_price") || can("publish_product")) && <button onClick={() => edit(p)} className="rounded-lg border px-3 py-1.5 text-sm font-bold">تعديل</button>}
                {can("delete_product") && <button onClick={() => removeProduct(p.id)} className="rounded-lg px-3 py-1.5 text-sm font-bold text-red-600">حذف</button>}
              </div>))}
            </div>
          )}
        </section>
      )}

      {(can("record_sale") || can("view_sales")) && (
        <section className="rounded-3xl border bg-white p-5 shadow-sm">
          <h2 className="font-extrabold">المبيعات</h2>
          {can("record_sale") && (
            <form onSubmit={submitSale} className="mt-4 grid gap-3 sm:grid-cols-3">
              <select value={sale.product_id} onChange={(e) => { const p = products.find((x) => x.id === e.target.value); setSale({ ...sale, product_id: e.target.value, product_name: p?.name ?? sale.product_name, unit_price: p ? String(p.price) : sale.unit_price, unit_cost: p ? String(p.cost ?? "") : sale.unit_cost }); }} className={input}>
                <option value="">منتج خارج الكتالوج</option>
                {products.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
              </select>
              <input required value={sale.product_name} onChange={(e) => setSale({ ...sale, product_name: e.target.value })} placeholder="اسم المنتج *" className={input} />
              <input type="date" value={sale.sold_at} onChange={(e) => setSale({ ...sale, sold_at: e.target.value })} className={input} />
              <input type="number" min="1" value={sale.quantity} onChange={(e) => setSale({ ...sale, quantity: e.target.value })} placeholder="الكمية" className={input} />
              <input type="number" min="0" step="any" required value={sale.unit_price} onChange={(e) => setSale({ ...sale, unit_price: e.target.value })} placeholder="سعر البيع للوحدة" className={input} />
              {can("view_cost") && <input type="number" min="0" step="any" value={sale.unit_cost} onChange={(e) => setSale({ ...sale, unit_cost: e.target.value })} placeholder="تكلفة الوحدة" className={input} />}
              <input value={sale.notes} onChange={(e) => setSale({ ...sale, notes: e.target.value })} placeholder="ملاحظات" className={`${input} sm:col-span-2`} />
              <button disabled={busy} className="rounded-lg bg-brand-blue px-6 py-2.5 font-extrabold text-white disabled:bg-gray-300">تسجيل البيعة</button>
            </form>
          )}
          {can("view_sales") && sales.length > 0 && <div className="mt-4 divide-y">{sales.slice(0, 20).map((s) => (
            <div key={s.id} className="flex flex-wrap items-center gap-3 py-2 text-sm"><span className="text-gray-500">{String(s.sold_at).slice(0, 10)}</span><span className="flex-1 font-semibold">{s.product_name} × {s.quantity}</span><span>بيع {egp(Number(s.total))}</span>{can("view_cost") && <b className="text-green-700">ربح {egp(Number(s.profit))}</b>}</div>
          ))}</div>}
          {!can("view_sales") && <p className="mt-2 text-sm text-gray-500">تقدر تسجل بيعة، وعرض سجل المبيعات غير متاح بصلاحياتك الحالية.</p>}
        </section>
      )}
    </div>
  );
}
