// طلبات العملاء: العميل يطلب من السلة، وفريق المتجر يتواصل معه للتأكيد.
// لا دفع إلكتروني ولا تقسيط — التأكيد والسعر النهائي والتوصيل بالتواصل.
export type OrderStatus = "new" | "contacted" | "confirmed" | "delivered" | "cancelled";
export const ORDER_STATUSES: OrderStatus[] = ["new", "contacted", "confirmed", "delivered", "cancelled"];
export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  new: "جديد",
  contacted: "تم التواصل",
  confirmed: "مؤكد",
  delivered: "تم التوصيل",
  cancelled: "ملغي",
};
export type OrderItem = {
  id: string; order_id: string; product_id: string | null;
  product_name: string; brand: string; image_url: string | null;
  unit_price: number; quantity: number; line_total: number;
};
export type Order = {
  id: string; order_number: string; user_id: string | null;
  customer_name: string; phone: string; whatsapp: string | null;
  governorate: string; address: string; notes: string | null;
  total: number; status: OrderStatus; created_at: string; updated_at?: string;
  items?: OrderItem[];
};
export const GOVERNORATES = [
  "القاهرة", "الجيزة", "الإسكندرية", "الدقهلية", "البحر الأحمر", "البحيرة", "الفيوم",
  "الغربية", "الإسماعيلية", "المنوفية", "المنيا", "القليوبية", "الوادي الجديد",
  "السويس", "أسوان", "أسيوط", "بني سويف", "بورسعيد", "دمياط", "الشرقية",
  "جنوب سيناء", "كفر الشيخ", "مطروح", "الأقصر", "قنا", "شمال سيناء", "سوهاج",
];
// يقبل 01xxxxxxxxx أو +20 / 0020 ويعيد الرقم المحلي، أو null إن لم يكن موبايلًا مصريًا معقولًا.
export function normalizeEgyptianMobile(raw: unknown): string | null {
  let d = String(raw ?? "").replace(/[\s()-]/g, "");
  if (d.startsWith("+20")) d = "0" + d.slice(3);
  else if (d.startsWith("0020")) d = "0" + d.slice(4);
  else if (/^20\d{10}$/.test(d)) d = "0" + d.slice(2);
  return /^01[0125]\d{8}$/.test(d) ? d : null;
}
export const whatsappLink = (phone: string) => `https://wa.me/20${phone.replace(/^0/, "")}`;
