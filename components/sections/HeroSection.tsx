"use client";

import { motion } from "framer-motion";
import type { PageSection } from "@/lib/types";
import type { TemplateTheme } from "@/lib/templateThemes";
import { EditableText } from "./EditableText";

interface Props {
  section: PageSection;
  theme?: TemplateTheme;
  editable?: boolean;
  pdfMode?: boolean;
  onFieldUpdate?: (sectionId: string, field: string, value: string) => void;
}

/** PDF uses the same layout as the live landing page (no compact overrides). */
function heroClass(base: string) {
  return base;
}

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

function dur(speed?: string, base = 0.7) {
  if (speed === "fast") return base * 0.55;
  if (speed === "slow") return base * 1.5;
  return base;
}

function itemVariants(animVariant?: string, speed?: string) {
  const d = dur(speed);
  const springEase: [number, number, number, number] = [0.34, 1.56, 0.64, 1];
  if (animVariant === "explosive")
    return {
      hidden: { opacity: 0, scale: 0.5, y: 40 },
      visible: { opacity: 1, scale: 1, y: 0, transition: { duration: d, ease: springEase } },
    };
  if (animVariant === "slideLeft")
    return {
      hidden: { opacity: 0, x: -50 },
      visible: { opacity: 1, x: 0, transition: { duration: d, ease: EASE } },
    };
  if (animVariant === "scale")
    return {
      hidden: { opacity: 0, scale: 0.88 },
      visible: { opacity: 1, scale: 1, transition: { duration: d, ease: EASE } },
    };
  return {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: d, ease: EASE } },
  };
}

export function HeroSection({ section, theme, editable, onFieldUpdate }: Props) {
  const data = section.data as {
    headline?: string;
    subheadline?: string;
    backgroundImage?: string | null;
    ctaText?: string;
    ctaLink?: string;
  };

  const overlay = theme?.heroOverlayOpacity ?? 0.45;
  const layout = theme?.heroLayout ?? "centered";
  const btnClass =
    theme?.btnClass ??
    "inline-block rounded-full bg-white px-8 py-3 font-semibold text-[var(--color-primary)]";
  const hFont = theme?.headingFont;
  const animVariant = theme?.animVariant;
  const speed = theme?.animSpeed;
  const dark = theme?.dark ?? false;

  const hStyle: React.CSSProperties = hFont ? { fontFamily: hFont } : {};

  const bgStyle: React.CSSProperties = data.backgroundImage
    ? {
        backgroundImage: `linear-gradient(rgba(0,0,0,${overlay}),rgba(0,0,0,${overlay})),url(${data.backgroundImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }
    : {
        background: `linear-gradient(135deg,var(--color-primary) 0%,var(--color-secondary) 100%)`,
      };

  const stagger = { hidden: {}, visible: { transition: { staggerChildren: speed === "fast" ? 0.09 : 0.18 } } };
  const item = itemVariants(animVariant, speed);

  /* ── DIAGONAL (Tech Startup) ─────────────────────────────────────────── */
  if (layout === "diagonal") {
    const panelBg = dark ? "#070710" : "#0f0f18";
    return (
      <section
        className={heroClass("relative min-h-[85vh] flex items-stretch overflow-hidden")}
        style={{ background: panelBg }}
      >
        {/* Left content */}
        <div className="relative z-10 flex items-center px-8 sm:px-16 py-24 w-full md:w-[58%]">
          <motion.div variants={stagger} initial="hidden" animate="visible" className="max-w-xl">
            <motion.div variants={item} className="mb-6">
              <span
                className="inline-block text-xs font-semibold tracking-widest uppercase px-4 py-2 rounded-full"
                style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.15)", color: "rgba(255,255,255,0.7)" }}
              >
                ✦ Welcome
              </span>
            </motion.div>
            <motion.div variants={item}>
              <EditableText
                value={data.headline || "Your Headline Here"}
                field="headline" sectionId={section.id}
                editable={editable} onFieldUpdate={onFieldUpdate}
                className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.05] mb-6"
                as="h1" style={hStyle}
              />
            </motion.div>
            <motion.div variants={item}>
              <EditableText
                value={data.subheadline || "Your subheadline goes here"}
                field="subheadline" sectionId={section.id}
                editable={editable} onFieldUpdate={onFieldUpdate}
                className="text-lg text-white/60 mb-10 leading-relaxed" as="p"
              />
            </motion.div>
            {data.ctaText && (
              <motion.div variants={item}>
                <a href={data.ctaLink || "#contact"} className={btnClass}>{data.ctaText}</a>
              </motion.div>
            )}
          </motion.div>
        </div>
        {/* Right diagonal panel */}
        <div
          className="hidden md:block absolute right-0 top-0 bottom-0 w-[50%]"
          style={{
            background: `linear-gradient(160deg,var(--color-primary) 0%,var(--color-secondary) 100%)`,
            clipPath: "polygon(14% 0,100% 0,100% 100%,0% 100%)",
          }}
        >
          <div className="absolute inset-0 opacity-10" style={{
            backgroundImage: "linear-gradient(rgba(255,255,255,.3) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.3) 1px,transparent 1px)",
            backgroundSize: "44px 44px",
          }} />
          <div className="absolute inset-0 flex items-center justify-center pl-16">
            <motion.div
              initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.4, ease: EASE }}
            >
              <div className="w-52 h-52 rounded-full bg-white/10 border border-white/20 flex items-center justify-center">
                <div className="w-32 h-32 rounded-full bg-white/10 border border-white/20 flex items-center justify-center">
                  <span className="text-6xl opacity-50">✦</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    );
  }

  /* ── MAGAZINE (Professional / Real Estate) ───────────────────────────── */
  if (layout === "magazine") {
    const lightPage = !dark && !data.backgroundImage;
    const textCol = data.backgroundImage ? "text-white" : dark ? "text-white" : "text-gray-900";
    const subCol = data.backgroundImage ? "text-white/75" : dark ? "text-gray-300" : "text-gray-600";
    const magBg: React.CSSProperties = data.backgroundImage
      ? bgStyle
      : lightPage
      ? { background: "linear-gradient(160deg,#f8fafc 0%,#f1f5f9 100%)" }
      : bgStyle;

    return (
      <section className={heroClass("relative min-h-[80vh] flex items-end overflow-hidden")} style={magBg}>
        {data.backgroundImage && (
          <div className="absolute inset-0" style={{
            backgroundImage: `url(${data.backgroundImage})`,
            backgroundSize: "cover", backgroundPosition: "center",
          }}>
            <div className="absolute inset-0" style={{ background: `rgba(0,0,0,${overlay})` }} />
          </div>
        )}
        {/* Top accent stripe */}
        <div className="absolute top-0 left-0 right-0 h-1.5" style={{ background: `linear-gradient(90deg,var(--color-primary),var(--color-secondary))` }} />

        <div className="relative z-10 w-full max-w-6xl mx-auto px-8 sm:px-16 pb-16 pt-24">
          <motion.p
            initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }}
            transition={{ duration: dur(speed, 0.5) }}
            className="text-xs font-semibold tracking-widest uppercase mb-5"
            style={{ color: "var(--color-primary)" }}
          >
            ◆ Est. since
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: dur(speed), delay: 0.1 }}
          >
            <EditableText
              value={data.headline || "Your Headline Here"}
              field="headline" sectionId={section.id}
              editable={editable} onFieldUpdate={onFieldUpdate}
              className={`text-5xl md:text-7xl font-bold leading-[1.0] mb-8 ${textCol}`}
              as="h1" style={hStyle}
            />
          </motion.div>
          <div className="h-px mb-8" style={{ background: "var(--color-primary)", opacity: 0.35, maxWidth: 100 }} />
          <div className="flex flex-col sm:flex-row sm:items-end gap-8">
            <motion.div
              initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: dur(speed, 0.6), delay: 0.22 }}
              className="flex-1"
            >
              <EditableText
                value={data.subheadline || "Your subheadline goes here"}
                field="subheadline" sectionId={section.id}
                editable={editable} onFieldUpdate={onFieldUpdate}
                className={`text-lg leading-relaxed max-w-lg ${subCol}`} as="p"
              />
            </motion.div>
            {data.ctaText && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.38 }}>
                <a href={data.ctaLink || "#contact"} className={btnClass}>{data.ctaText}</a>
              </motion.div>
            )}
          </div>
        </div>
      </section>
    );
  }

  /* ── MINIMAL ─────────────────────────────────────────────────────────── */
  if (layout === "minimal") {
    return (
      <section className={heroClass("relative flex items-end px-8 sm:px-16 py-20 min-h-[70vh]")} style={bgStyle}>
        <div className="absolute left-0 top-0 bottom-0 w-1" style={{ background: "var(--color-secondary)" }} />
        <motion.div className="max-w-3xl" variants={stagger} initial="hidden" animate="visible">
          <motion.div variants={item}>
            <EditableText
              value={data.headline || "Your Headline"}
              field="headline" sectionId={section.id}
              editable={editable} onFieldUpdate={onFieldUpdate}
              className="text-5xl md:text-7xl font-bold text-white leading-tight mb-6"
              as="h1" style={hStyle}
            />
          </motion.div>
          <motion.div variants={item}>
            <EditableText
              value={data.subheadline || "Your subheadline"}
              field="subheadline" sectionId={section.id}
              editable={editable} onFieldUpdate={onFieldUpdate}
              className="text-lg text-white/80 mb-8" as="p"
            />
          </motion.div>
          {data.ctaText && (
            <motion.div variants={item}>
              <a href={data.ctaLink || "#contact"} className={btnClass}>{data.ctaText}</a>
            </motion.div>
          )}
        </motion.div>
      </section>
    );
  }

  /* ── SPLIT-LEFT ──────────────────────────────────────────────────────── */
  if (layout === "split-left") {
    return (
      <section className={heroClass("relative min-h-[75vh] flex items-center")} style={bgStyle}>
        <div className="relative max-w-6xl mx-auto px-8 py-20 grid md:grid-cols-2 gap-12 items-center w-full">
          <motion.div variants={stagger} initial="hidden" animate="visible">
            <motion.div variants={item}>
              <EditableText
                value={data.headline || "Your Headline"}
                field="headline" sectionId={section.id}
                editable={editable} onFieldUpdate={onFieldUpdate}
                className="text-4xl md:text-6xl font-bold text-white leading-tight mb-6"
                as="h1" style={hStyle}
              />
            </motion.div>
            <motion.div variants={item}>
              <EditableText
                value={data.subheadline || "Your subheadline"}
                field="subheadline" sectionId={section.id}
                editable={editable} onFieldUpdate={onFieldUpdate}
                className="text-lg text-white/85 mb-8" as="p"
              />
            </motion.div>
            {data.ctaText && (
              <motion.div variants={item}>
                <a href={data.ctaLink || "#contact"} className={btnClass}>{data.ctaText}</a>
              </motion.div>
            )}
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: dur(speed, 0.9), delay: 0.3 }}
            className="hidden md:flex items-center justify-center"
          >
            <div className="w-72 h-72 rounded-full bg-white/10 backdrop-blur border border-white/20 flex items-center justify-center">
              <div className="w-48 h-48 rounded-full bg-white/15 border border-white/25 flex items-center justify-center">
                <span className="text-7xl opacity-40" style={{ fontFamily: hFont }}>✦</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    );
  }

  /* ── FULLSCREEN / CENTERED (default) ─────────────────────────────────── */
  return (
    <section
      className={heroClass(
        `relative flex items-center justify-center px-6 py-24 text-center ${layout === "fullscreen" ? "min-h-screen" : "min-h-[75vh]"}`
      )}
      style={bgStyle}
    >
      {!data.backgroundImage && (
        <>
          <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-white/8 blur-3xl pointer-events-none" />
          <div className="absolute bottom-1/4 right-1/4 w-48 h-48 rounded-full bg-white/8 blur-3xl pointer-events-none" />
        </>
      )}
      <motion.div className="max-w-3xl w-full" variants={stagger} initial="hidden" animate="visible">
        <motion.div variants={item}>
          <EditableText
            value={data.headline || "Your Headline Here"}
            field="headline" sectionId={section.id}
            editable={editable} onFieldUpdate={onFieldUpdate}
            className="mb-5 text-4xl md:text-6xl font-bold text-white leading-tight"
            as="h1" style={hStyle}
          />
        </motion.div>
        <motion.div variants={item}>
          <EditableText
            value={data.subheadline || "Your subheadline goes here"}
            field="subheadline" sectionId={section.id}
            editable={editable} onFieldUpdate={onFieldUpdate}
            className="mb-10 text-lg md:text-xl text-white/85" as="p"
          />
        </motion.div>
        {data.ctaText && (
          <motion.div variants={item}>
            <a href={data.ctaLink || "#contact"} className={btnClass}>{data.ctaText}</a>
          </motion.div>
        )}
      </motion.div>
    </section>
  );
}
