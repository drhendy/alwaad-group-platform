import Link from "next/link";
export default function Footer() {
  return (
    <footer className="mt-12 bg-brand-deep text-sky-100">
      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-8 sm:grid-cols-3">
        <div><p className="text-lg font-extrabold text-white">الوعد جروب</p><p className="mt-1 text-sm">AL.WAAD GROUP — أجهزة كهربائية ومنزلية بجهاز أحسن وسعر أوفر.</p></div>
        <div className="text-sm"><p className="font-bold text-white">فروعنا</p><p className="mt-1">إسكندرية – البيطاش، الشارع الجديد بجوار الوسام 2</p><p>القاهرة – أول مكرم عبيد، مدينة نصر، شارع حافظ رمضان 22</p></div>
        <div className="text-sm"><p className="font-bold text-white">روابط</p><p className="mt-1"><Link className="underline" href="/cart">سلة التسوق</Link></p><p><Link className="underline" href="/login">تسجيل الدخول</Link></p></div>
      </div>
      <p className="border-t border-white/10 py-3 text-center text-xs">© الوعد جروب — AL.WAAD GROUP</p>
    </footer>
  );
}
