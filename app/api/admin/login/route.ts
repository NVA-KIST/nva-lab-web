import { adminSessionCookieOptions, ADMIN_COOKIE_NAME, getSessionToken } from "@/lib/admin-auth";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  let password = "";

  try {
    const body = (await request.json()) as { password?: string };
    password = body.password ?? "";
  } catch {
    return NextResponse.json({ ok: false, message: "Invalid request" }, { status: 400 });
  }

  if (!process.env.ADMIN_PASSWORD) {
    return NextResponse.json({ ok: false, message: "Admin login is not configured" }, { status: 503 });
  }

  if (password !== process.env.ADMIN_PASSWORD) {
    return NextResponse.json({ ok: false, message: "Invalid password" }, { status: 401 });
  }

  const token = getSessionToken();
  if (!token) {
    return NextResponse.json({ ok: false, message: "Admin login is not configured" }, { status: 503 });
  }

  const response = NextResponse.json({ ok: true });
  response.cookies.set(ADMIN_COOKIE_NAME, token, adminSessionCookieOptions);
  return response;
}
