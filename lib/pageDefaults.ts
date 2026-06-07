import type { OnboardingData, PageData, PageSection } from "@/lib/types";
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

  // ── Industry-specific extra sections ────────────────────────────────────────
  // These add structural uniqueness — restaurant gets a menu, salon gets a gallery,
  // clinic gets a team section — so templates feel genuinely different per industry.

  const isRestaurant = industryKey === "restaurant";
  const isSalon = industryKey === "salon";
  const isCreative = industryKey === "creative";
  const isRetail = industryKey === "retail";
  const isClinic = industryKey === "clinic";
  const isProfessional = industryKey === "professional";

  const extraSection: PageSection | null =
    isRestaurant
      ? {
          id: "menu",
          type: "menu",
          visible: true,
          order: 35, // between services (30) and about (40)
          data: {
            heading: "Our Menu",
            subheading: "Fresh ingredients, crafted with passion",
            categories: [
              {
                category: "Starters",
                items: [
                  { name: "Seasonal Soup", description: "Chef's daily selection with artisan bread", price: "$10" },
                  { name: "House Salad", description: "Mixed greens, cherry tomatoes, house vinaigrette", price: "$12" },
                  { name: "Chef's Bruschetta", description: "Toasted sourdough, heirloom tomatoes, fresh basil", price: "$14", badge: "Chef's Pick" },
                ],
              },
              {
                category: "Mains",
                items: [
                  { name: "Signature Pasta", description: "House-made fresh pasta with chef's seasonal sauce", price: "$24", badge: "Signature" },
                  { name: "Grilled Protein", description: "Market-fresh selection, seasonal vegetables, herbs", price: "$32" },
                  { name: "Vegetarian Special", description: "Seasonal vegetable medley, grains, roasted garlic", price: "$22", badge: "Vegan" },
                ],
              },
              {
                category: "Desserts",
                items: [
                  { name: "Daily Special", description: "Ask your server for today's dessert selection", price: "$12", badge: "Must Try" },
                  { name: "Artisan Ice Cream", description: "Three scoops of house-made seasonal ice cream", price: "$10" },
                ],
              },
            ],
          },
        }
      : (isSalon || isCreative || isRetail)
      ? {
          id: "gallery",
          type: "gallery",
          visible: true,
          order: 35,
          data: {
            heading: isSalon ? "Our Work" : isCreative ? "Portfolio" : "Our Collection",
            subheading: isSalon
              ? "Every client is a work of art"
              : isCreative
              ? "Creative vision, exceptional execution"
              : "Curated selections, hand-picked for you",
            industry: industryKey,
            items: [], // will use auto-generated placeholder photos
          },
        }
      : (isClinic || isProfessional)
      ? {
          id: "team",
          type: "team",
          visible: true,
          order: 35,
          data: {
            heading: isClinic ? "Meet Our Team" : "Our Experts",
            subheading: isClinic
              ? "Qualified professionals dedicated to your well-being"
              : "Experienced professionals committed to excellence",
            members: [], // will use default members from TeamSection
          },
        }
      : null;

  // ── Build sections array ─────────────────────────────────────────────────────
  const baseSections: PageSection[] = [
    {
      id: "header",
      type: "header",
      visible: true,
      order: 10,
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
      order: 20,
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
      order: 30,
      data: {
        heading: isRestaurant ? "Dining Experience" : "Our Services",
        items: services.length
          ? services
          : [{ icon: "star", title: "Service 1", description: "Add your services in the editor" }],
      },
    },
    // Extra industry section inserted at order 35 (if any)
    ...(extraSection ? [extraSection] : []),
    {
      id: "about",
      type: "about",
      visible: true,
      order: 40,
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
      order: 50,
      data: {
        heading: "What Our Customers Say",
        items: defaultTestimonials,
      },
    },
    {
      id: "social",
      type: "social",
      visible: true,
      order: 60,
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
      order: 70,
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
      order: 80,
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
      order: 90,
      data: {
        copyright: `© ${new Date().getFullYear()} ${businessName}. All rights reserved.`,
        poweredBy: "Built with PageCraft",
      },
    },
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
    sections: baseSections,
  };
}
