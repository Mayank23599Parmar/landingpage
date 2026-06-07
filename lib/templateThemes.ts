import { INDUSTRY_THEMES } from "./industryThemes";

export interface TemplateTheme {
  templateId: string;
  dark: boolean;
  rootClass: string;
  /** Explicit renderer — determines which standalone template component renders this page */
  renderer?: "bold" | "dark" | "magazine" | "split" | "vibrant" | "minimal" | "diagonal" | "centered" | "neon";
  // Hero
  heroLayout: "centered" | "split-left" | "minimal" | "fullscreen" | "diagonal" | "magazine";
  heroOverlayOpacity: number;
  heroAccent: "circle" | "diagonal-shape" | "sparkles" | "badge-grid" | "none";
  // Animations
  animVariant: "fade" | "slideUp" | "slideLeft" | "scale" | "stagger" | "explosive";
  animSpeed: "slow" | "normal" | "fast";
  // Section alternation
  sectionAlt: string;
  // Card & button styles
  cardClass: string;
  btnClass: string;
  btnOutlineClass: string;
  // Typography
  headingClass: string;
  // Services
  serviceIconBg: string;
  servicesLayout: "grid" | "numbered" | "menu" | "large-cards" | "feature";
  // About
  statStyle: "card" | "plain" | "pill";
  aboutLayout: "split" | "centered" | "story";
  // Fonts (Google Fonts URL + CSS stacks)
  fontUrl: string;
  fontFamily: string;
  headingFont: string;
}

export const TEMPLATE_THEMES: Record<string, TemplateTheme> = {

  // ─── 1. Classic Professional (Law / CA / Finance) ────────────────────────
  template_classic_professional: {
    templateId: "template_classic_professional",
    dark: false,
    rootClass: "",
    heroLayout: "magazine",
    heroOverlayOpacity: 0.52,
    heroAccent: "none",
    animVariant: "fade",
    animSpeed: "slow",
    sectionAlt: "bg-amber-50/40",
    cardClass: "rounded-none border border-gray-200 shadow-sm bg-white",
    btnClass:
      "rounded-none bg-[var(--color-primary)] text-white tracking-widest uppercase text-sm px-8 py-3 font-semibold",
    btnOutlineClass:
      "rounded-none border border-[var(--color-primary)] text-[var(--color-primary)] tracking-widest uppercase text-sm px-8 py-3",
    headingClass: "font-bold tracking-tight",
    serviceIconBg: "bg-amber-50 border border-amber-200 text-amber-700",
    servicesLayout: "numbered",
    statStyle: "plain",
    aboutLayout: "split",
    fontUrl:
      "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;0,900;1,400;1,700&family=Inter:wght@300;400;500;600&display=swap",
    fontFamily: "'Inter', Georgia, serif",
    headingFont: "'Playfair Display', Georgia, serif",
  },

  // ─── 2. Bold Modern (Gym / Sports / Events) ──────────────────────────────
  template_bold_modern: {
    templateId: "template_bold_modern",
    dark: true,
    rootClass: "",
    heroLayout: "fullscreen",
    heroOverlayOpacity: 0.65,
    heroAccent: "diagonal-shape",
    animVariant: "explosive",
    animSpeed: "fast",
    sectionAlt: "bg-zinc-900",
    cardClass: "rounded-none border border-yellow-400/30 bg-zinc-800/80",
    btnClass:
      "rounded-none bg-[var(--color-secondary)] text-black font-black uppercase tracking-widest text-sm px-8 py-4",
    btnOutlineClass:
      "rounded-none border-2 border-[var(--color-secondary)] text-[var(--color-secondary)] font-black uppercase tracking-widest text-sm px-8 py-4",
    headingClass: "font-black uppercase tracking-tight",
    serviceIconBg: "bg-yellow-400/10 border border-yellow-400/30 text-yellow-400",
    servicesLayout: "large-cards",
    statStyle: "plain",
    aboutLayout: "centered",
    fontUrl:
      "https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Barlow+Condensed:wght@300;400;600;700&display=swap",
    fontFamily: "'Barlow Condensed', sans-serif",
    headingFont: "'Bebas Neue', impact, sans-serif",
  },

  // ─── 3. Soft Medical (Clinic / Hospital / Dental) ────────────────────────
  template_soft_medical: {
    templateId: "template_soft_medical",
    dark: false,
    rootClass: "",
    heroLayout: "centered",
    heroOverlayOpacity: 0.4,
    heroAccent: "badge-grid",
    animVariant: "slideUp",
    animSpeed: "slow",
    sectionAlt: "bg-blue-50/50",
    cardClass: "rounded-2xl border border-blue-100 shadow-md shadow-blue-50/60 bg-white",
    btnClass:
      "rounded-full bg-[var(--color-primary)] text-white font-semibold px-8 py-3 shadow-lg shadow-blue-200",
    btnOutlineClass:
      "rounded-full border-2 border-[var(--color-primary)] text-[var(--color-primary)] font-semibold px-8 py-3",
    headingClass: "font-bold",
    serviceIconBg: "bg-blue-50 border border-blue-100 text-blue-600",
    servicesLayout: "grid",
    statStyle: "card",
    aboutLayout: "split",
    fontUrl:
      "https://fonts.googleapis.com/css2?family=Nunito:wght@300;400;600;700;800;900&display=swap",
    fontFamily: "'Nunito', system-ui, sans-serif",
    headingFont: "'Nunito', system-ui, sans-serif",
  },

  // ─── 4. Warm Restaurant (Restaurant / Cafe / Catering) ───────────────────
  template_warm_restaurant: {
    templateId: "template_warm_restaurant",
    dark: false,
    rootClass: "",
    heroLayout: "fullscreen",
    heroOverlayOpacity: 0.55,
    heroAccent: "sparkles",
    animVariant: "fade",
    animSpeed: "slow",
    sectionAlt: "bg-stone-900/90",
    cardClass: "rounded-xl border border-amber-800/30 bg-stone-900/60 shadow-lg",
    btnClass:
      "rounded-full bg-[var(--color-secondary)] text-stone-900 font-bold px-8 py-3",
    btnOutlineClass:
      "rounded-full border-2 border-[var(--color-secondary)] text-[var(--color-secondary)] font-bold px-8 py-3",
    headingClass: "font-bold italic",
    serviceIconBg: "bg-amber-800/30 border border-amber-700/40 text-amber-400",
    servicesLayout: "menu",
    statStyle: "pill",
    aboutLayout: "story",
    fontUrl:
      "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400;1,600&family=Lato:wght@300;400;700&display=swap",
    fontFamily: "'Lato', Georgia, serif",
    headingFont: "'Playfair Display', Georgia, serif",
  },

  // ─── 5. Glamour Beauty (Salon / Spa / Bridal) ────────────────────────────
  template_glamour_beauty: {
    templateId: "template_glamour_beauty",
    dark: false,
    rootClass: "",
    heroLayout: "split-left",
    heroOverlayOpacity: 0.3,
    heroAccent: "circle",
    animVariant: "scale",
    animSpeed: "slow",
    sectionAlt: "bg-rose-50/60",
    cardClass: "rounded-3xl border border-rose-100 shadow-xl shadow-rose-50 bg-white",
    btnClass:
      "rounded-full bg-[var(--color-primary)] text-white font-semibold px-10 py-3.5 tracking-wide shadow-lg shadow-rose-200",
    btnOutlineClass:
      "rounded-full border-2 border-[var(--color-primary)] text-[var(--color-primary)] font-semibold px-10 py-3.5",
    headingClass: "font-bold tracking-tight",
    serviceIconBg: "bg-rose-50 border border-rose-200 text-rose-500",
    servicesLayout: "large-cards",
    statStyle: "pill",
    aboutLayout: "story",
    fontUrl:
      "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,600;1,700&family=Lato:wght@300;400;700&display=swap",
    fontFamily: "'Lato', system-ui, sans-serif",
    headingFont: "'Cormorant Garamond', Georgia, serif",
  },

  // ─── 6. Tech Startup (IT / Agency / SaaS) ────────────────────────────────
  template_tech_startup: {
    templateId: "template_tech_startup",
    dark: true,
    rootClass: "",
    heroLayout: "diagonal",
    heroOverlayOpacity: 0.7,
    heroAccent: "diagonal-shape",
    animVariant: "stagger",
    animSpeed: "normal",
    sectionAlt: "bg-slate-900/80",
    cardClass:
      "rounded-xl border border-purple-500/20 bg-slate-800/60 backdrop-blur shadow-lg shadow-purple-900/20",
    btnClass:
      "rounded-lg bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-secondary)] text-white font-semibold px-8 py-3 shadow-lg shadow-purple-500/25",
    btnOutlineClass:
      "rounded-lg border border-purple-400/40 text-purple-300 font-semibold px-8 py-3",
    headingClass: "font-bold tracking-tight",
    serviceIconBg: "bg-purple-500/10 border border-purple-500/30 text-purple-400",
    servicesLayout: "feature",
    statStyle: "card",
    aboutLayout: "centered",
    fontUrl:
      "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&display=swap",
    fontFamily: "'Space Grotesk', system-ui, sans-serif",
    headingFont: "'Space Grotesk', system-ui, sans-serif",
  },

  // ─── 7. Real Estate (Builders / Agents / Interior) ───────────────────────
  template_real_estate: {
    templateId: "template_real_estate",
    dark: false,
    rootClass: "",
    heroLayout: "magazine",
    heroOverlayOpacity: 0.5,
    heroAccent: "none",
    animVariant: "fade",
    animSpeed: "slow",
    sectionAlt: "bg-stone-50",
    cardClass: "rounded-xl border border-stone-200 shadow-lg bg-white overflow-hidden",
    btnClass:
      "rounded-sm bg-[var(--color-secondary)] text-stone-900 font-bold tracking-wide uppercase text-sm px-8 py-3.5",
    btnOutlineClass:
      "rounded-sm border-2 border-[var(--color-secondary)] text-stone-700 font-bold tracking-wide uppercase text-sm px-8 py-3.5",
    headingClass: "font-bold tracking-tight",
    serviceIconBg: "bg-stone-100 border border-stone-200 text-stone-600",
    servicesLayout: "large-cards",
    statStyle: "plain",
    aboutLayout: "split",
    fontUrl:
      "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400;1,600&family=Raleway:wght@300;400;500;600;700&display=swap",
    fontFamily: "'Raleway', system-ui, sans-serif",
    headingFont: "'Cormorant Garamond', Georgia, serif",
  },

  // ─── 8. Vibrant Retail (Clothing / Gifts / Electronics) ──────────────────
  template_vibrant_retail: {
    templateId: "template_vibrant_retail",
    dark: false,
    rootClass: "",
    heroLayout: "centered",
    heroOverlayOpacity: 0.3,
    heroAccent: "badge-grid",
    animVariant: "scale",
    animSpeed: "fast",
    sectionAlt: "bg-teal-50/50",
    cardClass:
      "rounded-2xl border border-orange-100 shadow-md hover:shadow-xl transition-shadow bg-white",
    btnClass:
      "rounded-full bg-[var(--color-primary)] text-white font-bold px-8 py-3 text-base shadow-lg shadow-orange-200",
    btnOutlineClass:
      "rounded-full border-2 border-[var(--color-primary)] text-[var(--color-primary)] font-bold px-8 py-3",
    headingClass: "font-extrabold",
    serviceIconBg: "bg-orange-50 border border-orange-200 text-orange-500",
    servicesLayout: "grid",
    statStyle: "pill",
    aboutLayout: "split",
    fontUrl:
      "https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&display=swap",
    fontFamily: "'Nunito', system-ui, sans-serif",
    headingFont: "'Nunito', system-ui, sans-serif",
  },

  // ─── 9. Minimal Creative (Photographers / Freelancers / Artists) ──────────
  template_minimal_creative: {
    templateId: "template_minimal_creative",
    dark: false,
    rootClass: "",
    heroLayout: "minimal",
    heroOverlayOpacity: 0.15,
    heroAccent: "none",
    animVariant: "fade",
    animSpeed: "slow",
    sectionAlt: "bg-gray-50",
    cardClass: "rounded-none border-b border-gray-200 bg-transparent",
    btnClass:
      "rounded-none bg-gray-900 text-white font-medium tracking-widest uppercase text-xs px-10 py-4",
    btnOutlineClass:
      "rounded-none border border-gray-900 text-gray-900 font-medium tracking-widest uppercase text-xs px-10 py-4",
    headingClass: "font-bold tracking-tight",
    serviceIconBg: "bg-gray-100 border border-gray-200 text-gray-700",
    servicesLayout: "numbered",
    statStyle: "plain",
    aboutLayout: "centered",
    fontUrl:
      "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&display=swap",
    fontFamily: "'Space Grotesk', system-ui, sans-serif",
    headingFont: "'Space Grotesk', system-ui, sans-serif",
  },

  // ─── 10. Education Coaching (Coaching / Tutors / Schools) ────────────────
  template_education_coaching: {
    templateId: "template_education_coaching",
    dark: false,
    rootClass: "",
    heroLayout: "split-left",
    heroOverlayOpacity: 0.45,
    heroAccent: "sparkles",
    animVariant: "slideUp",
    animSpeed: "normal",
    sectionAlt: "bg-blue-50",
    cardClass: "rounded-2xl border border-blue-100 shadow-md bg-white",
    btnClass:
      "rounded-xl bg-[var(--color-secondary)] text-white font-bold px-8 py-3 text-base shadow-lg shadow-orange-200",
    btnOutlineClass:
      "rounded-xl border-2 border-[var(--color-secondary)] text-[var(--color-secondary)] font-bold px-8 py-3",
    headingClass: "font-extrabold",
    serviceIconBg: "bg-orange-50 border border-orange-200 text-orange-500",
    servicesLayout: "feature",
    statStyle: "card",
    aboutLayout: "split",
    fontUrl:
      "https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap",
    fontFamily: "'Poppins', system-ui, sans-serif",
    headingFont: "'Poppins', system-ui, sans-serif",
  },
};

// Merge the 90 programmatically-generated industry themes
Object.assign(TEMPLATE_THEMES, INDUSTRY_THEMES);

export function getTheme(templateId: string): TemplateTheme {
  return TEMPLATE_THEMES[templateId] ?? TEMPLATE_THEMES["template_soft_medical"];
}
