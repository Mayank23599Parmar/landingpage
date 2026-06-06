import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { Page } from "@/lib/models/Page";
import { User } from "@/lib/models/User";
import { getAuthUser } from "@/lib/apiAuth";
import { buildPageFromOnboarding } from "@/lib/pageDefaults";
import { generateUniqueSlug } from "@/lib/utils/slugify";

export async function GET() {
  const user = await getAuthUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  await connectDB();
  const pages = await Page.find({ userId: user.id }).sort({ updatedAt: -1 });
  return NextResponse.json(pages);
}

export async function POST(request: Request) {
  const user = await getAuthUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { templateId } = await request.json();
    await connectDB();

    const dbUser = await User.findById(user.id);
    if (!dbUser) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    const pageDefaults = buildPageFromOnboarding(
      dbUser.onboardingData,
      templateId
    );

    const slug = await generateUniqueSlug(
      dbUser.onboardingData.businessName || "my-business",
      async (s) => !!(await Page.findOne({ slug: s }))
    );

    const page = await Page.create({
      userId: user.id,
      ...pageDefaults,
      slug,
      seo: {
        ...pageDefaults.seo,
        canonicalUrl: `${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/p/${slug}`,
      },
    });

    dbUser.currentPageId = page._id;
    await dbUser.save();

    return NextResponse.json(page, { status: 201 });
  } catch (error) {
    console.error("Create page error:", error);
    return NextResponse.json({ error: "Failed to create page" }, { status: 500 });
  }
}
