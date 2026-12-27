import { NextResponse } from "next/server"; import { getPublishedProducts } from "@/lib/store"; import { supabaseConfigured } from "@/lib/supabase";
export const dynamic = "force-dynamic";
export async function GET() { return NextResponse.json({ mode: supabaseConfigured() ? "supabase" : "unconfigured", products: await getPublishedProducts() }); }
