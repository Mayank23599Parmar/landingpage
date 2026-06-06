import type { BusinessCategory, TemplateMeta } from "@/lib/types";

// ─── Original 10 templates (legacy IDs — kept for DB compatibility) ─────────

const LEGACY_TEMPLATES: TemplateMeta[] = [
  {
    id: "template_classic_professional",
    name: "Classic Professional",
    style: "professional",
    industries: ["Law firms", "CA offices", "Consultants", "Finance"],
    recommendedFor: ["professional"],
    colors: { primary: "#1E3A5F", secondary: "#C9A227" },
    description: "Clean, corporate, trust-focused design",
  },
  {
    id: "template_bold_modern",
    name: "Bold Modern",
    style: "bold",
    industries: ["Gyms", "Sports", "Youth brands", "Events"],
    recommendedFor: ["gym"],
    colors: { primary: "#000000", secondary: "#FFE500" },
    description: "High contrast, big typography, energetic",
  },
  {
    id: "template_soft_medical",
    name: "Soft Medical",
    style: "simple",
    industries: ["Clinics", "Hospitals", "Dental", "Physiotherapy"],
    recommendedFor: ["clinic"],
    colors: { primary: "#2563EB", secondary: "#10B981" },
    description: "Clean, calming, trustworthy medical design",
  },
  {
    id: "template_warm_restaurant",
    name: "Warm Restaurant",
    style: "animated",
    industries: ["Restaurants", "Cafes", "Bakeries", "Catering"],
    recommendedFor: ["restaurant"],
    colors: { primary: "#92400E", secondary: "#F59E0B" },
    description: "Earthy, appetizing, cozy food business layout",
  },
  {
    id: "template_glamour_beauty",
    name: "Glamour Beauty",
    style: "animated",
    industries: ["Salons", "Spas", "Beauty parlours", "Bridal"],
    recommendedFor: ["salon"],
    colors: { primary: "#BE185D", secondary: "#F9A8D4" },
    description: "Luxurious, feminine, aspirational beauty design",
  },
  {
    id: "template_tech_startup",
    name: "Tech Startup",
    style: "bold",
    industries: ["IT companies", "App developers", "Digital agencies"],
    recommendedFor: ["tech"],
    colors: { primary: "#7C3AED", secondary: "#06B6D4" },
    description: "Dark mode, futuristic, sleek tech aesthetic",
  },
  {
    id: "template_real_estate",
    name: "Real Estate",
    style: "professional",
    industries: ["Real estate agents", "Builders", "Interior designers"],
    recommendedFor: ["real_estate"],
    colors: { primary: "#374151", secondary: "#D4AF37" },
    description: "Premium, sophisticated property showcase",
  },
  {
    id: "template_vibrant_retail",
    name: "Vibrant Retail",
    style: "animated",
    industries: ["Clothing stores", "Gift shops", "Electronics retail"],
    recommendedFor: ["retail"],
    colors: { primary: "#F97316", secondary: "#14B8A6" },
    description: "Colorful, playful, high-energy shopping vibe",
  },
  {
    id: "template_minimal_creative",
    name: "Minimal Creative",
    style: "simple",
    industries: ["Photographers", "Designers", "Artists", "Freelancers"],
    recommendedFor: ["creative"],
    colors: { primary: "#111827", secondary: "#6366F1" },
    description: "Ultra-minimal portfolio-style layout",
  },
  {
    id: "template_education_coaching",
    name: "Education Coaching",
    style: "professional",
    industries: ["Coaching centres", "Tutors", "Schools", "Online courses"],
    recommendedFor: ["education"],
    colors: { primary: "#1D4ED8", secondary: "#F97316" },
    description: "Friendly, motivational, structured education layout",
  },
];

// ─── Helpers to build the 90 new variant entries ─────────────────────────────

// Map combo index → style tag
const COMBO_STYLE: TemplateMeta["style"][] = [
  "simple",        // 0 centered/grid
  "professional",  // 1 magazine/numbered
  "professional",  // 2 split-left/feature
  "animated",      // 3 fullscreen/large-cards
  "bold",          // 4 diagonal/dark
  "simple",        // 5 minimal/numbered
  "animated",      // 6 centered/menu
  "simple",        // 7 split-left/grid fast
  "bold",          // 8 fullscreen/dark explosive
];

interface IndustryVariantDef {
  industry: BusinessCategory;
  industries: string[];
  names: string[];          // 9 names (for variants 2-10)
  descs: string[];          // 9 descriptions
  colors: Array<{ primary: string; secondary: string }>;
}

const VARIANT_DEFS: IndustryVariantDef[] = [
  // ── clinic ─────────────────────────────────────────────────────────────────
  {
    industry: "clinic",
    industries: ["Clinics", "Hospitals", "Dental", "Physiotherapy"],
    names: [
      "FreshCare",        // 2
      "Heritage Health",  // 3
      "TechCare",         // 4
      "Wellness Green",   // 5
      "MediFusion",       // 6 dark
      "Clarity Clinic",   // 7
      "Soothing Care",    // 8
      "BrightHealth",     // 9
      "NightWatch Medical", // 10 dark
    ],
    descs: [
      "Fresh sky-blue tones for a modern, trustworthy feel",
      "Teal and amber heritage look for established clinics",
      "Indigo-violet gradient — tech-forward health brand",
      "Emerald green wellness-focused layout",
      "Dark cyan — premium night-mode medical experience",
      "Indigo and pink — friendly, approachable clinic",
      "Sky and amber — warm, inviting health centre",
      "Teal and orange — energetic, vibrant health brand",
      "Dark navy — authoritative premium medical practice",
    ],
    colors: [
      { primary: "#0EA5E9", secondary: "#10B981" },
      { primary: "#0F766E", secondary: "#D97706" },
      { primary: "#2563EB", secondary: "#7C3AED" },
      { primary: "#059669", secondary: "#0EA5E9" },
      { primary: "#1E3A5F", secondary: "#06B6D4" },
      { primary: "#6366F1", secondary: "#EC4899" },
      { primary: "#0284C7", secondary: "#F59E0B" },
      { primary: "#14B8A6", secondary: "#F97316" },
      { primary: "#1D4ED8", secondary: "#10B981" },
    ],
  },

  // ── restaurant ─────────────────────────────────────────────────────────────
  {
    industry: "restaurant",
    industries: ["Restaurants", "Cafes", "Bakeries", "Catering"],
    names: [
      "Harvest Table",    // 2
      "Heritage Bistro",  // 3
      "Flame & Fork",     // 4
      "Amber Kitchen",    // 5
      "Ember Dining",     // 6 dark
      "Spice Route",      // 7
      "Rustic Hearth",    // 8
      "Garden Fresh",     // 9
      "Midnight Feast",   // 10 dark
    ],
    descs: [
      "Warm amber and red — inviting, appetite-stirring layout",
      "Deep brown tones for a sophisticated heritage bistro",
      "Red-orange gradient — vibrant fast-casual energy",
      "Rich amber on dark wood — artisanal bakery feel",
      "Dark amber — exclusive fine-dining dark experience",
      "Amber and forest — rustic farm-to-table restaurant",
      "Deep orange on dark — warm, intimate dinner ambiance",
      "Amber and emerald — fresh, farm-fresh café vibe",
      "Dark stone and gold — midnight supper club aesthetic",
    ],
    colors: [
      { primary: "#D97706", secondary: "#DC2626" },
      { primary: "#92400E", secondary: "#F59E0B" },
      { primary: "#EF4444", secondary: "#F97316" },
      { primary: "#78350F", secondary: "#FBBF24" },
      { primary: "#451A03", secondary: "#D97706" },
      { primary: "#B45309", secondary: "#065F46" },
      { primary: "#7C2D12", secondary: "#FCD34D" },
      { primary: "#D97706", secondary: "#059669" },
      { primary: "#1C1917", secondary: "#F59E0B" },
    ],
  },

  // ── salon ──────────────────────────────────────────────────────────────────
  {
    industry: "salon",
    industries: ["Salons", "Spas", "Beauty parlours", "Bridal"],
    names: [
      "Blush Studio",      // 2
      "Rose Luxe",         // 3
      "Violet Glow",       // 4
      "Petal & Powder",    // 5
      "Midnight Glam",     // 6 dark
      "Velvet Rose",       // 7
      "Flair Salon",       // 8
      "Radiant Beauty",    // 9
      "Noir Luxe",         // 10 dark
    ],
    descs: [
      "Pink and rose — magazine-style luxury salon",
      "Soft rose and blush — feminine, elegant beauty brand",
      "Purple gradient — bold, modern beauty studio",
      "Rose and gold — classic bridal and beauty experience",
      "Dark purple — exclusive, high-end beauty lounge",
      "Rose and violet gradient — glamorous editorial feel",
      "Pink and amber — vibrant, trendy beauty salon",
      "Deep rose tones — sophisticated beauty portfolio",
      "Dark fuchsia — moody, high-fashion beauty brand",
    ],
    colors: [
      { primary: "#DB2777", secondary: "#EC4899" },
      { primary: "#BE185D", secondary: "#F9A8D4" },
      { primary: "#9333EA", secondary: "#EC4899" },
      { primary: "#F43F5E", secondary: "#FBBF24" },
      { primary: "#4C1D95", secondary: "#EC4899" },
      { primary: "#BE185D", secondary: "#7C3AED" },
      { primary: "#DB2777", secondary: "#F59E0B" },
      { primary: "#E11D48", secondary: "#FB7185" },
      { primary: "#701A75", secondary: "#EC4899" },
    ],
  },

  // ── gym ────────────────────────────────────────────────────────────────────
  {
    industry: "gym",
    industries: ["Gyms", "Sports", "Youth brands", "Events"],
    names: [
      "Iron & Fire",       // 2
      "PeakForce",         // 3
      "Crimson Edge",      // 4
      "StrikeZone",        // 5
      "Dark Matter Gym",   // 6 dark
      "PurpleStorm",       // 7
      "Gold Standard",     // 8
      "BlueShift Sports",  // 9
      "Abyss Athletics",   // 10 dark
    ],
    descs: [
      "Red-orange gradient — explosive energy and power",
      "Orange on black — intense, no-excuses training brand",
      "Red and yellow — championship sports club feel",
      "Black and red — raw, underground gym aesthetic",
      "Dark zinc and red — elite, serious training facility",
      "Purple and orange — dynamic sports performance brand",
      "Amber on black — gold-standard athletic excellence",
      "Red and blue — versatile, professional sports centre",
      "Jet black and orange — midnight warrior gym brand",
    ],
    colors: [
      { primary: "#EF4444", secondary: "#F97316" },
      { primary: "#F97316", secondary: "#111827" },
      { primary: "#DC2626", secondary: "#FBBF24" },
      { primary: "#111827", secondary: "#EF4444" },
      { primary: "#18181B", secondary: "#EF4444" },
      { primary: "#7C3AED", secondary: "#F97316" },
      { primary: "#F59E0B", secondary: "#111827" },
      { primary: "#DC2626", secondary: "#3B82F6" },
      { primary: "#09090B", secondary: "#F97316" },
    ],
  },

  // ── tech ───────────────────────────────────────────────────────────────────
  {
    industry: "tech",
    industries: ["IT companies", "App developers", "Digital agencies"],
    names: [
      "Indigo Labs",       // 2
      "Nexus Purple",      // 3
      "BluePrint Tech",    // 4
      "SkyStack",          // 5
      "DeepCore",          // 6 dark
      "VioletAI",          // 7
      "IndigoX",           // 8
      "SlateOS",           // 9
      "QuantumDark",       // 10 dark
    ],
    descs: [
      "Indigo-cyan gradient — modern SaaS and app brand",
      "Purple and emerald — growth-oriented tech startup",
      "Blue-purple gradient — enterprise software look",
      "Sky and indigo — clean, scalable tech platform",
      "Dark indigo — elite, futuristic AI/ML company",
      "Violet and amber — innovative, creative tech agency",
      "Indigo and pink gradient — consumer-facing app brand",
      "Dark slate — minimal, focused developer brand",
      "Deep navy — cybersecurity and enterprise dark theme",
    ],
    colors: [
      { primary: "#6366F1", secondary: "#06B6D4" },
      { primary: "#7C3AED", secondary: "#10B981" },
      { primary: "#2563EB", secondary: "#7C3AED" },
      { primary: "#0EA5E9", secondary: "#6366F1" },
      { primary: "#312E81", secondary: "#06B6D4" },
      { primary: "#8B5CF6", secondary: "#F59E0B" },
      { primary: "#6366F1", secondary: "#EC4899" },
      { primary: "#0F172A", secondary: "#6366F1" },
      { primary: "#1E1B4B", secondary: "#8B5CF6" },
    ],
  },

  // ── real_estate ────────────────────────────────────────────────────────────
  {
    industry: "real_estate",
    industries: ["Real estate agents", "Builders", "Interior designers"],
    names: [
      "Golden Keys",       // 2
      "Amber Estate",      // 3
      "Stone & Gold",      // 4
      "Obsidian Realty",   // 5
      "Noir Properties",   // 6 dark
      "Slate & Emerald",   // 7
      "Prestige Homes",    // 8
      "Bronze Acre",       // 9
      "Crown Estate",      // 10 dark
    ],
    descs: [
      "Gold and slate — premium property showcase layout",
      "Amber and charcoal — distinguished real estate brand",
      "Stone gradient — luxury interior design portfolio",
      "Dark stone and gold — ultra-premium property listing",
      "Jet black and gold — exclusive luxury properties",
      "Gray and emerald — sustainable, modern property brand",
      "Dark slate and amber — sophisticated urban realty",
      "Warm stone and yellow — approachable, community builder",
      "Dark zinc and gold — high-end residential showcase",
    ],
    colors: [
      { primary: "#D4AF37", secondary: "#374151" },
      { primary: "#B45309", secondary: "#1F2937" },
      { primary: "#78716C", secondary: "#D4AF37" },
      { primary: "#1C1917", secondary: "#D4AF37" },
      { primary: "#0C0A09", secondary: "#D4AF37" },
      { primary: "#374151", secondary: "#10B981" },
      { primary: "#1E293B", secondary: "#F59E0B" },
      { primary: "#44403C", secondary: "#EAB308" },
      { primary: "#18181B", secondary: "#D4AF37" },
    ],
  },

  // ── retail ─────────────────────────────────────────────────────────────────
  {
    industry: "retail",
    industries: ["Clothing stores", "Gift shops", "Electronics retail"],
    names: [
      "Zest Store",        // 2
      "FlameShop",         // 3
      "Blush & Bloom",     // 4
      "AquaBazaar",        // 5
      "Ember Market",      // 6 dark-ish
      "GreenLeaf Retail",  // 7
      "Violet Shelf",      // 8
      "SunBurst Shop",     // 9
      "Midnight Market",   // 10 dark
    ],
    descs: [
      "Orange and teal — high-energy, colourful shop layout",
      "Red and yellow gradient — bold clearance-sale energy",
      "Pink and violet — fashion-forward boutique design",
      "Cyan and orange — fresh, modern electronics retail",
      "Deep orange — warm, welcoming market storefront",
      "Emerald and amber — natural, eco-friendly retail brand",
      "Violet and orange — quirky, creative gift shop vibe",
      "Amber and red — classic, eye-catching retail display",
      "Dark and orange — sleek midnight flash-sale store",
    ],
    colors: [
      { primary: "#F97316", secondary: "#14B8A6" },
      { primary: "#EF4444", secondary: "#FBBF24" },
      { primary: "#EC4899", secondary: "#8B5CF6" },
      { primary: "#06B6D4", secondary: "#F97316" },
      { primary: "#7C2D12", secondary: "#F97316" },
      { primary: "#10B981", secondary: "#F59E0B" },
      { primary: "#8B5CF6", secondary: "#F97316" },
      { primary: "#F59E0B", secondary: "#EF4444" },
      { primary: "#1C1917", secondary: "#F97316" },
    ],
  },

  // ── creative ───────────────────────────────────────────────────────────────
  {
    industry: "creative",
    industries: ["Photographers", "Designers", "Artists", "Freelancers"],
    names: [
      "Frame & Indigo",    // 2
      "Monochrome Studio", // 3
      "Dark Canvas",       // 4
      "Slate & Mint",      // 5
      "Void Creative",     // 6 dark
      "Charcoal & Flame",  // 7
      "Shadow & Cyan",     // 8
      "Ink & Crimson",     // 9
      "Obsidian Portfolio",// 10 dark
    ],
    descs: [
      "Near-black and indigo — bold editorial portfolio",
      "Charcoal and amber — warm, timeless creative studio",
      "Dark slate and pink gradient — fashion photographer look",
      "Dark zinc and mint — clean, focused design portfolio",
      "Jet black and violet — dark-mode creative agency",
      "Slate and orange — confident, striking freelancer brand",
      "Near-black and cyan gradient — digital artist showcase",
      "Dark slate and crimson — dramatic fine-art portfolio",
      "Jet zinc and indigo — minimalist developer/designer brand",
    ],
    colors: [
      { primary: "#111827", secondary: "#6366F1" },
      { primary: "#1F2937", secondary: "#F59E0B" },
      { primary: "#0F172A", secondary: "#EC4899" },
      { primary: "#18181B", secondary: "#10B981" },
      { primary: "#030712", secondary: "#8B5CF6" },
      { primary: "#374151", secondary: "#F97316" },
      { primary: "#111827", secondary: "#06B6D4" },
      { primary: "#1E293B", secondary: "#F43F5E" },
      { primary: "#09090B", secondary: "#6366F1" },
    ],
  },

  // ── education ──────────────────────────────────────────────────────────────
  {
    industry: "education",
    industries: ["Coaching centres", "Tutors", "Schools", "Online courses"],
    names: [
      "LearnBlue",         // 2
      "KnowledgeArc",      // 3
      "Purple Academy",    // 4
      "SkyLearn",          // 5
      "NavyScholar",       // 6 dark
      "GreenMind",         // 7
      "BlueRose Academy",  // 8
      "TealMentor",        // 9
      "NightClass",        // 10 dark
    ],
    descs: [
      "Blue and orange — classic, energetic coaching brand",
      "Blue and emerald — professional, growth-focused academy",
      "Purple and amber gradient — creative, inspiring curriculum",
      "Sky and orange — bright, friendly online learning platform",
      "Dark navy — prestigious, traditional educational institution",
      "Emerald and blue — science and nature-themed education",
      "Blue and pink gradient — inclusive, modern tutoring brand",
      "Teal and orange — warm, motivational coaching centre",
      "Dark indigo — professional evening/online courses brand",
    ],
    colors: [
      { primary: "#2563EB", secondary: "#F97316" },
      { primary: "#1D4ED8", secondary: "#10B981" },
      { primary: "#7C3AED", secondary: "#F59E0B" },
      { primary: "#0EA5E9", secondary: "#F97316" },
      { primary: "#1E3A8A", secondary: "#F97316" },
      { primary: "#059669", secondary: "#3B82F6" },
      { primary: "#2563EB", secondary: "#EC4899" },
      { primary: "#0F766E", secondary: "#F97316" },
      { primary: "#1E1B4B", secondary: "#F59E0B" },
    ],
  },

  // ── professional ───────────────────────────────────────────────────────────
  {
    industry: "professional",
    industries: ["Law firms", "CA offices", "Consultants", "Finance"],
    names: [
      "NavyBridge",        // 2
      "Charcoal & Gold",   // 3
      "Slate Counsel",     // 4
      "Slate & Emerald",   // 5
      "Onyx Advisors",     // 6 dark
      "IndigoFirm",        // 7
      "GrayPeak",          // 8
      "Slate & Rose",      // 9
      "Midnight Partners", // 10 dark
    ],
    descs: [
      "Deep navy and amber — authoritative law firm brand",
      "Charcoal and gold — distinguished CA / finance office",
      "Dark slate and bronze — premium consulting practice",
      "Slate and emerald — modern, sustainable advisory firm",
      "Jet black and gold — ultra-premium dark advisory brand",
      "Navy and indigo gradient — forward-thinking consultancy",
      "Gray and amber — established, reliable professional firm",
      "Charcoal and gradient — contemporary professional brand",
      "Near-black and gold — exclusive investment/legal brand",
    ],
    colors: [
      { primary: "#1E3A5F", secondary: "#D97706" },
      { primary: "#1F2937", secondary: "#D4AF37" },
      { primary: "#0F172A", secondary: "#B45309" },
      { primary: "#1E293B", secondary: "#10B981" },
      { primary: "#0C0A09", secondary: "#D4AF37" },
      { primary: "#1E3A5F", secondary: "#6366F1" },
      { primary: "#374151", secondary: "#F59E0B" },
      { primary: "#1F2937", secondary: "#EC4899" },
      { primary: "#030712", secondary: "#C9A227" },
    ],
  },
];

// ─── Build the 90 new TemplateMeta entries ────────────────────────────────────

const NEW_TEMPLATES: TemplateMeta[] = [];

for (const def of VARIANT_DEFS) {
  def.names.forEach((name, i) => {
    NEW_TEMPLATES.push({
      id: `template_${def.industry}_${i + 2}`,
      name,
      style: COMBO_STYLE[i],
      industries: def.industries,
      recommendedFor: [def.industry],
      colors: def.colors[i],
      description: def.descs[i],
    });
  });
}

// ─── Exported array: legacy first, then variants ──────────────────────────────

export const TEMPLATES: TemplateMeta[] = [...LEGACY_TEMPLATES, ...NEW_TEMPLATES];

// ─── Helper functions ─────────────────────────────────────────────────────────

export function getRecommendedTemplate(category?: BusinessCategory): string {
  const match = LEGACY_TEMPLATES.find((t) =>
    category ? t.recommendedFor.includes(category) : false
  );
  return match?.id ?? "template_soft_medical";
}

export function getTemplateById(id: string): TemplateMeta | undefined {
  return TEMPLATES.find((t) => t.id === id);
}

export function getTemplatesByIndustry(industry: BusinessCategory): TemplateMeta[] {
  return TEMPLATES.filter((t) => t.recommendedFor.includes(industry));
}

export function countTemplatesByIndustry(industry?: BusinessCategory | "all"): number {
  if (!industry || industry === "all") return TEMPLATES.length;
  return getTemplatesByIndustry(industry).length;
}
