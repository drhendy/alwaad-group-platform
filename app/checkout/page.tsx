import Link from "next/link";
export default function CheckoutPage() {
  return <div className="mx-auto max-w-lg rounded-3xl border bg-white p-8 text-center shadow-sm"><p className="text-5xl">💳</p><h1 className="mt-3 text-2xl font-extrabold text-brand-deep">الدفع قريبًا</h1><p className="mt-2 leading-7 text-gray-600">خطوة الدفع موقوفة لحد ما تعتمد خطة الدفع الخاصة بمتجر الوعد جروب. منتجاتك محفوظة في السلة.</p><Link href="/cart" className="mt-5 inline-block rounded-lg bg-brand-blue px-5 py-2 font-bold text-white">رجوع للسلة</Link></div>;
}
