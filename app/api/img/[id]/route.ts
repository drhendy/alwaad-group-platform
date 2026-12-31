import { imagePart, partLoaders } from "../../../../lib/product-images";

// تقديم صور المنتجات من المنصة نفسها.
// الصور مضمّنة نصيًا (base64) في lib/product-images/part-*.ts لأن روابط
// تيليجرام الأصلية مؤقتة وتنتهي، ورفع الملفات الثنائية للمستودع متعذر.
// الرابط: /api/img/waad-<رقم منشور المصدر> (يقبل الرقم وحده أيضًا، وامتداد .jpg اختياري).
export const runtime = "nodejs";

export async function GET(
  _request: Request,
  { params }: { params: { id: string } }
) {
  const raw = decodeURIComponent(params.id).replace(/\.jpg$/i, "");
  const id = raw.startsWith("waad-") ? raw : `waad-${raw}`;
  const part = imagePart[id];
  if (!part || !partLoaders[part]) {
    return new Response("Not found", { status: 404 });
  }
  const { images } = await partLoaders[part]();
  const b64 = images[id];
  if (!b64) {
    return new Response("Not found", { status: 404 });
  }
  const body = Buffer.from(b64, "base64");
  return new Response(body, {
    headers: {
      "Content-Type": "image/jpeg",
      "Content-Length": String(body.length),
      // الصورة ثابتة لمعرّفها، فتُخزَّن طويلًا في المتصفح وشبكة التوزيع.
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
