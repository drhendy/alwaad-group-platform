import { getSupabase } from "./supabase";
import type { Product } from "./types";
const PUBLIC_COLS = "id,name,brand,category,description,price,compare_at_price,stock,image_url,is_published,is_featured,sales_count,created_at";
function shape(row: Record<string, unknown>): Product {
  return { ...(row as unknown as Product), cost: 0, source_url: null };
}
// من دون إعداد Supabase ترجع القوائم فارغة — لا منتجات وهمية أبدًا.
export async function getPublishedProducts(): Promise<Product[]> {
  const sb = getSupabase(); if (!sb) return [];
  const { data, error } = await sb.from("products").select(PUBLIC_COLS).eq("is_published", true).order("created_at", { ascending: false });
  if (error) return [];
  return (data ?? []).map((r) => shape(r as Record<string, unknown>));
}
export async function getProduct(id: string): Promise<Product | null> {
  const sb = getSupabase(); if (!sb) return null;
  const { data } = await sb.from("products").select(PUBLIC_COLS).eq("id", id).eq("is_published", true).maybeSingle();
  return data ? shape(data as Record<string, unknown>) : null;
}
