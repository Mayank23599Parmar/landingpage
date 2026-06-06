import { connectDB } from "@/lib/mongodb";
import { Page } from "@/lib/models/Page";
import type { PageData } from "@/lib/types";

export async function getPageBySlug(slug: string): Promise<PageData | null> {
  await connectDB();
  const page = await Page.findOne({ slug, status: "published" }).lean();
  if (!page) return null;

  return {
    ...page,
    _id: page._id.toString(),
    userId: page.userId.toString(),
  } as PageData;
}

export async function getPageById(pageId: string): Promise<PageData | null> {
  await connectDB();
  const page = await Page.findById(pageId).lean();
  if (!page) return null;

  return {
    ...page,
    _id: page._id.toString(),
    userId: page.userId.toString(),
  } as PageData;
}
