"use client";
import Link from "next/link"; import { useEffect, useState } from "react"; import { readCart } from "./AddToCartButton";
export default function CartLink() {
  const [count, setCount] = useState(0);
  useEffect(() => { const update = () => setCount(readCart().reduce((s, i) => s + i.qty, 0)); update(); window.addEventListener("alwaad-cart", update); return () => window.removeEventListener("alwaad-cart", update); }, []);
  return <Link href="/cart" className="relative rounded-lg bg-white/10 px-3 py-2 text-sm font-bold">السلة 🛒{count > 0 && <span className="absolute -top-2 -left-2 rounded-full bg-red-600 px-1.5 text-xs text-white">{count}</span>}</Link>;
}
