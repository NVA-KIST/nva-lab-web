import { ADMIN_COOKIE_NAME, isValidSession } from "@/lib/admin-auth";
import { REVALIDATE_PATHS } from "@/lib/revalidate-paths";
import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const token = request.cookies.get(ADMIN_COOKIE_NAME)?.value;

  if (!isValidSession(token)) {
    return NextResponse.json({ ok: false, message: "Unauthorized" }, { status: 401 });
  }

  REVALIDATE_PATHS.forEach((path) => revalidatePath(path));

  return NextResponse.json({ ok: true, revalidated: [...REVALIDATE_PATHS] });
}
