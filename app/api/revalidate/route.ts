import { REVALIDATE_PATHS } from "@/lib/revalidate-paths";
import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";

const paths = [...REVALIDATE_PATHS];

function revalidate(request: NextRequest) {
  const secret = request.nextUrl.searchParams.get("secret");

  if (!process.env.REVALIDATE_SECRET || secret !== process.env.REVALIDATE_SECRET) {
    return NextResponse.json({ ok: false, message: "Invalid revalidate secret" }, { status: 401 });
  }

  paths.forEach((path) => revalidatePath(path));
  return NextResponse.json({ ok: true, revalidated: paths });
}

export async function GET(request: NextRequest) {
  return revalidate(request);
}

export async function POST(request: NextRequest) {
  return revalidate(request);
}
