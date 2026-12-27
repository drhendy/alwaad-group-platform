import { NextResponse, type NextRequest } from "next/server"; import { getAuthServerClient } from "@/lib/auth";
export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");
  const sb = getAuthServerClient();
  if (code && sb) await sb.auth.exchangeCodeForSession(code);
  return NextResponse.redirect(new URL("/admin", request.url));
}
