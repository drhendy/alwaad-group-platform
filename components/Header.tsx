import Link from "next/link"; import { LOGO_DATA_URI } from "@/lib/logo"; import Image from "next/image"; import { CATEGORIES } from "@/lib/categories"; import CartLink from "./CartLink";
export default function Header() {
  return (
    <header className="sticky top-0 z-40 shadow">
      <div className="bg-brand-deep text-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-3 px-4 py-3">
          <Link href="/" className="flex items-center gap-2">
            <Image src={LOGO_DATA_URI} alt="لوجو الوعد جروب" width={48} height={48} className="rounded-lg bg-white object-contain" />
            <span className="leading-tight"><span className="block text-lg font-extrabold">الوعد جروب</span><span className="block text-[11px] tracking-wide text-sky-200">AL.WAAD GROUP · HOME APPLIANCES</span></span>
          </Link>
          <form action="/search" className="order-3 flex w-full min-w-[200px] flex-1 sm:order-2 sm:w-auto">
            <input name="q" placeholder="ابحث عن ثلاجة، غسالة، شاشة…" className="w-full rounded-r-lg px-3 py-2 text-sm text-gray-900 outline-none" />
            <button className="rounded-l-lg bg-brand-blue px-4 text-sm font-bold">بحث</button>
          </form>
          <nav className="order-2 mr-auto flex items-center gap-2 sm:order-3 sm:mr-0">
            <Link href="/login" className="rounded-lg bg-white/10 px-3 py-2 text-sm font-bold">دخول</Link>
            <CartLink />
          </nav>
        </div>
      </div>
      <nav className="overflow-x-auto bg-brand-blue text-white">
        <div className="mx-auto flex max-w-6xl gap-1 px-4 py-1 text-sm font-semibold whitespace-nowrap">
          <Link href="/" className="rounded px-3 py-1.5 hover:bg-white/15">الرئيسية</Link>
          {CATEGORIES.map((c) => <Link key={c.slug} href={`/category/${c.slug}`} className="rounded px-3 py-1.5 hover:bg-white/15">{c.icon} {c.name}</Link>)}
        </div>
      </nav>
    </header>
  );
}
