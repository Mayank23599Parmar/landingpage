import type { OnboardingData, PageData } from "@/lib/types";
import { getRecommendedTemplate, getTemplateById } from "@/lib/templates";
import { buildDefaultSEO } from "@/lib/utils/seoDefaults";
import { slugify } from "@/lib/utils/slugify";
import {
  getIndustryContent,
  getIndustryFromTemplateId,
  getTemplateIndex,
} from "@/lib/industryContent";
import { getAboutPlaceholderImage } from "@/lib/placeholders";

export function buildPageFromOnboarding(
  onboarding: OnboardingData,
  templateId?: string,
  appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"
): Omit<PageData, "_id" | "userId"> {
  const businessName = onboarding.businessName || "My Business";
  const slug = slugify(businessName) || "my-business";
  const template = templateId || getRecommendedTemplate(onboarding.category);
  const templateMeta = getTemplateById(template);

  // ── Industry content fallbacks ────────────────────────────────────────────
  const industryKey =
    onboarding.category ?? getIndustryFromTemplateId(template) ?? "clinic";
  const content = getIndustryContent(industryKey);
  const tplIndex = getTemplateIndex(template);

  // Pick a hero image based on the template variant index so each template
  // gets a distinct default photo. The index is clamped to the heroImages array.
  const heroImages = content?.heroImages ?? [];
  const heroImageIndex = tplIndex % Math.max(heroImages.length, 1);
  const defaultHeroImage = heroImages[heroImageIndex] ?? null;

  // Headline / subheadline
  const headlines = content?.headlines ?? [];
  const subheadlines = content?.subheadlines ?? [];
  const taglines = content?.taglines ?? [];
  const ctaTexts = content?.ctaTexts ?? [];

  const defaultHeadline =
    headlines[tplIndex % Math.max(headlines.length, 1)] ??
    `Welcome to ${businessName}`;
  const defaultSubheadline =
    subheadlines[tplIndex % Math.max(subheadlines.length, 1)] ??
    "Quality service you can trust — book your appointment today.";
  const defaultTagline =
    taglines[tplIndex % Math.max(taglines.length, 1)] ??
    "Your trusted partner";
  const defaultCta =
    ctaTexts[tplIndex % Math.max(ctaTexts.length, 1)] ?? "Get in Touch";

  // Services
  const industryServices = content?.services ?? [];
  const userServices =
    onboarding.services?.map((s, i) => ({
      icon: industryServices[i]?.icon ??
        ["star", "heart", "sparkles", "shield", "zap", "award", "check", "gift"][i % 8],
      title: s.name,
      description: s.description,
    })) ?? [];

  // Use user-provided services if any, otherwise pre-fill from industry content
  const services = userServices.length ? userServices : industryServices;

  // About body
  const defaultAboutBody =
    onboarding.about?.text ??
    content?.about ??
    "Tell your story here.";

  // Stats
  const defaultStats = content?.stats ?? [
    { value: "10+", label: "Years Experience" },
    { value: "500+", label: "Happy Clients" },
    { value: "4.9/5", label: "Rating" },
  ];
  const aboutStats = onboarding.about?.foundingYear
    ? [
        {
          value: `${new Date().getFullYear() - onboarding.about.foundingYear}+`,
          label: "Years Experience",
        },
        { value: onboarding.about.teamSize || defaultStats[1]?.value || "5+", label: "Team Members" },
        defaultStats[2] ?? { value: "4.9/5", label: "Customer Rating" },
      ]
    : defaultStats;

  // Testimonials
  const defaultTestimonials = content?.testimonials ?? [
    { name: "Happy Customer", text: "Excellent service and great experience!", rating: 5, avatar: null },
  ];

  return {
    slug,
    status: "draft",
    templateId: template,
    seo: buildDefaultSEO(onboarding, slug, appUrl),
    settings: {
      primaryColor: templateMeta?.colors.primary ?? "#2563EB",
      secondaryColor: templateMeta?.colors.secondary ?? "#10B981",
      backgroundColor: "#FFFFFF",
      textColor: "#1F2937",
      fontPairing: "raleway_lato",
    },
    sections: [
      {
        id: "header",
        type: "header",
        visible: true,
        order: 1,
        data: {
          logo: null,
          businessName,
          tagline: onboarding.about?.mission || defaultTagline,
          navLinks: ["Services", "About", "Contact"],
          ctaText: defaultCta,
          ctaPhone: onboarding.whatsapp || "",
        },
      },
      {
        id: "hero",
        type: "hero",
        visible: true,
        order: 2,
        data: {
          headline: onboarding.about?.mission
            ? `Welcome to ${businessName}`
            : defaultHeadline.replace("{name}", businessName),
          subheadline: onboarding.about?.mission
            ? onboarding.about.mission
            : defaultSubheadline,
          // Always set a hero background image so the page looks complete
          backgroundImage: onboarding.heroImage ?? defaultHeroImage,
          ctaText: defaultCta,
          ctaLink: onboarding.whatsapp
            ? `https://wa.me/91${onboarding.whatsapp.replace(/\D/g, "")}`
            : "#contact",
        },
      },
      {
        id: "services",
        type: "services",
        visible: true,
        order: 3,
        data: {
          heading: "Our Services",
          items: services.length
            ? services
            : [{ icon: "star", title: "Service 1", description: "Add your services in the editor" }],
        },
      },
      {
        id: "about",
        type: "about",
        visible: true,
        order: 4,
        data: {
          heading: "About Us",
          body: defaultAboutBody,
          image: getAboutPlaceholderImage(industryKey),
          stats: aboutStats,
          foundedYear: onboarding.about?.foundingYear,
          teamSize: onboarding.about?.teamSize,
        },
      },
      {
        id: "testimonials",
        type: "testimonials",
        visible: true,
        order: 5,
        data: {
          heading: "What Our Customers Say",
          items: defaultTestimonials,
        },
      },
      {
        id: "social",
        type: "social",
        visible: true,
        order: 6,
        data: {
          instagram: onboarding.social?.instagram || null,
          facebook: onboarding.social?.facebook || null,
          youtube: onboarding.social?.youtube || null,
        },
      },
      {
        id: "map",
        type: "map",
        visible: true,
        order: 7,
        data: {
          address: onboarding.location?.address || "",
          googleMapsEmbed: onboarding.location?.googleMapsEmbed || "",
          workingHours: onboarding.location?.workingHours || "Mon–Sat: 9am–7pm",
        },
      },
      {
        id: "contact",
        type: "contact",
        visible: true,
        order: 8,
        data: {
          phone: onboarding.whatsapp || "",
          email: onboarding.email || "",
          whatsapp: onboarding.whatsapp || "",
          formEnabled: false,
        },
      },
      {
        id: "footer",
        type: "footer",
        visible: true,
        order: 9,
        data: {
          copyright: `© ${new Date().getFullYear()} ${businessName}. All rights reserved.`,
          poweredBy: "Built with PageCraft",
        },
      },
    ],
  };
}
