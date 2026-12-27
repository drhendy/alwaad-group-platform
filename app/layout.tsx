import type { Metadata } from "next"; import "./globals.css"; import Header from "@/components/Header"; import Footer from "@/components/Footer";
export const metadata: Metadata = { title: "الوعد جروب — AL.WAAD GROUP | أجهزة كهربائية ومنزلية", description: "متجر الوعد جروب للأجهزة الكهربائية والمنزلية: ثلاجات، غسالات، تكييفات، شاشات وأكثر — جهاز أحسن وسعر أوفر." };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="ar" dir="rtl"><body className="bg-gray-50 text-gray-900"><Header /><main className="mx-auto max-w-6xl px-4 py-6">{children}</main><Footer /></body></html>;
}
