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

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const SPRING: [number, number, number, number] = [0.34, 1.56, 0.64, 1];

function dur(speed?: string, base = 0.7) {
  if (speed === "fast") return base * 0.55;
  if (speed === "slow") return base * 1.5;
  return base;
}

function itemVariants(animVariant?: string, speed?: string) {
  const d = dur(speed);
  if (animVariant === "explosive")
    return { hidden: { opacity: 0, scale: 0.5, y: 40 }, visible: { opacity: 1, scale: 1, y: 0, transition: { duration: d, ease: SPRING } } };
  if (animVariant === "slideLeft")
    return { hidden: { opacity: 0, x: -50 }, visible: { opacity: 1, x: 0, transition: { duration: d, ease: EASE } } };
  if (animVariant === "scale")
    return { hidden: { opacity: 0, scale: 0.88 }, visible: { opacity: 1, scale: 1, transition: { duration: d, ease: EASE } } };
  return { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: d, ease: EASE } } };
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
  const headingClass = theme?.headingClass ?? "font-bold";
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
    : { background: `linear-gradient(135deg,var(--color-primary) 0%,var(--color-secondary) 100%)` };

  const stagger = { hidden: {}, visible: { transition: { staggerChildren: speed === "fast" ? 0.09 : 0.18 } } };
  const item = itemVariants(animVariant, speed);

  // ─────────────────────────────────────────────────────────────────────────
  // DIAGONAL — two-panel split with gradient right panel + grid overlay
  // ─────────────────────────────────────────────────────────────────────────
  if (layout === "diagonal") {
    const panelBg = dark ? "#070710" : "#0f0f18";
    return (
      <section className="relative min-h-[85vh] flex items-stretch overflow-hidden" style={{ background: panelBg }}>
        <div className="relative z-10 flex items-center px-5 sm:px-10 md:px-16 py-16 sm:py-20 md:py-24 w-full md:w-[58%]">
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
                field="headline" sectionId={section.id} editable={editable} onFieldUpdate={onFieldUpdate}
                className={`text-3xl sm:text-5xl md:text-6xl lg:text-7xl text-white leading-[1.05] mb-6 ${headingClass}`}
                as="h1" style={hStyle}
              />
            </motion.div>
            <motion.div variants={item}>
              <EditableText
                value={data.subheadline || "Your subheadline goes here"}
                field="subheadline" sectionId={section.id} editable={editable} onFieldUpdate={onFieldUpdate}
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
        {/* Right diagonal gradient panel */}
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
          {/* Decorative circles */}
          <div className="absolute inset-0 flex items-center justify-center pl-16">
            <motion.div initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, delay: 0.4, ease: EASE }}>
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

  // ─────────────────────────────────────────────────────────────────────────
  // SPLIT-LEFT — white/dark text panel on LEFT + real photo on RIGHT
  // Completely distinct from centered: typography over solid colour, no overlay
  // ─────────────────────────────────────────────────────────────────────────
  if (layout === "split-left") {
    const panelBg = dark ? "#0a0a12" : "#ffffff";
    const panelText = dark ? "text-white" : "text-gray-900";
    const panelSub = dark ? "text-gray-400" : "text-gray-600";
    const accentColor = "var(--color-primary)";

    return (
      <section className="relative min-h-[85vh] flex flex-col md:flex-row overflow-hidden">
        {/* ── LEFT: solid colour text panel ── */}
        <div
          className="relative flex flex-col justify-center px-8 sm:px-12 py-24 w-full md:w-[48%] z-10"
          style={{ background: panelBg }}
        >
          <motion.div variants={stagger} initial="hidden" animate="visible" className="max-w-lg">
            <motion.span
              variants={item}
              className="text-xs font-semibold tracking-[0.25em] uppercase block mb-6"
              style={{ color: accentColor }}
            >
              ● Expert & Trusted
            </motion.span>

            <motion.div variants={item}>
              <EditableText
                value={data.headline || "Your Headline"}
                field="headline" sectionId={section.id} editable={editable} onFieldUpdate={onFieldUpdate}
                className={`text-4xl md:text-5xl lg:text-6xl leading-[1.1] mb-6 ${panelText} ${headingClass}`}
                as="h1" style={hStyle}
              />
            </motion.div>

            {/* Accent rule */}
            <motion.div variants={item}>
              <div className="h-1 w-16 rounded-full mb-6" style={{ background: accentColor }} />
            </motion.div>

            <motion.div variants={item}>
              <EditableText
                value={data.subheadline || "Your subheadline goes here"}
                field="subheadline" sectionId={section.id} editable={editable} onFieldUpdate={onFieldUpdate}
                className={`text-base md:text-lg leading-relaxed mb-10 ${panelSub}`} as="p"
              />
            </motion.div>

            {data.ctaText && (
              <motion.div variants={item}>
                <a href={data.ctaLink || "#contact"} className={btnClass}>{data.ctaText}</a>
              </motion.div>
            )}
          </motion.div>

          {/* Right-edge accent stripe */}
          <div
            className="absolute right-0 top-0 bottom-0 w-1 hidden md:block"
            style={{ background: `linear-gradient(180deg, var(--color-primary), var(--color-secondary))` }}
          />
        </div>

        {/* ── RIGHT: full-bleed photo panel ── */}
        <div className="relative w-full md:w-[52%] min-h-[55vw] md:min-h-full overflow-hidden">
          {data.backgroundImage ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={data.backgroundImage}
              alt="Hero visual"
              className="absolute inset-0 w-full h-full object-cover"
            />
          ) : (
            <div
              className="absolute inset-0"
              style={{ background: `linear-gradient(135deg,var(--color-primary),var(--color-secondary))` }}
            />
          )}
          {/* Gradient fade from left to blend with text panel */}
          <div
            className="absolute inset-y-0 left-0 w-20 hidden md:block"
            style={{ background: `linear-gradient(90deg,${panelBg},transparent)` }}
          />
          {/* Bottom fade for mobile */}
          <div
            className="absolute inset-x-0 bottom-0 h-20 md:hidden"
            style={{ background: `linear-gradient(0deg,${panelBg},transparent)` }}
          />
          {/* Floating badge */}
          <motion.div
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6, ease: EASE }}
            className="absolute bottom-8 left-8 bg-white rounded-2xl px-5 py-3 shadow-2xl hidden md:block"
            style={{ border: `2px solid var(--color-primary)` }}
          >
            <p className="text-xs font-semibold text-gray-500 mb-0.5">Trusted by</p>
            <p className="text-lg font-bold" style={{ color: "var(--color-primary)" }}>500+ Clients</p>
          </motion.div>
        </div>
      </section>
    );
  }

  // ─────────────────────────────────────────────────────────────────────────
  // MAGAZINE — editorial bottom-anchored with very large typography
  // ─────────────────────────────────────────────────────────────────────────
  if (layout === "magazine") {
    const lightPage = !dark && !data.backgroundImage;
    const textCol = data.backgroundImage ? "text-white" : dark ? "text-white" : "text-gray-900";
    const subCol = data.backgroundImage ? "text-white/75" : dark ? "text-gray-300" : "text-gray-500";
    const magBg: React.CSSProperties = data.backgroundImage
      ? bgStyle
      : lightPage
      ? { background: "linear-gradient(160deg,#f8fafc 0%,#eef2ff 100%)" }
      : { background: "#070710" };

    return (
      <section className="relative min-h-[88vh] flex flex-col justify-between overflow-hidden" style={magBg}>
        {data.backgroundImage && (
          <div className="absolute inset-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={data.backgroundImage} alt="" className="w-full h-full object-cover" />
            <div className="absolute inset-0" style={{ background: `rgba(0,0,0,${overlay})` }} />
          </div>
        )}

        {/* Top accent stripe */}
        <div className="absolute top-0 left-0 right-0 h-1.5 z-10" style={{ background: `linear-gradient(90deg,var(--color-primary),var(--color-secondary))` }} />

        {/* Top: small label + decorative dash */}
        <div className="relative z-10 max-w-6xl mx-auto w-full px-8 sm:px-16 pt-16">
          <motion.div
            initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }}
            transition={{ duration: dur(speed, 0.5) }}
            className="flex items-center gap-4"
          >
            <div className="h-px w-12" style={{ background: "var(--color-primary)" }} />
            <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: "var(--color-primary)" }}>
              Established · Trusted · Proven
            </span>
          </motion.div>
        </div>

        {/* Bottom: headline block */}
        <div className="relative z-10 w-full max-w-6xl mx-auto px-8 sm:px-16 pb-16">
          <motion.div
            initial={{ opacity: 0, y: 36 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: dur(speed), delay: 0.12 }}
          >
            <EditableText
              value={data.headline || "Your Headline Here"}
              field="headline" sectionId={section.id} editable={editable} onFieldUpdate={onFieldUpdate}
              className={`text-4xl sm:text-6xl md:text-8xl lg:text-9xl leading-[0.95] mb-8 ${textCol} ${headingClass}`}
              as="h1" style={hStyle}
            />
          </motion.div>

          <div className="h-px mb-8" style={{ background: "var(--color-primary)", opacity: 0.4, maxWidth: 80 }} />

          <div className="flex flex-col sm:flex-row sm:items-end gap-8">
            <motion.div
              initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: dur(speed, 0.6), delay: 0.24 }}
              className="flex-1"
            >
              <EditableText
                value={data.subheadline || "Your subheadline goes here"}
                field="subheadline" sectionId={section.id} editable={editable} onFieldUpdate={onFieldUpdate}
                className={`text-lg leading-relaxed max-w-xl ${subCol}`} as="p"
              />
            </motion.div>
            {data.ctaText && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.42 }}>
                <a href={data.ctaLink || "#contact"} className={btnClass}>{data.ctaText}</a>
              </motion.div>
            )}
          </div>
        </div>
      </section>
    );
  }

  // ─────────────────────────────────────────────────────────────────────────
  // MINIMAL — editorial typography layout, photo as portrait inset (NOT full-bleed)
  // No heavy dark overlay, very clean and newspaper-like
  // ─────────────────────────────────────────────────────────────────────────
  if (layout === "minimal") {
    const pageBg = dark ? "#08080f" : "#fafaf8";
    const textCol = dark ? "text-white" : "text-gray-900";
    const subCol = dark ? "text-gray-400" : "text-gray-500";
    const ruleBg = dark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)";

    return (
      <section
        className="relative min-h-[80vh] flex items-center overflow-hidden"
        style={{ background: pageBg }}
      >
        {/* Left accent bar */}
        <div
          className="absolute left-0 top-0 bottom-0 w-1.5"
          style={{ background: `linear-gradient(180deg,var(--color-primary),var(--color-secondary))` }}
        />

        <div className="max-w-6xl mx-auto px-8 sm:px-16 py-20 grid md:grid-cols-[1fr_360px] gap-16 items-center w-full">
          {/* ── Left: pure typography ── */}
          <motion.div variants={stagger} initial="hidden" animate="visible">
            <motion.span
              variants={item}
              className="text-[10px] font-medium tracking-[0.4em] uppercase block mb-8"
              style={{ color: "var(--color-primary)" }}
            >
              Expertise · Excellence · Results
            </motion.span>

            <motion.div variants={item}>
              <EditableText
                value={data.headline || "Your Headline Here"}
                field="headline" sectionId={section.id} editable={editable} onFieldUpdate={onFieldUpdate}
                className={`text-3xl sm:text-5xl md:text-7xl leading-[1.0] mb-6 ${textCol} ${headingClass}`}
                as="h1" style={hStyle}
              />
            </motion.div>

            <motion.div variants={item}>
              <div className="h-px w-full max-w-xs my-6" style={{ background: ruleBg }} />
            </motion.div>

            <motion.div variants={item}>
              <EditableText
                value={data.subheadline || "Your subheadline goes here"}
                field="subheadline" sectionId={section.id} editable={editable} onFieldUpdate={onFieldUpdate}
                className={`text-base md:text-lg leading-relaxed mb-10 max-w-lg ${subCol}`} as="p"
              />
            </motion.div>

            {data.ctaText && (
              <motion.div variants={item}>
                <a href={data.ctaLink || "#contact"} className={btnClass}>{data.ctaText}</a>
              </motion.div>
            )}
          </motion.div>

          {/* ── Right: portrait inset photo (not full-bleed!) ── */}
          {data.backgroundImage ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: dur(speed, 0.9), delay: 0.35, ease: EASE }}
              className="hidden md:block relative"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={data.backgroundImage}
                alt="Hero"
                className="w-full h-[440px] object-cover rounded-3xl shadow-2xl"
              />
              {/* Gradient tint */}
              <div
                className="absolute inset-0 rounded-3xl"
                style={{ background: "linear-gradient(to bottom, transparent 50%, rgba(0,0,0,0.35))" }}
              />
              {/* Corner accent badge */}
              <div
                className="absolute -top-4 -right-4 rounded-2xl px-4 py-2 shadow-xl"
                style={{ background: "var(--color-primary)" }}
              >
                <span className="text-white text-xs font-bold tracking-wide">✦ TOP RATED</span>
              </div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="hidden md:flex items-center justify-center"
            >
              <div
                className="w-72 h-72 rounded-3xl flex items-center justify-center text-8xl"
                style={{ background: `linear-gradient(135deg,var(--color-primary)20,var(--color-secondary)20)`, border: `1px solid var(--color-primary)30` }}
              >
                <span style={{ opacity: 0.4, fontFamily: hFont }}>✦</span>
              </div>
            </motion.div>
          )}
        </div>
      </section>
    );
  }

  // ─────────────────────────────────────────────────────────────────────────
  // FULLSCREEN — full viewport, floating stat badges, scroll indicator
  // ─────────────────────────────────────────────────────────────────────────
  if (layout === "fullscreen") {
    return (
      <section className="relative min-h-screen flex items-center justify-center px-5 sm:px-6 py-16 sm:py-24 text-center overflow-hidden" style={bgStyle}>
        {/* Ambient blobs (when no photo) */}
        {!data.backgroundImage && (
          <>
            <div className="absolute top-1/4 left-1/5 w-72 h-72 rounded-full bg-white/6 blur-3xl pointer-events-none" />
            <div className="absolute bottom-1/4 right-1/5 w-56 h-56 rounded-full bg-white/6 blur-3xl pointer-events-none" />
          </>
        )}

        {/* Floating badges — top-left */}
        <motion.div
          initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.6, ease: EASE }}
          className="absolute top-1/4 left-8 hidden lg:block"
        >
          <div className="bg-white/12 backdrop-blur-md rounded-2xl px-5 py-4 border border-white/20 text-left shadow-xl">
            <div className="text-2xl font-bold text-white" style={{ fontFamily: hFont }}>500+</div>
            <div className="text-xs text-white/65 mt-0.5">Happy Clients</div>
          </div>
        </motion.div>

        {/* Floating badges — bottom-right */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.6, ease: EASE }}
          className="absolute bottom-1/4 right-8 hidden lg:block"
        >
          <div className="bg-white/12 backdrop-blur-md rounded-2xl px-5 py-4 border border-white/20 text-left shadow-xl">
            <div className="text-2xl font-bold text-white" style={{ fontFamily: hFont }}>98%</div>
            <div className="text-xs text-white/65 mt-0.5">Satisfaction Rate</div>
          </div>
        </motion.div>

        {/* Floating badge — top-right */}
        <motion.div
          initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.3, duration: 0.6, ease: EASE }}
          className="absolute top-1/3 right-8 hidden xl:block"
        >
          <div className="bg-white/12 backdrop-blur-md rounded-2xl px-5 py-4 border border-white/20 text-left shadow-xl">
            <div className="text-2xl font-bold text-white" style={{ fontFamily: hFont }}>15+</div>
            <div className="text-xs text-white/65 mt-0.5">Years of Excellence</div>
          </div>
        </motion.div>

        {/* Main content */}
        <motion.div className="max-w-3xl w-full relative z-10" variants={stagger} initial="hidden" animate="visible">
          <motion.div variants={item} className="mb-5">
            <span
              className="inline-block text-xs font-semibold tracking-widest uppercase px-5 py-2 rounded-full border border-white/30"
              style={{ background: "rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.85)" }}
            >
              ✦ Welcome
            </span>
          </motion.div>

          <motion.div variants={item}>
            <EditableText
              value={data.headline || "Your Headline Here"}
              field="headline" sectionId={section.id} editable={editable} onFieldUpdate={onFieldUpdate}
              className={`mb-5 text-3xl sm:text-5xl md:text-6xl lg:text-7xl text-white leading-tight ${headingClass}`}
              as="h1" style={hStyle}
            />
          </motion.div>

          <motion.div variants={item}>
            <EditableText
              value={data.subheadline || "Your subheadline goes here"}
              field="subheadline" sectionId={section.id} editable={editable} onFieldUpdate={onFieldUpdate}
              className="mb-10 text-lg md:text-xl text-white/80" as="p"
            />
          </motion.div>

          {data.ctaText && (
            <motion.div variants={item}>
              <a href={data.ctaLink || "#contact"} className={btnClass}>{data.ctaText}</a>
            </motion.div>
          )}
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
        >
          <div className="w-6 h-10 rounded-full border-2 border-white/35 flex items-start justify-center pt-2">
            <div className="w-1 h-2.5 rounded-full bg-white/60" />
          </div>
        </motion.div>
      </section>
    );
  }

  // ─────────────────────────────────────────────────────────────────────────
  // CENTERED (default) — background photo with centred text overlay
  // ─────────────────────────────────────────────────────────────────────────
  return (
    <section
      className="relative flex items-center justify-center px-5 sm:px-6 py-14 sm:py-24 text-center min-h-[70vh] sm:min-h-[75vh] overflow-hidden"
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
            field="headline" sectionId={section.id} editable={editable} onFieldUpdate={onFieldUpdate}
            className={`mb-5 text-4xl md:text-6xl text-white leading-tight ${headingClass}`}
            as="h1" style={hStyle}
          />
        </motion.div>
        <motion.div variants={item}>
          <EditableText
            value={data.subheadline || "Your subheadline goes here"}
            field="subheadline" sectionId={section.id} editable={editable} onFieldUpdate={onFieldUpdate}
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
