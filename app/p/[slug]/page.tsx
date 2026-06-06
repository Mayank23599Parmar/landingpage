import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPageBySlug } from "@/lib/getPageBySlug";
import { PageTemplate } from "@/templates";

type Props = { params: { slug: string } };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = await getPageBySlug(params.slug);
  if (!page) return { title: "Page Not Found" };

  return {
    title: page.seo.title,
    description: page.seo.description,
    keywords: page.seo.keywords,
    openGraph: {
      title: page.seo.title,
      description: page.seo.description,
      url: page.seo.canonicalUrl,
      type: "website",
    },
    alternates: { canonical: page.seo.canonicalUrl },
  };
}

export default async function PublicPage({ params }: Props) {
  const page = await getPageBySlug(params.slug);
  if (!page) notFound();

  const headerSection = page.sections.find((s) => s.id === "header");
  const contactSection = page.sections.find((s) => s.id === "contact");
  const mapSection = page.sections.find((s) => s.id === "map");

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: headerSection?.data.businessName,
    address: mapSection?.data.address,
    telephone: contactSection?.data.phone,
    url: page.seo.canonicalUrl,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageTemplate pageData={page} />
    </>
  );
}
