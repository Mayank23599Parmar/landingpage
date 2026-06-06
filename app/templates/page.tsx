"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { TEMPLATES, getRecommendedTemplate, countTemplatesByIndustry } from "@/lib/templates";
import { IndustryIcon, StyleIcon } from "@/components/icons";
import type { BusinessCategory } from "@/lib/types";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

// Style filter config
const FILTERS = [
  { id: "all", label: "All Templates" },
  { id: "animated", label: "Animated" },
  { id: "professional", label: "Professional" },
  { id: "bold", label: "Bold" },
  { id: "simple", label: "Simple" },
] as const;

const INDUSTRY_FILTERS = [
  { id: "all", label: "All Industries" },
  { id: "clinic", label: "Healthcare" },
  { id: "restaurant", label: "Food & Dining" },
  { id: "salon", label: "Beauty & Spa" },
  { id: "gym", label: "Fitness" },
  { id: "tech", label: "Tech & Agency" },
  { id: "real_estate", label: "Real Estate" },
  { id: "retail", label: "Retail" },
  { id: "creative", label: "Creative" },
  { id: "education", label: "Education" },
  { id: "professional", label: "Professional" },
] as const;

function styleCount(styleId: string, pool: typeof TEMPLATES): number {
  if (styleId === "all") return pool.length;
  return pool.filter((t) => t.style === styleId).length;
}

// Rich browser-chrome mock preview
function BrowserPreview({
  id,
  primary,
  secondary,
  large = false,
}: {
  id: string;
  primary: string;
  secondary: string;
  name?: string;
  industries?: string[];
  large?: boolean;
}) {
  const dark = ["template_bold_modern", "template_tech_startup"].includes(id);
  const bg = dark ? "#0d0d12" : "#ffffff";
  const textColor = dark ? "#f8fafc" : "#0f172a";
  const subColor = dark ? "rgba(248,250,252,0.35)" : "rgba(15,23,42,0.25)";
  const cardBg = dark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)";
  const h = large ? 340 : 220;

  return (
    <div
      className="w-full overflow-hidden"
      style={{ height: h, fontFamily: "system-ui, sans-serif" }}
    >
      {/* Browser chrome */}
      <div
        style={{
          background: dark ? "#1a1a22" : "#f0f0f0",
          padding: "8px 12px",
          display: "flex",
          alignItems: "center",
          gap: 8,
          borderBottom: `1px solid ${dark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.08)"}`,
        }}
      >
        <div style={{ display: "flex", gap: 5 }}>
          {["#FF5F57", "#FFBD2E", "#28CA41"].map((c) => (
            <div key={c} style={{ width: 8, height: 8, borderRadius: "50%", background: c }} />
          ))}
        </div>
        <div
          style={{
            flex: 1,
            height: 18,
            borderRadius: 4,
            background: dark ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.08)",
            display: "flex",
            alignItems: "center",
            paddingLeft: 8,
          }}
        >
          <div
            style={{
              width: 6,
              height: 6,
              borderRadius: "50%",
              background: "#10B981",
              marginRight: 6,
              flexShrink: 0,
            }}
          />
          <div
            style={{
              width: "50%",
              height: 7,
              borderRadius: 3,
              background: dark ? "rgba(255,255,255,0.15)" : "rgba(0,0,0,0.12)",
            }}
          />
        </div>
      </div>

      {/* Page content mock */}
      <div style={{ background: bg, height: h - 37, overflow: "hidden", position: "relative" }}>
        {/* Gradient hero area */}
        <div
          style={{
            background: `linear-gradient(135deg, ${primary}28, ${secondary}20, ${primary}10)`,
            padding: large ? "20px 20px 16px" : "12px 14px 10px",
            position: "relative",
          }}
        >
          {/* Nav bar mock */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: large ? 20 : 10,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <div
                style={{
                  width: large ? 24 : 18,
                  height: large ? 24 : 18,
                  borderRadius: "50%",
                  background: `linear-gradient(135deg, ${primary}, ${secondary})`,
                }}
              />
              <div
                style={{
                  width: large ? 60 : 40,
                  height: large ? 8 : 6,
                  borderRadius: 3,
                  background: textColor,
                  opacity: 0.75,
                }}
              />
            </div>
            <div
              style={{
                width: large ? 52 : 36,
                height: large ? 20 : 14,
                borderRadius: 20,
                background: primary,
                opacity: 0.9,
              }}
            />
          </div>

          {/* Hero headline lines */}
          <div
            style={{
              width: large ? "72%" : "68%",
              height: large ? 14 : 9,
              borderRadius: 4,
              background: textColor,
              opacity: 0.85,
              marginBottom: large ? 10 : 6,
            }}
          />
          <div
            style={{
              width: large ? "55%" : "50%",
              height: large ? 10 : 7,
              borderRadius: 4,
              background: textColor,
              opacity: 0.85,
              marginBottom: large ? 8 : 5,
            }}
          />
          <div
            style={{
              width: large ? "40%" : "38%",
              height: large ? 8 : 5,
              borderRadius: 3,
              background: subColor,
              marginBottom: large ? 14 : 8,
            }}
          />
          <div
            style={{
              width: large ? 90 : 60,
              height: large ? 24 : 16,
              borderRadius: 20,
              background: primary,
              opacity: 0.95,
            }}
          />
        </div>

        {/* Services row */}
        <div
          style={{
            display: "flex",
            gap: large ? 8 : 5,
            padding: large ? "14px 20px" : "8px 14px",
            background: bg,
          }}
        >
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              style={{
                flex: 1,
                borderRadius: large ? 8 : 5,
                padding: large ? "10px 10px" : "6px 8px",
                background: cardBg,
                border: `1px solid ${primary}25`,
              }}
            >
              <div
                style={{
                  width: large ? 22 : 14,
                  height: large ? 22 : 14,
                  borderRadius: 5,
                  background: `linear-gradient(135deg, ${primary}, ${secondary})`,
                  marginBottom: large ? 8 : 5,
                  opacity: 0.85,
                }}
              />
              <div
                style={{
                  width: "80%",
                  height: large ? 7 : 5,
                  borderRadius: 2,
                  background: subColor,
                  marginBottom: 3,
                }}
              />
              <div
                style={{
                  width: "55%",
                  height: large ? 6 : 4,
                  borderRadius: 2,
                  background: subColor,
                  opacity: 0.6,
                }}
              />
            </div>
          ))}
        </div>

        {/* Footer strip */}
        {large && (
          <div
            style={{
              height: 28,
              background: `linear-gradient(90deg, ${primary}18, ${secondary}18)`,
              borderTop: `1px solid ${primary}20`,
              display: "flex",
              alignItems: "center",
              paddingLeft: 20,
              gap: 12,
            }}
          >
            {[0, 1, 2, 3].map((i) => (
              <div
                key={i}
                style={{
                  width: 32 + i * 10,
                  height: 5,
                  borderRadius: 2,
                  background: subColor,
                  opacity: 0.6,
                }}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// Style badge pill
function StyleBadge({ style, primary }: { style: string; primary: string }) {
  const labels: Record<string, string> = {
    animated: "Animated",
    professional: "Professional",
    bold: "Bold",
    simple: "Simple",
  };
  return (
    <span
      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold"
      style={{ background: `${primary}28`, color: primary, border: `1px solid ${primary}40` }}
    >
      <StyleIcon id={style} className="h-3 w-3" />
      {labels[style] ?? style}
    </span>
  );
}

export default function TemplatesPage() {
  const router = useRouter();
  const [category, setCategory] = useState<BusinessCategory | undefined>();
  const [, setBusinessName] = useState<string>("");
  const [filter, setFilter] = useState<string>("all");
  const [industryFilter, setIndustryFilter] = useState<string>("all");
  const [creating, setCreating] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const [, setLoaded] = useState(false);

  useEffect(() => {
    fetch("/api/onboarding")
      .then((r) => r.json())
      .then((res) => {
        if (res.error === "Unauthorized") { router.replace("/auth/login"); return; }
        if (res.error) { setLoaded(true); return; }
        if (res.onboardingComplete === false) {
          const savedStep = res.onboardingStep ?? 1;
          router.replace(`/onboarding/step-${savedStep}`);
          return;
        }
        const cat = res.onboardingData?.category;
        setCategory(cat);
        // Auto-select the user's industry filter if they have a matching one
        if (cat && INDUSTRY_FILTERS.some((f) => f.id === cat)) {
          setIndustryFilter(cat as string);
        }
        setBusinessName(res.onboardingData?.fullName || res.onboardingData?.businessName || "");
        setLoaded(true);
      })
      .catch(() => setLoaded(true));
  }, [router]);

  // Industry filter takes precedence; style filter stacks on top
  const industryFiltered = industryFilter === "all"
    ? TEMPLATES
    : TEMPLATES.filter((t) => t.recommendedFor.includes(industryFilter as BusinessCategory));
  const filtered = industryFiltered.filter((t) => filter === "all" || t.style === filter);

  // Recommended: from industry filter if set, else from user's onboarding category
  const recommendedId = industryFilter !== "all"
    ? (industryFiltered[0]?.id ?? getRecommendedTemplate(category))
    : getRecommendedTemplate(category);
  const recommended = TEMPLATES.find((t) => t.id === recommendedId);
  const filteredWithoutFeatured = filtered.filter((t) => t.id !== recommendedId);

  const selectTemplate = async (templateId: string) => {
    setCreating(templateId);
    const res = await fetch("/api/pages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ templateId }),
    });
    const page = await res.json();
    setCreating(null);
    if (res.ok) router.push(`/editor/${page._id}`);
  };

  return (
    <div className="app-page font-[system-ui,-apple-system,sans-serif]">
      {/* Ambient orbs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 0 }}>
        <div
          style={{
            position: "absolute",
            top: "-10%",
            left: "20%",
            width: 600,
            height: 600,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(99,102,241,0.10) 0%, transparent 70%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "20%",
            right: "-5%",
            width: 500,
            height: 500,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(168,85,247,0.08) 0%, transparent 70%)",
          }}
        />
      </div>

      {/* Sticky Header */}
      <header className="app-header sticky top-0 z-50">
        <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => router.push("/dashboard")}
              className="flex items-center gap-2 text-sm text-[var(--app-text-muted)] transition-colors hover:text-[var(--app-text)]"
            >
              <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
              Dashboard
            </button>
            <span className="text-[var(--app-border)]">|</span>
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-[var(--app-accent-text)]">
                PageCraft
              </span>
              <span className="ml-2 text-sm font-medium text-[var(--app-text-muted)]">
                Template Studio
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <ThemeToggle size="sm" />
            <span className="text-xs px-3 py-1.5 rounded-full inline-flex items-center gap-1.5" style={{ background: "rgba(16,185,129,0.12)", color: "#10B981", border: "1px solid rgba(16,185,129,0.25)" }}>
              <IndustryIcon id="all" className="h-3.5 w-3.5" />
              {TEMPLATES.length} Templates Available
            </span>
          </div>
        </div>
      </header>

      <div className="relative z-10 mx-auto max-w-7xl px-6 py-12">
        {/* Page heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="text-center mb-14"
        >
          <div
            className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase mb-5 px-4 py-2 rounded-full"
            style={{
              background: "rgba(99,102,241,0.1)",
              border: "1px solid rgba(99,102,241,0.3)",
              color: "#818cf8",
            }}
          >
            Choose Your Template
          </div>
          <h1 className="mb-4 text-4xl font-black tracking-tight text-[var(--app-text)] md:text-5xl">
            Your Business,{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #818cf8, #c084fc)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Beautifully Presented
            </span>
          </h1>
          <p className="mx-auto max-w-xl text-base text-[var(--app-text-muted)]">
            Every template includes animations, SEO, WhatsApp integration, and mobile-first design. Pick one and go live in minutes.
          </p>
        </motion.div>

        {/* Industry filter tabs */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.12, ease: EASE }}
          className="mb-4"
        >
          <p className="app-label mb-3 text-center">
            Filter by Industry
          </p>
          <div className="flex flex-wrap gap-2 justify-center">
            {INDUSTRY_FILTERS.map((f) => {
              const isActive = industryFilter === f.id;
              const count = countTemplatesByIndustry(f.id as "all" | BusinessCategory);
              return (
                <button
                  key={f.id}
                  onClick={() => setIndustryFilter(f.id)}
                  className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 ${
                    isActive ? "app-pill-active" : "app-pill"
                  }`}
                >
                  <IndustryIcon id={f.id} className="h-3.5 w-3.5" />
                  {f.label}
                  <span
                    className={`ml-0.5 rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                      isActive ? "bg-white/20 text-white" : "bg-[var(--app-surface-muted)] text-[var(--app-text-muted)]"
                    }`}
                  >
                    {count}
                  </span>
                  {f.id !== "all" && f.id === category && (
                    <span className="ml-1 px-1.5 py-0.5 rounded-full text-[9px] font-bold" style={{ background: isActive ? "rgba(255,255,255,0.2)" : "rgba(99,102,241,0.2)", color: isActive ? "white" : "#818cf8" }}>
                      You
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Style filter tabs */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15, ease: EASE }}
          className="flex flex-wrap gap-2 justify-center mb-12"
        >
          <p className="app-label mb-2 w-full text-center">
            Filter by Style
          </p>
          {FILTERS.map((f) => {
            const count = styleCount(f.id, industryFiltered);
            return (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={`flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition-all duration-300 ${
                filter === f.id ? "app-pill-style-active" : "app-pill"
              }`}
            >
              <StyleIcon id={f.id} className="h-3.5 w-3.5" />
              {f.label}
              <span className="rounded-full px-1.5 py-0.5 text-[10px] font-bold opacity-70">{count}</span>
            </button>
          );
          })}
        </motion.div>

        {/* Featured / Recommended card — full width */}
        <AnimatePresence mode="wait">
          {recommended && (filter === "all" || filter === recommended.style) && (industryFilter === "all" || recommended.recommendedFor.includes(industryFilter as BusinessCategory)) && (
            <motion.div
              key={`featured-${filter}`}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.5, ease: EASE }}
              className="mb-10"
              onMouseEnter={() => setHovered("__featured")}
              onMouseLeave={() => setHovered(null)}
            >
              <div
                className="relative overflow-hidden rounded-3xl cursor-pointer"
                style={{
                  border: `1px solid ${recommended.colors.primary}45`,
                  background: `linear-gradient(135deg, rgba(6,7,15,0.95), rgba(15,16,30,0.95))`,
                  boxShadow: `0 0 60px ${recommended.colors.primary}20, inset 0 1px 0 rgba(255,255,255,0.06)`,
                }}
              >
                {/* Gradient glow behind */}
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background: `radial-gradient(ellipse at 60% 50%, ${recommended.colors.primary}12 0%, transparent 65%)`,
                    pointerEvents: "none",
                  }}
                />

                {/* "Recommended for You" badge */}
                <div className="absolute top-5 left-5 z-20">
                  <span
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold tracking-wide uppercase"
                    style={{
                      background: `linear-gradient(135deg, ${recommended.colors.primary}, ${recommended.colors.secondary})`,
                      color: "#fff",
                      boxShadow: `0 4px 12px ${recommended.colors.primary}50`,
                    }}
                  >
                    ★ Recommended for You
                  </span>
                </div>

                <div className="grid md:grid-cols-[1fr_420px] gap-0">
                  {/* Left: info */}
                  <div className="flex flex-col justify-center p-10 pr-6">
                    <div className="flex items-center gap-3 mb-5">
                      <StyleBadge style={recommended.style} primary={recommended.colors.primary} />
                    </div>
                    <h2 className="text-3xl font-black tracking-tight mb-3" style={{ color: "#f8fafc" }}>
                      {recommended.name}
                    </h2>
                    <p className="text-base mb-6" style={{ color: "rgba(226,232,240,0.55)", maxWidth: 380 }}>
                      {recommended.description}
                    </p>

                    {/* Industry tags */}
                    <div className="flex flex-wrap gap-2 mb-8">
                      {recommended.industries.map((ind) => (
                        <span
                          key={ind}
                          className="text-xs px-2.5 py-1 rounded-full"
                          style={{
                            background: "rgba(255,255,255,0.05)",
                            border: "1px solid rgba(255,255,255,0.1)",
                            color: "rgba(226,232,240,0.6)",
                          }}
                        >
                          {ind}
                        </span>
                      ))}
                    </div>

                    {/* Color swatches */}
                    <div className="flex items-center gap-3 mb-8">
                      <div className="flex -space-x-1">
                        <div
                          className="w-7 h-7 rounded-full border-2"
                          style={{ background: recommended.colors.primary, borderColor: "#06070f" }}
                        />
                        <div
                          className="w-7 h-7 rounded-full border-2"
                          style={{ background: recommended.colors.secondary, borderColor: "#06070f" }}
                        />
                      </div>
                      <span className="text-xs" style={{ color: "rgba(226,232,240,0.35)" }}>
                        Template palette
                      </span>
                    </div>

                    {/* Features list */}
                    <div className="flex flex-wrap gap-3 mb-10">
                      {["Animations included", "Mobile-first", "WhatsApp share", "SEO ready"].map((feat) => (
                        <span key={feat} className="flex items-center gap-1.5 text-xs" style={{ color: "rgba(226,232,240,0.5)" }}>
                          <span style={{ color: "#10B981" }}>✓</span> {feat}
                        </span>
                      ))}
                    </div>

                    <button
                      onClick={() => selectTemplate(recommended.id)}
                      disabled={!!creating}
                      className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl text-base font-bold text-white transition-all duration-300 self-start"
                      style={{
                        background:
                          creating === recommended.id
                            ? "rgba(99,102,241,0.5)"
                            : `linear-gradient(135deg, ${recommended.colors.primary}, ${recommended.colors.secondary})`,
                        boxShadow:
                          creating === recommended.id
                            ? "none"
                            : `0 8px 30px ${recommended.colors.primary}45`,
                        transform: hovered === "__featured" && creating !== recommended.id ? "scale(1.02)" : "scale(1)",
                      }}
                    >
                      {creating === recommended.id ? (
                        <>
                          <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                          </svg>
                          Creating your page...
                        </>
                      ) : (
                        <>
                          Use This Template
                          <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5-5 5M6 12h12" />
                          </svg>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Right: large preview */}
                  <div className="relative overflow-hidden rounded-r-3xl md:rounded-l-none rounded-b-3xl md:rounded-b-none">
                    <motion.div
                      animate={{ scale: hovered === "__featured" ? 1.03 : 1 }}
                      transition={{ duration: 0.5, ease: EASE }}
                      className="h-full"
                    >
                      <BrowserPreview
                        id={recommended.id}
                        primary={recommended.colors.primary}
                        secondary={recommended.colors.secondary}
                        name={recommended.name}
                        industries={recommended.industries}
                        large
                      />
                    </motion.div>

                    {/* Overlay shimmer on hover */}
                    <motion.div
                      className="absolute inset-0 pointer-events-none"
                      animate={{ opacity: hovered === "__featured" ? 1 : 0 }}
                      transition={{ duration: 0.3 }}
                      style={{
                        background: `linear-gradient(135deg, ${recommended.colors.primary}10, transparent)`,
                      }}
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Section label */}
        {filteredWithoutFeatured.length > 0 && (
          <div className="flex items-center gap-4 mb-8">
            <div className="app-divider h-px flex-1" />
            <span className="app-label">All Templates</span>
            <div className="app-divider h-px flex-1" />
          </div>
        )}

        {/* Template grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredWithoutFeatured.map((template, i) => {
              const isCreating = creating === template.id;
              const isHovered = hovered === template.id;

              return (
                <motion.div
                  key={template.id}
                  layout
                  initial={{ opacity: 0, y: 24, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.45, delay: i * 0.05, ease: EASE }}
                  onMouseEnter={() => setHovered(template.id)}
                  onMouseLeave={() => setHovered(null)}
                  className="app-template-card group cursor-pointer overflow-hidden rounded-2xl"
                  style={{
                    border: `1px solid ${isHovered ? template.colors.primary + "50" : "var(--app-card-border)"}`,
                    boxShadow: isHovered ? `0 0 40px ${template.colors.primary}18` : "var(--app-card-shadow)",
                    transition: "border-color 0.3s, box-shadow 0.3s",
                  }}
                >
                  {/* Preview */}
                  <div className="relative overflow-hidden">
                    <motion.div
                      animate={{ scale: isHovered ? 1.04 : 1 }}
                      transition={{ duration: 0.5, ease: EASE }}
                    >
                      <BrowserPreview
                        id={template.id}
                        primary={template.colors.primary}
                        secondary={template.colors.secondary}
                        name={template.name}
                        industries={template.industries}
                      />
                    </motion.div>

                    {/* Hover overlay */}
                    <motion.div
                      className="absolute inset-0 flex flex-col items-center justify-center gap-3"
                      animate={{ opacity: isHovered ? 1 : 0 }}
                      transition={{ duration: 0.2 }}
                      style={{ background: "rgba(6,7,15,0.75)", backdropFilter: "blur(4px)" }}
                    >
                      <button
                        onClick={() => selectTemplate(template.id)}
                        disabled={!!creating}
                        className="flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm text-white transition-all"
                        style={{
                          background: `linear-gradient(135deg, ${template.colors.primary}, ${template.colors.secondary})`,
                          boxShadow: `0 8px 24px ${template.colors.primary}45`,
                        }}
                      >
                        {isCreating ? (
                          <>
                            <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                            </svg>
                            Creating...
                          </>
                        ) : (
                          <>
                            Use Template
                            <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5-5 5M6 12h12" />
                            </svg>
                          </>
                        )}
                      </button>
                    </motion.div>

                    {/* Style badge top-left */}
                    <div className="absolute top-3 left-3 z-10">
                      <StyleBadge style={template.style} primary={template.colors.primary} />
                    </div>
                  </div>

                  {/* Card info */}
                  <div className="p-5">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="text-base font-bold text-[var(--app-text)]">
                        {template.name}
                      </h3>
                      {/* Color swatches */}
                      <div className="ml-3 flex shrink-0 -space-x-1">
                        <div
                          className="h-5 w-5 rounded-full border-2 border-[var(--app-bg)]"
                          style={{ background: template.colors.primary }}
                        />
                        <div
                          className="h-5 w-5 rounded-full border-2 border-[var(--app-bg)]"
                          style={{ background: template.colors.secondary }}
                        />
                      </div>
                    </div>

                    <p className="mb-3 text-sm text-[var(--app-text-muted)]">
                      {template.description}
                    </p>

                    {/* Industry tags */}
                    <div className="mb-5 flex flex-wrap gap-1.5">
                      {template.industries.slice(0, 3).map((ind) => (
                        <span
                          key={ind}
                          className="app-tag rounded-full px-2 py-0.5 text-xs"
                        >
                          {ind}
                        </span>
                      ))}
                    </div>

                    {/* CTA */}
                    <button
                      onClick={() => selectTemplate(template.id)}
                      disabled={!!creating}
                      className={`flex w-full items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-semibold transition-all duration-300 ${
                        isCreating || !isHovered ? "app-cta-outline" : ""
                      } ${isCreating ? "cursor-wait" : ""}`}
                      style={
                        isCreating
                          ? undefined
                          : isHovered
                            ? {
                                background: `linear-gradient(135deg, ${template.colors.primary}, ${template.colors.secondary})`,
                                color: "#fff",
                                border: "1px solid transparent",
                                boxShadow: `0 4px 16px ${template.colors.primary}35`,
                              }
                            : undefined
                      }
                    >
                      {isCreating ? (
                        <>
                          <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                          </svg>
                          Creating page...
                        </>
                      ) : (
                        <>
                          Use This Template
                          <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5-5 5M6 12h12" />
                          </svg>
                        </>
                      )}
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Empty state */}
        {filteredWithoutFeatured.length === 0 && !(recommended && (filter === "all" || filter === recommended.style)) && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <div className="text-4xl mb-4">✦</div>
            <p className="mb-2 text-lg font-semibold text-[var(--app-text-muted)]">
              No templates in this category
            </p>
            <button
              onClick={() => { setFilter("all"); setIndustryFilter("all"); }}
              className="mt-4 rounded-xl border border-[var(--app-accent-border)] bg-[var(--app-accent-soft)] px-5 py-2.5 text-sm font-medium text-[var(--app-accent-text)]"
            >
              View all templates
            </button>
          </motion.div>
        )}

        {/* Bottom note */}
        <div className="mt-16 text-center">
          <p className="text-sm text-[var(--app-text-faint)]">
            All templates include mobile-first design · WhatsApp sharing · Animated sections · One-click publish
          </p>
        </div>
      </div>
    </div>
  );
}
