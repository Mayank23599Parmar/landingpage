export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 50)
    .replace(/^-|-$/g, "");
}

export async function generateUniqueSlug(
  businessName: string,
  checkExists: (slug: string) => Promise<boolean>
): Promise<string> {
  const base = slugify(businessName) || "my-page";
  let slug = base;
  let counter = 2;

  while (await checkExists(slug)) {
    slug = `${base}-${counter}`;
    counter++;
  }

  return slug;
}
