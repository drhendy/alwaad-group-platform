"use client";
import type { Product } from "@/lib/types";
export type CartItem = { id: string; name: string; brand: string; price: number; image_url: string | null; qty: number };
export const CART_KEY = "alwaad-cart";
export function readCart(): CartItem[] { try { return JSON.parse(localStorage.getItem(CART_KEY) ?? "[]"); } catch { return []; } }
export default function AddToCartButton({ product, className = "" }: { product: Product; className?: string }) {
  const disabled = product.stock <= 0;
  return (
    <button disabled={disabled} onClick={() => {
      const cart = readCart(); const found = cart.find((i) => i.id === product.id);
      if (found) found.qty += 1; else cart.push({ id: product.id, name: product.name, brand: product.brand, price: Number(product.price), image_url: product.image_url, qty: 1 });
      localStorage.setItem(CART_KEY, JSON.stringify(cart)); window.dispatchEvent(new Event("alwaad-cart"));
    }} className={`rounded-lg bg-brand-blue px-4 py-2 text-sm font-bold text-white hover:bg-brand-deep disabled:cursor-not-allowed disabled:bg-gray-300 ${className}`}>
      {disabled ? "غير متوفر حاليًا" : "أضف إلى السلة 🛒"}
    </button>
  );
}
