import { NextResponse, type NextRequest } from "next/server";
import { getAccess, getAuthServerClient } from "@/lib/auth";
import { hasPerm } from "@/lib/permissions";
import { categoryName } from "@/lib/categories";
const esc = (v: unknown) => `"${String(v ?? "").replace(/"/g, '""')}"`;
export async function GET(req: NextRequest) {
  const ctx = await getAccess(); const sb = getAuthServerClient();
  if (!ctx || !sb) return NextResponse.json({ error: "سجّل دخولك الأول" }, { status: 403 });
  if (!hasPerm(ctx.access, "export_reports"))
    return NextResponse.json({ error: "ليس لديك صلاحية استخراج تقارير" }, { status: 403 });
  const type = req.nextUrl.searchParams.get("type") === "products" ? "products" : "sales";
  let csv = "";
  if (type === "sales") {
    const { data, error } = await sb.from("sales").select("*").order("sold_at", { ascending: false });
    if (error) return NextResponse.json({ error: error.message }, { status: 400 });
    const showCost = hasPerm(ctx.access, "view_cost");
    const head = ["التاريخ","المنتج","الكمية","سعر الوحدة","الإجمالي",...(showCost ? ["تكلفة الوحدة","الربح"] : []),"ملاحظات"];
    csv = [head.map(esc).join(",")].concat((data ?? []).map((s: Record<string, unknown>) =>
      [String(s.sold_at).slice(0,10), s.product_name, s.quantity, s.unit_price, s.total,
       ...(showCost ? [s.unit_cost, s.profit] : []), s.notes ?? ""].map(esc).join(","))).join("\n");
  } else {
    const { data, error } = await sb.from("products").select("*").order("created_at", { ascending: false });
    if (error) return NextResponse.json({ error: error.message }, { status: 400 });
    const head = ["المنتج","البراند","الفئة","السعر","السعر قبل الخصم","المخزون","الحالة","عدد المبيعات","رابط المصدر"];
    csv = [head.map(esc).join(",")].concat((data ?? []).map((p: Record<string, unknown>) =>
      [p.name, p.brand, categoryName(String(p.category)), p.price, p.compare_at_price ?? "", p.stock,
       p.is_published ? "منشور" : "مسودة", p.sales_count, p.source_url ?? ""].map(esc).join(","))).join("\n");
  }
  return new NextResponse("﻿" + csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="alwaad-${type}-report.csv"`,
    },
  });
}
