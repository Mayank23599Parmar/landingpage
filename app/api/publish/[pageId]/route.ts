import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { Page } from "@/lib/models/Page";
import { User } from "@/lib/models/User";
import { getAuthUser } from "@/lib/apiAuth";

type RouteContext = { params: { pageId: string } };

export async function POST(_request: Request, { params }: RouteContext) {
  const user = await getAuthUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  await connectDB();

  const dbUser = await User.findById(user.id);
  if (!dbUser) {
    return NextResponse.json({ error: "User not found" }, { status: 404 });
  }

  if (!dbUser.isPaid) {
    return NextResponse.json(
      { error: "Payment required", redirect: "/pricing" },
      { status: 402 }
    );
  }

  const page = await Page.findOne({ _id: params.pageId, userId: user.id });
  if (!page) {
    return NextResponse.json({ error: "Page not found" }, { status: 404 });
  }

  page.status = "published";
  page.seo.canonicalUrl = `${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/p/${page.slug}`;
  await page.save();

  return NextResponse.json({
    slug: page.slug,
    url: `/p/${page.slug}`,
    status: page.status,
  });
}
