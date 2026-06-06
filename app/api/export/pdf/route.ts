import { NextResponse } from "next/server";
import { getAuthUser } from "@/lib/apiAuth";

export async function POST(request: Request) {
  const user = await getAuthUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { slug } = await request.json();
  if (!slug) {
    return NextResponse.json({ error: "Slug required" }, { status: 400 });
  }

  // Server-side Puppeteer PDF export — install puppeteer for production use
  return NextResponse.json({
    message: "Use client-side PDF export from the editor, or install puppeteer for server export",
    slug,
    publicUrl: `${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/p/${slug}`,
  });
}
