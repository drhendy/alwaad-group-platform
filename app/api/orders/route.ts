import { NextResponse, type NextRequest } from "next/server";
import { getAuthServerClient } from "@/lib/auth";
import { getSupabase } from "@/lib/supabase";
import { GOVERNORATES, normalizeEgyptianMobile } from "@/lib/orders";
// إنشاء طلب عميل من السلة. الأسعار والإجمالي تُحسب في قاعدة البيانات
// من المنتجات المنشورة (دالة create_order)، لا من المتصفح.
// لا دفع إلكتروني: فريق المتجر يتواصل مع العميل لتأكيد الطلب.
export async function POST(req: NextRequest) {
  const b = await req.json().catch(() => ({}));
  const name = String(b.customer_name ?? "").trim();
  const phone = normalizeEgyptianMobile(b.phone);
  const whatsappRaw = String(b.whatsapp ?? "").trim();
  const whatsapp = whatsappRaw ? normalizeEgyptianMobile(whatsappRaw) : null;
  const governorate = String(b.governorate ?? "").trim();
  const address = String(b.address ?? "").trim();
  const notes = String(b.notes ?? "").trim().slice(0, 1000) || null;
  const items = (Array.isArray(b.items) ? b.items : [])
    .map((i: { id?: unknown; qty?: unknown }) => ({ product_id: String(i.id ?? ""), quantity: Math.floor(Number(i.qty) || 0) }))
    .filter((i: { product_id: string; quantity: number }) => i.product_id && i.quantity >= 1 && i.quantity <= 99)
    .slice(0, 50);
  if (name.length < 2) return NextResponse.json({ error: "اكتب اسمك بالكامل" }, { status: 400 });
  if (!phone) return NextResponse.json({ error: "اكتب رقم موبايل مصري صحيح (11 رقم يبدأ بـ01)" }, { status: 400 });
  if (whatsappRaw && !whatsapp) return NextResponse.json({ error: "رقم الواتساب مش صحيح، راجعه أو سيبه فاضي" }, { status: 400 });
  if (!GOVERNORATES.includes(governorate)) return NextResponse.json({ error: "اختر المحافظة" }, { status: 400 });
  if (address.length < 5) return NextResponse.json({ error: "اكتب العنوان بالتفصيل" }, { status: 400 });
  if (items.length === 0) return NextResponse.json({ error: "السلة فاضية، ضيف منتجات الأول" }, { status: 400 });
  const sb = getAuthServerClient() ?? getSupabase();
  if (!sb) return NextResponse.json({ error: "المنصة لسه بتتجهز، جرّب بعد شوية" }, { status: 503 });
  const { data, error } = await sb.rpc("create_order", {
    p_customer_name: name, p_phone: phone, p_whatsapp: whatsapp,
    p_governorate: governorate, p_address: address, p_notes: notes, p_items: items,
  });
  if (error) {
    const known = /منتج|سلة|موبايل|اسم|عنوان|محافظة/.test(error.message);
    return NextResponse.json({ error: known ? error.message : "تعذر إرسال الطلب، جرّب تاني أو تواصل مع الفرع" }, { status: 400 });
  }
  const row = Array.isArray(data) ? data[0] : data;
  return NextResponse.json({ order_number: row?.order_number, total: Number(row?.total ?? 0) });
}
