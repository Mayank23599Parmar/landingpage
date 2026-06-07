"use client";

/**
 * TemplateBold — brutalist high-energy athletic / gym / events aesthetic
 * Used for: theme.animVariant === "explosive" && theme.dark === true
 *
 * Visual DNA:
 * - Pure black background #000
 * - Primary color (yellow/neon) as extreme high-contrast accent
 * - ALL CAPS everywhere — no exception
 * - Brutalist design: thick borders, no gradients, solid blocks
 * - Massive numbers as visual elements
 * - Diagonal stripe accents
 * - High-velocity animations
 */

import { useEffect } from "react";
import { motion } from "framer-motion";
import type { PageSection, PageSettings } from "@/lib/types";
import type { TemplateTheme } from "@/lib/templateThemes";
import { useSectionVisible } from "@/lib/useSectionVisible";
import { EditableText } from "@/components/sections/EditableText";
import { MapSection } from "@/components/sections/MapSection";
import { StarRating } from "@/components/icons";

interface TemplateProps {
  sections: PageSection[];
  settings: PageSettings;
  theme: TemplateTheme;
  editable?: boolean;
  pdfMode?: boolean;
  onFieldUpdate?: (sectionId: string, field: string, value: string) => void;
}

const SPRING: [number, number, number, number] = [0.34, 1.56, 0.64, 1];

// ── Bold Header ──────────────────────────────────────────────────────────────

function BoldHeader({ section, editable, onFieldUpdate, theme }: {
  section?: PageSection;
  editable?: boolean;
  onFieldUpdate?: (id: string, field: string, value: string) => void;
  theme: TemplateTheme;
}) {
  const data = (section?.data ?? {}) as {
    logo?: string | null;
    businessName?: string;
    tagline?: string;
    ctaText?: string;
    ctaPhone?: string;
  };
  const hFont = theme.headingFont;
  const hStyle: React.CSSProperties = hFont ? { fontFamily: hFont } : {};

  return (
    <header
      className="sticky top-0 z-50 px-6 py-4"
      style={{ background: "#000", borderBottom: "2px solid var(--color-secondary)" }}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between">
        <div className="flex items-center gap-3">
          {data.logo && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={data.logo} alt="Logo" className="h-9 w-9 object-cover" />
          )}
          {section ? (
            <EditableText
              value={data.businessName || "BRAND"}
              field="businessName"
              sectionId={section.id}
              editable={editable}
              onFieldUpdate={onFieldUpdate}
              className="text-lg font-black uppercase tracking-[0.15em] text-white"
              as="span"
              style={hStyle}
            />
          ) : (
            <span className="text-lg font-black uppercase tracking-[0.15em] text-white" style={hStyle}>BRAND</span>
          )}
          {data.tagline && (
            <span className="hidden md:block text-[10px] uppercase tracking-widest ml-2" style={{ color: "var(--color-secondary)" }}>
              {data.tagline}
            </span>
          )}
        </div>
        {data.ctaText && (
          <a
            href={data.ctaPhone ? `tel:${data.ctaPhone}` : "#contact"}
            className="px-6 py-2 text-black font-black text-sm uppercase tracking-widest"
            style={{ background: "var(--color-secondary)" }}
          >
            {data.ctaText}
          </a>
        )}
      </div>
    </header>
  );
}

// ── Bold Hero ────────────────────────────────────────────────────────────────

function BoldHero({ section, editable, onFieldUpdate, theme, pdfMode }: {
  section?: PageSection;
  editable?: boolean;
  onFieldUpdate?: (id: string, field: string, value: string) => void;
  theme: TemplateTheme;
  pdfMode?: boolean;
}) {
  const { ref, visible: inView } = useSectionVisible(pdfMode);
  const data = (section?.data ?? {}) as {
    headline?: string;
    subheadline?: string;
    ctaText?: string;
    ctaText2?: string;
    image?: string | null;
    backgroundImage?: string | null;
    phone?: string;
  };
  const hFont = theme.headingFont;
  const hStyle: React.CSSProperties = hFont ? { fontFamily: hFont } : {};

  return (
    <div
      ref={ref as React.LegacyRef<HTMLDivElement>}
      className="relative min-h-[90vh] flex items-center overflow-hidden"
      style={{ background: "#000" }}
    >
      {/* Background image */}
      {(data.backgroundImage || data.image) && (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={(data.backgroundImage || data.image) ?? undefined}
            alt=""
            className="absolute inset-0 w-full h-full object-cover"
            style={{ opacity: 0.25, filter: "grayscale(40%) contrast(1.1)" }}
          />
          <div className="absolute inset-0" style={{ background: "linear-gradient(to right, #000 50%, rgba(0,0,0,0.5))" }} />
        </>
      )}

      {/* Diagonal accent stripe */}
      <div
        className="absolute right-0 top-0 bottom-0 w-1/3 pointer-events-none"
        style={{
          background: `linear-gradient(135deg, transparent 0%, var(--color-secondary)08 100%)`,
          clipPath: "polygon(20% 0, 100% 0, 100% 100%, 0% 100%)",
        }}
      />

      {/* Vertical accent line */}
      <div
        className="absolute left-6 top-0 bottom-0 w-[2px] pointer-events-none"
        style={{ background: "var(--color-secondary)" }}
      />

      <div className="relative z-10 w-full px-6 sm:px-12 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl">
          {/* Pre-title */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.4 }}
            className="flex items-center gap-3 mb-6"
          >
            <div className="w-3 h-3" style={{ background: "var(--color-secondary)" }} />
            <span
              className="text-[11px] font-black uppercase tracking-[0.4em]"
              style={{ color: "var(--color-secondary)" }}
            >
              Number One Choice
            </span>
          </motion.div>

          {/* Giant headline */}
          <motion.div
            initial={{ opacity: 0, y: 50, skewY: 3 }}
            animate={inView ? { opacity: 1, y: 0, skewY: 0 } : {}}
            transition={{ duration: 0.5, ease: SPRING }}
          >
            {section ? (
              <EditableText
                value={data.headline || "BUILT FOR CHAMPIONS"}
                field="headline"
                sectionId={section.id}
                editable={editable}
                onFieldUpdate={onFieldUpdate}
                className="text-4xl sm:text-6xl md:text-8xl lg:text-9xl font-black uppercase text-white leading-[0.9] tracking-tight"
                as="h1"
                style={hStyle}
              />
            ) : (
              <h1 className="text-4xl sm:text-6xl md:text-8xl lg:text-9xl font-black uppercase text-white leading-[0.9] tracking-tight" style={hStyle}>
                BUILT FOR CHAMPIONS
              </h1>
            )}
          </motion.div>

          {/* Accent underline */}
          <motion.div
            initial={{ scaleX: 0, originX: "left" }}
            animate={inView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.4, delay: 0.35 }}
            className="mt-4 h-[6px] w-48"
            style={{ background: "var(--color-secondary)" }}
          />

          {/* Subheadline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4, delay: 0.25 }}
          >
            {section ? (
              <EditableText
                value={data.subheadline || "Push your limits. Break records. Achieve the impossible. Join the elite."}
                field="subheadline"
                sectionId={section.id}
                editable={editable}
                onFieldUpdate={onFieldUpdate}
                className="mt-6 text-lg text-gray-400 uppercase tracking-widest max-w-lg"
                as="p"
              />
            ) : (
              <p className="mt-6 text-lg text-gray-400 uppercase tracking-widest max-w-lg">
                Push your limits. Break records. Achieve the impossible. Join the elite.
              </p>
            )}
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4, delay: 0.35 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            {data.ctaText && (
              <a
                href={data.phone ? `tel:${data.phone}` : "#contact"}
                className="inline-block px-10 py-4 text-black font-black text-sm uppercase tracking-[0.2em] transition-all hover:opacity-90"
                style={{ background: "var(--color-secondary)" }}
              >
                {data.ctaText}
              </a>
            )}
            {data.ctaText2 && (
              <a
                href="#about"
                className="inline-block px-10 py-4 text-white font-black text-sm uppercase tracking-[0.2em] border-2 border-white hover:bg-white hover:text-black transition-all"
              >
                {data.ctaText2}
              </a>
            )}
          </motion.div>

          {/* Stats bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.4, delay: 0.5 }}
            className="mt-12 sm:mt-16 flex flex-wrap gap-y-3"
          >
            {[
              { num: "500+", label: "Members" },
              { num: "15+", label: "Trainers" },
              { num: "98%", label: "Results" },
            ].map((stat, i) => (
              <div
                key={stat.label}
                className="px-8 py-4 border-r-2 last:border-r-0"
                style={{ borderColor: "rgba(255,255,255,0.1)" }}
              >
                <div
                  className="text-3xl font-black tabular-nums"
                  style={{ color: "var(--color-secondary)", fontFamily: hFont }}
                >
                  {stat.num}
                </div>
                <div className="text-[10px] font-black uppercase tracking-[0.25em] text-gray-600 mt-0.5">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
}

// ── Bold Services ────────────────────────────────────────────────────────────

function BoldServices({ section, editable, onFieldUpdate, theme, pdfMode }: {
  section?: PageSection;
  editable?: boolean;
  onFieldUpdate?: (id: string, field: string, value: string) => void;
  theme: TemplateTheme;
  pdfMode?: boolean;
}) {
  const { ref, visible: inView } = useSectionVisible(pdfMode);
  const data = (section?.data ?? {}) as {
    heading?: string;
    items?: { title: string; description: string }[];
  };
  const hFont = theme.headingFont;
  const hStyle: React.CSSProperties = hFont ? { fontFamily: hFont } : {};
  const items = data.items || [];

  return (
    <div ref={ref as React.LegacyRef<HTMLDivElement>} id="services" className="px-4 sm:px-6 py-12 sm:py-20" style={{ background: "#111" }}>
      <div className="mx-auto max-w-6xl">
        {/* Heading block */}
        <div className="flex items-end gap-6 mb-16">
          <div>
            <div
              className="text-[11px] font-black uppercase tracking-[0.4em] mb-3"
              style={{ color: "var(--color-secondary)" }}
            >
              — What We Offer
            </div>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, ease: SPRING }}
            >
              {section ? (
                <EditableText
                  value={data.heading || "SERVICES"}
                  field="heading"
                  sectionId={section.id}
                  editable={editable}
                  onFieldUpdate={onFieldUpdate}
                  className="text-3xl sm:text-5xl md:text-7xl font-black uppercase text-white"
                  as="h2"
                  style={hStyle}
                />
              ) : (
                <h2 className="text-3xl sm:text-5xl md:text-7xl font-black uppercase text-white" style={hStyle}>SERVICES</h2>
              )}
            </motion.div>
          </div>
          <div className="flex-1 hidden md:block h-1 mb-4" style={{ background: "var(--color-secondary)" }} />
        </div>

        {/* Service items — large numbered rows */}
        <div className="space-y-0">
          {items.map((svc, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.07, ease: SPRING }}
              className="group flex items-center gap-6 py-6 border-b-2 border-white/5 hover:border-[var(--color-secondary)] transition-colors cursor-pointer"
            >
              {/* Huge number */}
              <div
                className="shrink-0 text-7xl font-black tabular-nums leading-none"
                style={{
                  color: "var(--color-secondary)",
                  opacity: 0.2,
                  fontFamily: hFont,
                  minWidth: 80,
                  transition: "opacity 0.2s",
                }}
              >
                {String(i + 1).padStart(2, "0")}
              </div>

              <div className="flex-1">
                <h3
                  className="text-2xl font-black uppercase text-white group-hover:text-[var(--color-secondary)] transition-colors"
                  style={hStyle}
                >
                  {svc.title}
                </h3>
                <p className="text-sm text-gray-600 mt-1 uppercase tracking-wider">{svc.description}</p>
              </div>

              {/* Arrow */}
              <div
                className="shrink-0 w-10 h-10 flex items-center justify-center font-black text-xl opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ color: "var(--color-secondary)" }}
              >
                →
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Bold About ───────────────────────────────────────────────────────────────

function BoldAbout({ section, editable, onFieldUpdate, theme, pdfMode }: {
  section?: PageSection;
  editable?: boolean;
  onFieldUpdate?: (id: string, field: string, value: string) => void;
  theme: TemplateTheme;
  pdfMode?: boolean;
}) {
  const { ref, visible: inView } = useSectionVisible(pdfMode);
  const data = (section?.data ?? {}) as {
    heading?: string;
    body?: string;
    image?: string | null;
    stats?: { value: string; label: string }[];
  };
  const hFont = theme.headingFont;
  const hStyle: React.CSSProperties = hFont ? { fontFamily: hFont } : {};
  const stats = data.stats || [];

  return (
    <div id="about" ref={ref as React.LegacyRef<HTMLDivElement>} className="px-4 sm:px-6 py-12 sm:py-20 relative overflow-hidden" style={{ background: "#000" }}>
      {/* Background accent block */}
      <div
        className="absolute right-0 top-0 bottom-0 w-1/2 pointer-events-none"
        style={{
          background: data.image ? "transparent" : `var(--color-secondary)05`,
          clipPath: "polygon(15% 0, 100% 0, 100% 100%, 0% 100%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl grid md:grid-cols-2 gap-16 items-center">
        {/* Image */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5, ease: SPRING }}
          className="relative"
        >
          <div className="relative overflow-hidden" style={{ border: "3px solid var(--color-secondary)" }}>
            {data.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={data.image} alt="About" className="w-full h-96 object-cover" style={{ filter: "contrast(1.05)" }} />
            ) : (
              <div
                className="w-full h-96 flex items-center justify-center"
                style={{ background: "#111" }}
              >
                <span className="text-8xl font-black text-white/5" style={hStyle}>IMG</span>
              </div>
            )}
            <div
              className="absolute bottom-0 left-0 right-0 h-1"
              style={{ background: "var(--color-secondary)" }}
            />
          </div>
          {/* Corner decoration */}
          <div
            className="absolute -bottom-3 -right-3 w-12 h-12"
            style={{ background: "var(--color-secondary)", zIndex: -1 }}
          />
        </motion.div>

        {/* Text */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.15, ease: SPRING }}
        >
          <div
            className="text-[11px] font-black uppercase tracking-[0.4em] mb-4"
            style={{ color: "var(--color-secondary)" }}
          >
            — About Us
          </div>
          {section ? (
            <EditableText
              value={data.heading || "WE ARE THE BEST"}
              field="heading"
              sectionId={section.id}
              editable={editable}
              onFieldUpdate={onFieldUpdate}
              className="text-2xl sm:text-4xl md:text-6xl font-black uppercase text-white mb-6 leading-tight"
              as="h2"
              style={hStyle}
            />
          ) : (
            <h2 className="text-2xl sm:text-4xl md:text-6xl font-black uppercase text-white mb-6 leading-tight" style={hStyle}>WE ARE THE BEST</h2>
          )}
          {section ? (
            <EditableText
              value={data.body || "We don't do ordinary. Every session, every service, every result is crafted to exceed the highest expectations. That's our standard."}
              field="body"
              sectionId={section.id}
              editable={editable}
              onFieldUpdate={onFieldUpdate}
              className="text-base text-gray-500 uppercase tracking-wider leading-relaxed"
              as="p"
            />
          ) : (
            <p className="text-base text-gray-500 uppercase tracking-wider leading-relaxed">
              We don&apos;t do ordinary. Every service is crafted to exceed the highest expectations.
            </p>
          )}

          {stats.length > 0 && (
            <div className="mt-10 grid grid-cols-3 gap-0">
              {stats.slice(0, 3).map((stat, i) => (
                <div
                  key={i}
                  className="py-4 text-center border-r-2 last:border-r-0"
                  style={{ borderColor: "rgba(255,255,255,0.08)" }}
                >
                  <div
                    className="text-3xl font-black tabular-nums"
                    style={{ color: "var(--color-secondary)", fontFamily: hFont }}
                  >
                    {stat.value}
                  </div>
                  <div className="text-[10px] font-black uppercase tracking-[0.25em] text-gray-700 mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}

// ── Bold Testimonials ────────────────────────────────────────────────────────

function BoldTestimonials({ section, editable, onFieldUpdate, theme, pdfMode }: {
  section?: PageSection;
  editable?: boolean;
  onFieldUpdate?: (id: string, field: string, value: string) => void;
  theme: TemplateTheme;
  pdfMode?: boolean;
}) {
  const { ref, visible: inView } = useSectionVisible(pdfMode);
  const data = (section?.data ?? {}) as {
    heading?: string;
    items?: { name: string; text: string; rating: number }[];
  };
  const hFont = theme.headingFont;
  const hStyle: React.CSSProperties = hFont ? { fontFamily: hFont } : {};
  const items = data.items || [];

  return (
    <div ref={ref as React.LegacyRef<HTMLDivElement>} className="px-4 sm:px-6 py-12 sm:py-20" style={{ background: "#111" }}>
      <div className="mx-auto max-w-6xl">
        <div className="flex items-center gap-6 mb-14">
          <div className="h-1 w-16" style={{ background: "var(--color-secondary)" }} />
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.4 }}
          >
            {section ? (
              <EditableText
                value={data.heading || "RESULTS SPEAK"}
                field="heading"
                sectionId={section.id}
                editable={editable}
                onFieldUpdate={onFieldUpdate}
                className="text-2xl sm:text-4xl md:text-6xl font-black uppercase text-white"
                as="h2"
                style={hStyle}
              />
            ) : (
              <h2 className="text-2xl sm:text-4xl md:text-6xl font-black uppercase text-white" style={hStyle}>RESULTS SPEAK</h2>
            )}
          </motion.div>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {items.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.4, delay: i * 0.08, ease: SPRING }}
              className="relative p-6"
              style={{
                background: "#000",
                border: `2px solid rgba(255,255,255,0.06)`,
              }}
            >
              {/* Accent corner */}
              <div
                className="absolute top-0 left-0 w-8 h-8"
                style={{ background: "var(--color-secondary)", clipPath: "polygon(0 0, 100% 0, 0 100%)" }}
              />

              <div className="mt-4">
                <StarRating rating={t.rating} />
                <p className="mt-4 text-sm text-gray-400 uppercase tracking-wide leading-relaxed">
                  &ldquo;{t.text}&rdquo;
                </p>
                <div className="mt-5 pt-4" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                  <p
                    className="font-black text-sm uppercase tracking-widest"
                    style={{ color: "var(--color-secondary)" }}
                  >
                    — {t.name.toUpperCase()}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Bold Contact ─────────────────────────────────────────────────────────────

function BoldContact({ section, editable, onFieldUpdate, theme, pdfMode }: {
  section?: PageSection;
  editable?: boolean;
  onFieldUpdate?: (id: string, field: string, value: string) => void;
  theme: TemplateTheme;
  pdfMode?: boolean;
}) {
  const { ref, visible: inView } = useSectionVisible(pdfMode);
  const data = (section?.data ?? {}) as {
    heading?: string;
    phone?: string;
    email?: string;
    address?: string;
    hours?: string;
  };
  const hFont = theme.headingFont;
  const hStyle: React.CSSProperties = hFont ? { fontFamily: hFont } : {};

  return (
    <div id="contact" ref={ref as React.LegacyRef<HTMLDivElement>} className="px-4 sm:px-6 py-12 sm:py-20" style={{ background: "#000", borderTop: "3px solid var(--color-secondary)" }}>
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, ease: SPRING }}
          className="mb-14"
        >
          {section ? (
            <EditableText
              value={data.heading || "LET'S GO"}
              field="heading"
              sectionId={section.id}
              editable={editable}
              onFieldUpdate={onFieldUpdate}
              className="text-4xl sm:text-6xl md:text-9xl font-black uppercase text-white leading-none"
              as="h2"
              style={hStyle}
            />
          ) : (
            <h2 className="text-4xl sm:text-6xl md:text-9xl font-black uppercase text-white leading-none" style={hStyle}>
              LET&apos;S GO
            </h2>
          )}
          <div className="mt-3 h-2 w-32" style={{ background: "var(--color-secondary)" }} />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Info */}
          <div className="space-y-0">
            {[
              { label: "PHONE", value: data.phone },
              { label: "EMAIL", value: data.email },
              { label: "ADDRESS", value: data.address },
              { label: "HOURS", value: data.hours },
            ].filter(item => item.value).map((item) => (
              <div
                key={item.label}
                className="py-5 border-b-2"
                style={{ borderColor: "rgba(255,255,255,0.06)" }}
              >
                <div
                  className="text-[10px] font-black uppercase tracking-[0.4em] mb-1"
                  style={{ color: "var(--color-secondary)" }}
                >
                  {item.label}
                </div>
                <p className="text-lg font-bold text-white uppercase tracking-wide">{item.value}</p>
              </div>
            ))}
          </div>

          {/* Form */}
          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            {["YOUR NAME", "EMAIL ADDRESS", "PHONE NUMBER"].map((label) => (
              <div key={label}>
                <input
                  type="text"
                  className="w-full px-0 py-3 text-sm font-bold uppercase tracking-widest text-white bg-transparent border-b-2 outline-none transition-colors placeholder-gray-700"
                  placeholder={label}
                  style={{ borderColor: "rgba(255,255,255,0.15)" }}
                  onFocus={(e) => { e.currentTarget.style.borderColor = "var(--color-secondary)"; }}
                  onBlur={(e) => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.15)"; }}
                />
              </div>
            ))}
            <div>
              <textarea
                rows={3}
                className="w-full px-0 py-3 text-sm font-bold uppercase tracking-widest text-white bg-transparent border-b-2 outline-none transition-colors placeholder-gray-700 resize-none"
                placeholder="MESSAGE"
                style={{ borderColor: "rgba(255,255,255,0.15)" }}
              />
            </div>
            <button
              type="submit"
              className="w-full py-4 text-black font-black text-sm uppercase tracking-[0.3em] hover:opacity-90 transition-opacity"
              style={{ background: "var(--color-secondary)" }}
            >
              Send It →
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

// ── Bold Footer ──────────────────────────────────────────────────────────────

function BoldFooter({ section, editable, onFieldUpdate, theme }: {
  section?: PageSection;
  editable?: boolean;
  onFieldUpdate?: (id: string, field: string, value: string) => void;
  theme: TemplateTheme;
}) {
  const data = (section?.data ?? {}) as {
    businessName?: string;
    copyright?: string;
  };
  const hFont = theme.headingFont;
  const hStyle: React.CSSProperties = hFont ? { fontFamily: hFont } : {};

  return (
    <footer className="px-6 py-6" style={{ background: "#000", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
      <div className="mx-auto max-w-6xl flex items-center justify-between">
        {section ? (
          <EditableText
            value={data.businessName || "BRAND"}
            field="businessName"
            sectionId={section.id}
            editable={editable}
            onFieldUpdate={onFieldUpdate}
            className="text-xl font-black uppercase tracking-[0.2em] text-white"
            as="span"
            style={hStyle}
          />
        ) : (
          <span className="text-xl font-black uppercase tracking-[0.2em] text-white" style={hStyle}>BRAND</span>
        )}
        <p className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-700">
          {data.copyright || `© ${new Date().getFullYear()}`}
        </p>
      </div>
    </footer>
  );
}

// ── Main Export ──────────────────────────────────────────────────────────────

export function TemplateBold({ sections, settings, theme, editable, pdfMode, onFieldUpdate }: TemplateProps) {
  const find = (type: string) => sections.find((s) => s.visible && s.type === type);

  useEffect(() => {
    if (!theme.fontUrl) return;
    const id = `gfont-bold-${theme.templateId}`;
    if (document.getElementById(id)) return;
    const link = document.createElement("link");
    link.id = id;
    link.rel = "stylesheet";
    link.href = theme.fontUrl;
    document.head.appendChild(link);
  }, [theme.fontUrl, theme.templateId]);

  const cssVars = {
    "--color-primary": settings.primaryColor,
    "--color-secondary": settings.secondaryColor,
    "--color-background": "#000",
  } as React.CSSProperties;

  const shared = { editable, onFieldUpdate, theme, pdfMode };

  return (
    <div style={{ ...cssVars, fontFamily: theme.fontFamily || "sans-serif" }} className="bg-black text-white">
      <BoldHeader section={find("header")} {...shared} />
      <BoldHero section={find("hero")} {...shared} />
      <BoldServices section={find("services")} {...shared} />
      <BoldAbout section={find("about")} {...shared} />
      <BoldTestimonials section={find("testimonials")} {...shared} />
      {find("map") && (
        <MapSection section={find("map")!} theme={theme} editable={editable} pdfMode={pdfMode} onFieldUpdate={onFieldUpdate} />
      )}
      <BoldContact section={find("contact")} {...shared} />
      <BoldFooter section={find("footer")} {...shared} />
    </div>
  );
}
