import type { OnboardingData } from "@/lib/types";

export function buildDefaultSEO(
  onboarding: OnboardingData,
  slug: string,
  appUrl: string
) {
  const businessName = onboarding.businessName || "My Business";
  const category = onboarding.category || "business";

  return {
    title: `${businessName} — Professional ${category} Services`,
    description:
      onboarding.about?.text?.slice(0, 160) ||
      `Welcome to ${businessName}. Contact us today to learn more.`,
    keywords: [businessName.toLowerCase(), category, "landing page"],
    canonicalUrl: `${appUrl}/p/${slug}`,
  };
}
