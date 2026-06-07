/**
 * industryThemes.ts
 * Programmatically generates 90 TemplateTheme configs:
 *   9 variants × 10 industries = template_{industry}_2 … template_{industry}_10
 *
 * The 10 original "legacy" templates keep their hand-crafted configs in
 * templateThemes.ts; this file only covers the new variants.
 */

import type { TemplateTheme } from "./templateThemes";

// ─── Internal types ──────────────────────────────────────────────────────────

interface Combo {
  dark: boolean;
  heroLayout: TemplateTheme["heroLayout"];
  heroAccent: TemplateTheme["heroAccent"];
  heroOverlayOpacity: number;
  servicesLayout: TemplateTheme["servicesLayout"];
  aboutLayout: TemplateTheme["aboutLayout"];
  animVariant: TemplateTheme["animVariant"];
  animSpeed: TemplateTheme["animSpeed"];
  statStyle: TemplateTheme["statStyle"];
  cr: string; // card border-radius class
  br: string; // button border-radius class
  renderer: TemplateTheme["renderer"]; // explicit renderer
}

interface FontPair {
  url: string;
  body: string;
  heading: string;
}

interface PaletteCfg {
  p: string;   // primary hex
  s: string;   // secondary hex
  c: string;   // tailwind colour name (sky, blue, rose …)
  h: string;   // headingClass value
  fi: number;  // font-pair index
  bs: "solid" | "gradient" | "secondary"; // button fill style
  sd?: string; // optional shadow suffix e.g. "shadow-blue-200"
}

// ─── 9 Structural Combos (variant 2 → combo[0], variant 10 → combo[8]) ──────

const COMBOS: Combo[] = [
  // 0 — Light / Centered / Grid / Split / SlideUp
  {
    dark: false,
    heroLayout: "centered", heroAccent: "badge-grid", heroOverlayOpacity: 0.40,
    servicesLayout: "grid", aboutLayout: "split",
    animVariant: "slideUp", animSpeed: "normal", statStyle: "card",
    cr: "rounded-2xl", br: "rounded-full",
    renderer: "split",
  },
  // 1 — Light / Magazine / Numbered / Story / Fade
  {
    dark: false,
    heroLayout: "magazine", heroAccent: "none", heroOverlayOpacity: 0.48,
    servicesLayout: "numbered", aboutLayout: "story",
    animVariant: "fade", animSpeed: "slow", statStyle: "plain",
    cr: "rounded-none", br: "rounded-none",
    renderer: "magazine",
  },
  // 2 — Light / Split-Left / Feature / Centered / SlideLeft
  {
    dark: false,
    heroLayout: "split-left", heroAccent: "circle", heroOverlayOpacity: 0.35,
    servicesLayout: "feature", aboutLayout: "centered",
    animVariant: "slideLeft", animSpeed: "normal", statStyle: "pill",
    cr: "rounded-xl", br: "rounded-lg",
    renderer: "vibrant",
  },
  // 3 — Light / Fullscreen / Large-Cards / Split / Scale
  {
    dark: false,
    heroLayout: "fullscreen", heroAccent: "sparkles", heroOverlayOpacity: 0.50,
    servicesLayout: "large-cards", aboutLayout: "split",
    animVariant: "scale", animSpeed: "normal", statStyle: "card",
    cr: "rounded-2xl", br: "rounded-full",
    renderer: "diagonal",
  },
  // 4 — DARK / Diagonal / Feature / Centered / Stagger
  {
    dark: true,
    heroLayout: "diagonal", heroAccent: "diagonal-shape", heroOverlayOpacity: 0.68,
    servicesLayout: "feature", aboutLayout: "centered",
    animVariant: "stagger", animSpeed: "normal", statStyle: "card",
    cr: "rounded-xl", br: "rounded-lg",
    renderer: "dark",
  },
  // 5 — Light / Minimal / Numbered / Story / Fade (slow)
  {
    dark: false,
    heroLayout: "minimal", heroAccent: "none", heroOverlayOpacity: 0.18,
    servicesLayout: "numbered", aboutLayout: "story",
    animVariant: "fade", animSpeed: "slow", statStyle: "plain",
    cr: "rounded-none", br: "rounded-none",
    renderer: "minimal",
  },
  // 6 — Light / Centered / Menu / Split / Scale
  {
    dark: false,
    heroLayout: "centered", heroAccent: "circle", heroOverlayOpacity: 0.42,
    servicesLayout: "menu", aboutLayout: "split",
    animVariant: "scale", animSpeed: "normal", statStyle: "pill",
    cr: "rounded-3xl", br: "rounded-full",
    renderer: "centered",
  },
  // 7 — Light / Split-Left / Grid / Centered / SlideUp fast
  {
    dark: false,
    heroLayout: "split-left", heroAccent: "badge-grid", heroOverlayOpacity: 0.38,
    servicesLayout: "grid", aboutLayout: "centered",
    animVariant: "slideUp", animSpeed: "fast", statStyle: "card",
    cr: "rounded-2xl", br: "rounded-xl",
    renderer: "neon",
  },
  // 8 — DARK / Fullscreen / Large-Cards / Story / Explosive
  {
    dark: true,
    heroLayout: "fullscreen", heroAccent: "diagonal-shape", heroOverlayOpacity: 0.72,
    servicesLayout: "large-cards", aboutLayout: "story",
    animVariant: "explosive", animSpeed: "fast", statStyle: "pill",
    cr: "rounded-xl", br: "rounded-lg",
    renderer: "bold",
  },
];

// ─── 9 Font Pairs (index matches combo index) ─────────────────────────────────

const FONTS: FontPair[] = [
  // 0 — Nunito (friendly, rounded)
  {
    url: "https://fonts.googleapis.com/css2?family=Nunito:wght@300;400;600;700;800;900&display=swap",
    body: "'Nunito', system-ui, sans-serif",
    heading: "'Nunito', system-ui, sans-serif",
  },
  // 1 — Poppins (modern geometric)
  {
    url: "https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap",
    body: "'Poppins', system-ui, sans-serif",
    heading: "'Poppins', system-ui, sans-serif",
  },
  // 2 — Inter + Playfair Display (editorial)
  {
    url: "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400;1,700&family=Inter:wght@300;400;500;600&display=swap",
    body: "'Inter', Georgia, serif",
    heading: "'Playfair Display', Georgia, serif",
  },
  // 3 — Raleway + Cormorant Garamond (elegant/luxury)
  {
    url: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;0,700;1,400;1,600&family=Raleway:wght@300;400;500;600;700&display=swap",
    body: "'Raleway', system-ui, sans-serif",
    heading: "'Cormorant Garamond', Georgia, serif",
  },
  // 4 — Space Grotesk (tech / mono feel)
  {
    url: "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&display=swap",
    body: "'Space Grotesk', system-ui, sans-serif",
    heading: "'Space Grotesk', system-ui, sans-serif",
  },
  // 5 — DM Sans (clean / neutral)
  {
    url: "https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700&display=swap",
    body: "'DM Sans', system-ui, sans-serif",
    heading: "'DM Sans', system-ui, sans-serif",
  },
  // 6 — Outfit (contemporary / versatile)
  {
    url: "https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap",
    body: "'Outfit', system-ui, sans-serif",
    heading: "'Outfit', system-ui, sans-serif",
  },
  // 7 — Bebas Neue + Barlow (bold / impact)
  {
    url: "https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Barlow:wght@300;400;600;700&display=swap",
    body: "'Barlow', sans-serif",
    heading: "'Bebas Neue', impact, sans-serif",
  },
  // 8 — Lato + Playfair Display (warm editorial)
  {
    url: "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400;1,600&family=Lato:wght@300;400;700&display=swap",
    body: "'Lato', Georgia, serif",
    heading: "'Playfair Display', Georgia, serif",
  },
];

// ─── Theme factory ────────────────────────────────────────────────────────────

function buildTheme(id: string, combo: Combo, cfg: PaletteCfg): TemplateTheme {
  const font = FONTS[cfg.fi % FONTS.length];
  const { cr, br, dark } = combo;
  const { c, h, bs, sd } = cfg;

  // Card
  const cardClass = dark
    ? `${cr} border border-${c}-500/20 bg-slate-800/50 backdrop-blur shadow-lg shadow-${c}-900/20`
    : `${cr} border border-${c}-100 shadow-md bg-white`;

  // Primary button
  let btnClass: string;
  if (dark) {
    btnClass = `${br} bg-[var(--color-secondary)] text-gray-900 font-bold px-8 py-3`;
  } else if (bs === "gradient") {
    btnClass = `${br} bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-secondary)] text-white font-semibold px-8 py-3 shadow-lg${sd ? " " + sd : ""}`;
  } else if (bs === "secondary") {
    btnClass = `${br} bg-[var(--color-secondary)] text-stone-900 font-bold tracking-wide uppercase text-sm px-8 py-3.5`;
  } else {
    // solid
    btnClass = `${br} bg-[var(--color-primary)] text-white font-semibold px-8 py-3${sd ? " shadow-lg " + sd : ""}`;
  }

  // Outline button
  const btnOutlineClass = dark
    ? `${br} border border-${c}-400/40 text-${c}-300 font-semibold px-8 py-3`
    : `${br} border-2 border-[var(--color-primary)] text-[var(--color-primary)] font-semibold px-8 py-3`;

  // Service icon background
  const serviceIconBg = dark
    ? `bg-${c}-500/10 border border-${c}-500/30 text-${c}-400`
    : `bg-${c}-50 border border-${c}-100 text-${c}-600`;

  // Section alternation background
  const sectionAlt = dark ? "bg-slate-900/80" : `bg-${c}-50/50`;

  return {
    templateId: id,
    dark,
    rootClass: "",
    renderer: combo.renderer,
    heroLayout: combo.heroLayout,
    heroOverlayOpacity: combo.heroOverlayOpacity,
    heroAccent: combo.heroAccent,
    animVariant: combo.animVariant,
    animSpeed: combo.animSpeed,
    sectionAlt,
    cardClass,
    btnClass,
    btnOutlineClass,
    headingClass: h,
    serviceIconBg,
    servicesLayout: combo.servicesLayout,
    statStyle: combo.statStyle,
    aboutLayout: combo.aboutLayout,
    fontUrl: font.url,
    fontFamily: font.body,
    headingFont: font.heading,
  };
}

// ─── Per-Industry Palette Configs (9 per industry = variants 2–10) ────────────

const PALETTES: Record<string, PaletteCfg[]> = {

  // ── Clinic (blues, greens, teals) ──────────────────────────────────────────
  clinic: [
    { p: "#0EA5E9", s: "#10B981", c: "sky",     h: "font-bold",                     fi: 0, bs: "solid",    sd: "shadow-sky-200"     },
    { p: "#0F766E", s: "#D97706", c: "teal",    h: "font-bold tracking-tight",       fi: 2, bs: "solid"                               },
    { p: "#2563EB", s: "#7C3AED", c: "blue",    h: "font-bold tracking-tight",       fi: 4, bs: "gradient", sd: "shadow-blue-500/25"  },
    { p: "#059669", s: "#0EA5E9", c: "emerald", h: "font-bold",                     fi: 1, bs: "solid",    sd: "shadow-emerald-200"  },
    { p: "#1E3A5F", s: "#06B6D4", c: "cyan",    h: "font-bold tracking-tight",       fi: 5, bs: "solid"                               },
    { p: "#6366F1", s: "#EC4899", c: "indigo",  h: "font-semibold",                 fi: 6, bs: "gradient"                            },
    { p: "#0284C7", s: "#F59E0B", c: "blue",    h: "font-bold",                     fi: 1, bs: "solid",    sd: "shadow-blue-200"     },
    { p: "#14B8A6", s: "#F97316", c: "teal",    h: "font-extrabold",                fi: 0, bs: "solid",    sd: "shadow-teal-200"     },
    { p: "#1D4ED8", s: "#10B981", c: "blue",    h: "font-bold tracking-tight",       fi: 5, bs: "solid"                               },
  ],

  // ── Restaurant (warm, earthy, appetising) ───────────────────────────────────
  restaurant: [
    { p: "#D97706", s: "#DC2626", c: "amber",  h: "font-bold italic",               fi: 8, bs: "solid",    sd: "shadow-amber-200"   },
    { p: "#92400E", s: "#F59E0B", c: "stone",  h: "font-bold tracking-tight",       fi: 2, bs: "solid"                               },
    { p: "#EF4444", s: "#F97316", c: "red",    h: "font-extrabold",                 fi: 1, bs: "gradient", sd: "shadow-red-200"      },
    { p: "#78350F", s: "#FBBF24", c: "amber",  h: "font-bold italic",               fi: 8, bs: "solid"                               },
    { p: "#451A03", s: "#D97706", c: "amber",  h: "font-bold italic",               fi: 3, bs: "secondary"                           },
    { p: "#B45309", s: "#065F46", c: "amber",  h: "font-bold tracking-tight",       fi: 2, bs: "solid"                               },
    { p: "#7C2D12", s: "#FCD34D", c: "orange", h: "font-bold italic",               fi: 8, bs: "solid",    sd: "shadow-orange-200"  },
    { p: "#D97706", s: "#059669", c: "amber",  h: "font-bold",                     fi: 1, bs: "solid"                               },
    { p: "#1C1917", s: "#F59E0B", c: "stone",  h: "font-bold italic",               fi: 8, bs: "secondary"                           },
  ],

  // ── Salon (pink, rose, purple, glamour) ────────────────────────────────────
  salon: [
    { p: "#DB2777", s: "#EC4899", c: "pink",    h: "font-bold tracking-tight",       fi: 3, bs: "solid",    sd: "shadow-pink-200"    },
    { p: "#BE185D", s: "#F9A8D4", c: "rose",    h: "font-bold",                     fi: 6, bs: "solid",    sd: "shadow-rose-200"    },
    { p: "#9333EA", s: "#EC4899", c: "purple",  h: "font-bold tracking-tight",       fi: 3, bs: "gradient", sd: "shadow-purple-200"  },
    { p: "#F43F5E", s: "#FBBF24", c: "rose",    h: "font-extrabold",                 fi: 0, bs: "solid",    sd: "shadow-rose-200"    },
    { p: "#4C1D95", s: "#EC4899", c: "purple",  h: "font-bold tracking-tight",       fi: 4, bs: "solid"                               },
    { p: "#BE185D", s: "#7C3AED", c: "rose",    h: "font-bold",                     fi: 3, bs: "gradient"                            },
    { p: "#DB2777", s: "#F59E0B", c: "pink",    h: "font-bold",                     fi: 6, bs: "solid",    sd: "shadow-pink-200"    },
    { p: "#E11D48", s: "#FB7185", c: "rose",    h: "font-bold tracking-tight",       fi: 1, bs: "solid",    sd: "shadow-rose-200"    },
    { p: "#701A75", s: "#EC4899", c: "fuchsia", h: "font-bold tracking-tight",       fi: 3, bs: "solid"                               },
  ],

  // ── Gym (high energy, bold, athletic) ──────────────────────────────────────
  gym: [
    { p: "#EF4444", s: "#F97316", c: "red",    h: "font-black uppercase tracking-tight", fi: 7, bs: "gradient"                       },
    { p: "#F97316", s: "#111827", c: "orange", h: "font-black uppercase tracking-tight", fi: 7, bs: "secondary"                      },
    { p: "#DC2626", s: "#FBBF24", c: "red",    h: "font-black uppercase",               fi: 7, bs: "gradient"                       },
    { p: "#111827", s: "#EF4444", c: "gray",   h: "font-black uppercase",               fi: 7, bs: "secondary"                      },
    { p: "#18181B", s: "#EF4444", c: "zinc",   h: "font-black uppercase tracking-tight", fi: 7, bs: "solid"                          },
    { p: "#7C3AED", s: "#F97316", c: "purple", h: "font-black uppercase",               fi: 7, bs: "gradient"                       },
    { p: "#F59E0B", s: "#111827", c: "amber",  h: "font-black uppercase",               fi: 7, bs: "secondary"                      },
    { p: "#DC2626", s: "#3B82F6", c: "red",    h: "font-black uppercase",               fi: 7, bs: "gradient"                       },
    { p: "#09090B", s: "#F97316", c: "zinc",   h: "font-black uppercase tracking-tight", fi: 7, bs: "solid"                          },
  ],

  // ── Tech (purple, cyan, indigo, futuristic) ─────────────────────────────────
  tech: [
    { p: "#6366F1", s: "#06B6D4", c: "indigo",  h: "font-bold tracking-tight",       fi: 4, bs: "gradient", sd: "shadow-indigo-200"  },
    { p: "#7C3AED", s: "#10B981", c: "purple",  h: "font-bold tracking-tight",       fi: 4, bs: "gradient"                           },
    { p: "#2563EB", s: "#7C3AED", c: "blue",    h: "font-bold tracking-tight",       fi: 5, bs: "gradient", sd: "shadow-blue-500/25" },
    { p: "#0EA5E9", s: "#6366F1", c: "sky",     h: "font-bold",                     fi: 4, bs: "gradient"                           },
    { p: "#312E81", s: "#06B6D4", c: "indigo",  h: "font-bold tracking-tight",       fi: 4, bs: "solid"                              },
    { p: "#8B5CF6", s: "#F59E0B", c: "violet",  h: "font-bold",                     fi: 6, bs: "gradient"                           },
    { p: "#6366F1", s: "#EC4899", c: "indigo",  h: "font-bold tracking-tight",       fi: 4, bs: "gradient"                           },
    { p: "#0F172A", s: "#6366F1", c: "slate",   h: "font-bold",                     fi: 4, bs: "solid"                              },
    { p: "#1E1B4B", s: "#8B5CF6", c: "indigo",  h: "font-bold tracking-tight",       fi: 4, bs: "solid"                              },
  ],

  // ── Real Estate (gold, stone, luxury) ──────────────────────────────────────
  real_estate: [
    { p: "#D4AF37", s: "#374151", c: "stone",  h: "font-bold tracking-tight",        fi: 3, bs: "secondary"                          },
    { p: "#B45309", s: "#1F2937", c: "amber",  h: "font-bold tracking-tight",        fi: 2, bs: "solid"                              },
    { p: "#78716C", s: "#D4AF37", c: "stone",  h: "font-bold",                      fi: 3, bs: "gradient"                           },
    { p: "#1C1917", s: "#D4AF37", c: "stone",  h: "font-bold tracking-tight",        fi: 3, bs: "secondary"                          },
    { p: "#0C0A09", s: "#D4AF37", c: "stone",  h: "font-bold tracking-tight",        fi: 3, bs: "secondary"                          },
    { p: "#374151", s: "#10B981", c: "gray",   h: "font-bold",                      fi: 2, bs: "solid"                              },
    { p: "#1E293B", s: "#F59E0B", c: "slate",  h: "font-bold tracking-tight",        fi: 5, bs: "secondary"                          },
    { p: "#44403C", s: "#EAB308", c: "stone",  h: "font-bold",                      fi: 3, bs: "solid",    sd: "shadow-stone-200"   },
    { p: "#18181B", s: "#D4AF37", c: "zinc",   h: "font-bold tracking-tight",        fi: 3, bs: "secondary"                          },
  ],

  // ── Retail (vibrant, playful, colourful) ───────────────────────────────────
  retail: [
    { p: "#F97316", s: "#14B8A6", c: "orange",  h: "font-extrabold",                fi: 0, bs: "solid",    sd: "shadow-orange-200"  },
    { p: "#EF4444", s: "#FBBF24", c: "red",     h: "font-extrabold",                fi: 1, bs: "gradient"                            },
    { p: "#EC4899", s: "#8B5CF6", c: "pink",    h: "font-bold tracking-tight",       fi: 6, bs: "gradient", sd: "shadow-pink-200"    },
    { p: "#06B6D4", s: "#F97316", c: "cyan",    h: "font-extrabold",                fi: 0, bs: "gradient"                            },
    { p: "#7C2D12", s: "#F97316", c: "orange",  h: "font-bold",                     fi: 1, bs: "solid"                               },
    { p: "#10B981", s: "#F59E0B", c: "emerald", h: "font-extrabold",                fi: 0, bs: "gradient", sd: "shadow-emerald-200"  },
    { p: "#8B5CF6", s: "#F97316", c: "violet",  h: "font-bold",                     fi: 6, bs: "gradient"                            },
    { p: "#F59E0B", s: "#EF4444", c: "amber",   h: "font-extrabold",                fi: 0, bs: "solid",    sd: "shadow-amber-200"   },
    { p: "#1C1917", s: "#F97316", c: "orange",  h: "font-extrabold",                fi: 1, bs: "solid"                               },
  ],

  // ── Creative (minimal, bold, artistic) ─────────────────────────────────────
  creative: [
    { p: "#111827", s: "#6366F1", c: "gray",   h: "font-bold tracking-tight",        fi: 4, bs: "solid"                              },
    { p: "#1F2937", s: "#F59E0B", c: "gray",   h: "font-bold",                      fi: 2, bs: "solid"                              },
    { p: "#0F172A", s: "#EC4899", c: "slate",  h: "font-bold tracking-tight",        fi: 4, bs: "gradient"                           },
    { p: "#18181B", s: "#10B981", c: "zinc",   h: "font-bold",                      fi: 5, bs: "gradient"                           },
    { p: "#030712", s: "#8B5CF6", c: "gray",   h: "font-bold tracking-tight",        fi: 4, bs: "solid"                              },
    { p: "#374151", s: "#F97316", c: "gray",   h: "font-bold",                      fi: 5, bs: "solid"                              },
    { p: "#111827", s: "#06B6D4", c: "gray",   h: "font-bold tracking-tight",        fi: 4, bs: "gradient"                           },
    { p: "#1E293B", s: "#F43F5E", c: "slate",  h: "font-bold",                      fi: 2, bs: "gradient"                           },
    { p: "#09090B", s: "#6366F1", c: "zinc",   h: "font-bold tracking-tight",        fi: 4, bs: "solid"                              },
  ],

  // ── Education (friendly, motivational) ─────────────────────────────────────
  education: [
    { p: "#2563EB", s: "#F97316", c: "blue",    h: "font-extrabold",                fi: 1, bs: "solid",    sd: "shadow-blue-200"    },
    { p: "#1D4ED8", s: "#10B981", c: "blue",    h: "font-bold",                     fi: 2, bs: "gradient"                            },
    { p: "#7C3AED", s: "#F59E0B", c: "purple",  h: "font-extrabold",                fi: 6, bs: "gradient"                            },
    { p: "#0EA5E9", s: "#F97316", c: "sky",     h: "font-extrabold",                fi: 0, bs: "solid",    sd: "shadow-sky-200"     },
    { p: "#1E3A8A", s: "#F97316", c: "blue",    h: "font-bold",                     fi: 1, bs: "solid"                               },
    { p: "#059669", s: "#3B82F6", c: "emerald", h: "font-extrabold",                fi: 1, bs: "gradient", sd: "shadow-emerald-200"  },
    { p: "#2563EB", s: "#EC4899", c: "blue",    h: "font-bold",                     fi: 6, bs: "gradient"                            },
    { p: "#0F766E", s: "#F97316", c: "teal",    h: "font-extrabold",                fi: 1, bs: "solid",    sd: "shadow-teal-200"    },
    { p: "#1E1B4B", s: "#F59E0B", c: "indigo",  h: "font-bold",                     fi: 1, bs: "solid"                               },
  ],

  // ── Professional (navy, gold, trust) ───────────────────────────────────────
  professional: [
    { p: "#1E3A5F", s: "#D97706", c: "blue",   h: "font-bold tracking-tight",        fi: 2, bs: "solid"                              },
    { p: "#1F2937", s: "#D4AF37", c: "gray",   h: "font-bold tracking-tight",        fi: 3, bs: "secondary"                          },
    { p: "#0F172A", s: "#B45309", c: "slate",  h: "font-bold tracking-tight",        fi: 2, bs: "secondary"                          },
    { p: "#1E293B", s: "#10B981", c: "slate",  h: "font-bold",                      fi: 5, bs: "solid"                              },
    { p: "#0C0A09", s: "#D4AF37", c: "stone",  h: "font-bold tracking-tight",        fi: 2, bs: "secondary"                          },
    { p: "#1E3A5F", s: "#6366F1", c: "blue",   h: "font-bold",                      fi: 5, bs: "gradient"                           },
    { p: "#374151", s: "#F59E0B", c: "gray",   h: "font-bold tracking-tight",        fi: 2, bs: "solid"                              },
    { p: "#1F2937", s: "#EC4899", c: "gray",   h: "font-bold",                      fi: 5, bs: "gradient"                           },
    { p: "#030712", s: "#C9A227", c: "gray",   h: "font-bold tracking-tight",        fi: 3, bs: "secondary"                          },
  ],
};

// ─── Generate all 90 themes ────────────────────────────────────────────────────

export const INDUSTRY_THEMES: Record<string, TemplateTheme> = {};

for (const [industry, palettes] of Object.entries(PALETTES)) {
  palettes.forEach((cfg, i) => {
    const id = `template_${industry}_${i + 2}`;
    const combo = COMBOS[i];
    INDUSTRY_THEMES[id] = buildTheme(id, combo, cfg);
  });
}
