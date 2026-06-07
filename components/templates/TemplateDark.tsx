"use client";

/**
 * TemplateDark — dark luxury / nightlife / high-tech aesthetic
 * Used for: theme.dark === true && theme.animVariant !== "explosive"
 *
 * Visual DNA:
 * - Deep #070710 base throughout
 * - Radial gradient spotlight on hero text
 * - Neon/glowing primary color accents
 * - Services: numbered dark list with glowing line separators
 * - Testimonials: dark wall of quotes
 * - Glass morphism elements
 * - Flowing vertical layout — no boxy cards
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

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

// ── Dark Header ──────────────────────────────────────────────────────────────

function DarkHeader({ section, editable, onFieldUpdate, theme }: {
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
      style={{
        background: "rgba(7,7,16,0.85)",
        backdropFilter: "blur(24px)",
        borderBottom: "1px solid rgba(255,255,255,0.04)",
      }}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between">
        <div className="flex items-center gap-3">
          {data.logo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={data.logo} alt="Logo" className="h-9 w-9 rounded-full object-cover" />
          ) : (
            <div
              className="h-8 w-8 rounded-lg flex items-center justify-center text-xs font-bold text-white"
              style={{ background: "linear-gradient(135deg, var(--color-primary), var(--color-secondary))" }}
            >
              {(data.businessName || "B").charAt(0).toUpperCase()}
            </div>
          )}
          {section ? (
            <EditableText
              value={data.businessName || "Brand"}
              field="businessName"
              sectionId={section.id}
              editable={editable}
              onFieldUpdate={onFieldUpdate}
              className="text-base font-bold text-white"
              as="span"
              style={hStyle}
            />
          ) : (
            <span className="text-base font-bold text-white" style={hStyle}>Brand</span>
          )}
        </div>
        {data.ctaText && (
          <a
            href={data.ctaPhone ? `tel:${data.ctaPhone}` : "#contact"}
            className="px-5 py-2 text-sm font-semibold rounded-full text-white border transition-all hover:opacity-80"
            style={{
              borderColor: "var(--color-primary)",
              background: "rgba(255,255,255,0.04)",
            }}
          >
            {data.ctaText}
          </a>
        )}
      </div>
    </header>
  );
}

// ── Dark Hero ────────────────────────────────────────────────────────────────

function DarkHero({ section, editable, onFieldUpdate, theme, pdfMode }: {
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
  const heroBg = data.backgroundImage || data.image;
  const hFont = theme.headingFont;
  const hStyle: React.CSSProperties = hFont ? { fontFamily: hFont } : {};

  return (
    <div
      ref={ref as React.LegacyRef<HTMLDivElement>}
      className="relative min-h-[85vh] sm:min-h-[92vh] flex items-center overflow-hidden"
      style={{ background: "#070710" }}
    >
      {/* Background image with overlay */}
      {heroBg && (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={heroBg}
            alt=""
            className="absolute inset-0 w-full h-full object-cover"
            style={{ opacity: 0.25 }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to right, #070710 35%, rgba(7,7,16,0.6) 100%), linear-gradient(to top, #070710 0%, transparent 60%)",
            }}
          />
        </>
      )}

      {/* Radial spotlight effect */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse 70% 60% at 30% 50%, var(--color-primary)12 0%, transparent 70%)`,
        }}
      />

      {/* Horizontal glowing line */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background: `linear-gradient(90deg, transparent, var(--color-primary)60, transparent)`,
        }}
      />

      <div className="relative z-10 w-full px-4 sm:px-6 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, ease: EASE }}
            className="max-w-3xl"
          >
            {/* Label */}
            <div className="flex items-center gap-3 mb-6">
              <div
                className="h-px w-12"
                style={{ background: "var(--color-primary)" }}
              />
              <span
                className="text-[10px] font-bold uppercase tracking-[0.3em]"
                style={{ color: "var(--color-primary)" }}
              >
                Premium Service
              </span>
            </div>

            {/* Headline */}
            {section ? (
              <EditableText
                value={data.headline || "Crafted for Those Who Demand Excellence"}
                field="headline"
                sectionId={section.id}
                editable={editable}
                onFieldUpdate={onFieldUpdate}
                className="text-4xl sm:text-5xl md:text-7xl font-bold text-white leading-[1.06]"
                as="h1"
                style={hStyle}
              />
            ) : (
              <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-white leading-[1.06]" style={hStyle}>
                Crafted for Those Who Demand Excellence
              </h1>
            )}

            {/* Subheadline */}
            {section ? (
              <EditableText
                value={data.subheadline || "Experience a new standard of quality. We combine innovation with luxury to deliver results that exceed expectations."}
                field="subheadline"
                sectionId={section.id}
                editable={editable}
                onFieldUpdate={onFieldUpdate}
                className="mt-6 text-lg text-gray-400 leading-relaxed max-w-xl"
                as="p"
              />
            ) : (
              <p className="mt-6 text-lg text-gray-400 leading-relaxed max-w-xl">
                Experience a new standard of quality. We combine innovation with luxury to deliver results that exceed expectations.
              </p>
            )}

            {/* CTAs */}
            <div className="mt-10 flex flex-wrap gap-4">
              {data.ctaText && (
                <a
                  href={data.phone ? `tel:${data.phone}` : "#contact"}
                  className="inline-flex items-center gap-2 px-7 py-3 rounded-full font-semibold text-sm text-white transition-all hover:opacity-90"
                  style={{
                    background: `linear-gradient(135deg, var(--color-primary), var(--color-secondary))`,
                  }}
                >
                  {data.ctaText} →
                </a>
              )}
              {data.ctaText2 && (
                <a
                  href="#about"
                  className="inline-flex items-center gap-2 px-7 py-3 rounded-full text-sm text-gray-300 border transition-all hover:border-white hover:text-white"
                  style={{ borderColor: "rgba(255,255,255,0.15)" }}
                >
                  {data.ctaText2}
                </a>
              )}
            </div>
          </motion.div>

          {/* Floating stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3, ease: EASE }}
            className="mt-20 flex flex-wrap gap-6"
          >
            {[
              { num: "500+", label: "Clients" },
              { num: "15+", label: "Years" },
              { num: "98%", label: "Satisfaction" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="px-6 py-4 rounded-xl"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.06)",
                  backdropFilter: "blur(10px)",
                }}
              >
                <div className="text-2xl font-bold text-white" style={hStyle}>{stat.num}</div>
                <div className="text-[10px] font-medium uppercase tracking-widest text-gray-500 mt-0.5">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        style={{ background: "linear-gradient(to bottom, transparent, #070710)" }}
      />
    </div>
  );
}

// ── Dark Services ────────────────────────────────────────────────────────────

function DarkServices({ section, editable, onFieldUpdate, theme, pdfMode }: {
  section?: PageSection;
  editable?: boolean;
  onFieldUpdate?: (id: string, field: string, value: string) => void;
  theme: TemplateTheme;
  pdfMode?: boolean;
}) {
  const { ref, visible: inView } = useSectionVisible(pdfMode);
  const data = (section?.data ?? {}) as {
    heading?: string;
    items?: { title: string; description: string; icon?: string }[];
  };
  const hFont = theme.headingFont;
  const hStyle: React.CSSProperties = hFont ? { fontFamily: hFont } : {};
  const items = data.items || [];

  return (
    <div
      ref={ref as React.LegacyRef<HTMLDivElement>}
      id="services"
      className="px-6 py-24"
      style={{ background: "#0a0a16" }}
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="h-px w-10" style={{ background: "var(--color-primary)" }} />
            <span className="text-[10px] font-bold uppercase tracking-[0.3em]" style={{ color: "var(--color-primary)" }}>
              Services
            </span>
          </div>
          {section ? (
            <EditableText
              value={data.heading || "What We Do"}
              field="heading"
              sectionId={section.id}
              editable={editable}
              onFieldUpdate={onFieldUpdate}
              className="text-3xl sm:text-4xl md:text-5xl font-bold text-white"
              as="h2"
              style={hStyle}
            />
          ) : (
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white" style={hStyle}>What We Do</h2>
          )}
        </motion.div>

        <div>
          {items.map((svc, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -24 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1, ease: EASE }}
              className="group flex gap-8 py-8 relative"
              style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}
            >
              {/* Glowing number */}
              <div
                className="shrink-0 text-5xl font-bold tabular-nums transition-all duration-300 group-hover:opacity-80"
                style={{
                  color: "var(--color-primary)",
                  opacity: 0.25,
                  fontFamily: hFont,
                  minWidth: 52,
                  textShadow: `0 0 24px var(--color-primary)`,
                }}
              >
                {String(i + 1).padStart(2, "0")}
              </div>

              <div className="flex-1">
                <h3
                  className="text-xl font-bold text-white mb-2 transition-all group-hover:text-[var(--color-primary)]"
                  style={hStyle}
                >
                  {svc.title}
                </h3>
                <p className="text-gray-500 leading-relaxed text-base">{svc.description}</p>
              </div>

              {/* Hover accent line */}
              <div
                className="absolute left-0 top-0 h-px w-0 group-hover:w-full transition-all duration-500"
                style={{ background: `linear-gradient(90deg, var(--color-primary)80, transparent)` }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Dark About ───────────────────────────────────────────────────────────────

function DarkAbout({ section, editable, onFieldUpdate, theme, pdfMode }: {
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
    <div
      id="about"
      ref={ref as React.LegacyRef<HTMLDivElement>}
      className="px-6 py-24"
      style={{ background: "linear-gradient(180deg, #0a0a16 0%, #070710 100%)" }}
    >
      <div className="mx-auto max-w-6xl grid md:grid-cols-2 gap-16 items-center">
        {/* Text */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="h-px w-10" style={{ background: "var(--color-primary)" }} />
            <span className="text-[10px] font-bold uppercase tracking-[0.3em]" style={{ color: "var(--color-primary)" }}>
              Our Story
            </span>
          </div>
          {section ? (
            <EditableText
              value={data.heading || "About Us"}
              field="heading"
              sectionId={section.id}
              editable={editable}
              onFieldUpdate={onFieldUpdate}
              className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6"
              as="h2"
              style={hStyle}
            />
          ) : (
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6" style={hStyle}>About Us</h2>
          )}
          {section ? (
            <EditableText
              value={data.body || "We are a team of dedicated professionals committed to delivering extraordinary results. Our approach combines cutting-edge methodology with deep industry expertise."}
              field="body"
              sectionId={section.id}
              editable={editable}
              onFieldUpdate={onFieldUpdate}
              className="text-lg text-gray-400 leading-relaxed"
              as="p"
            />
          ) : (
            <p className="text-lg text-gray-400 leading-relaxed">
              We are a team of dedicated professionals committed to delivering extraordinary results.
            </p>
          )}

          {stats.length > 0 && (
            <div className="mt-10 grid grid-cols-3 gap-4">
              {stats.slice(0, 3).map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 16 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
                  className="text-center py-4 rounded-xl"
                  style={{
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(255,255,255,0.06)",
                  }}
                >
                  <div className="text-2xl font-bold text-white" style={{ ...hStyle, color: "var(--color-primary)" }}>
                    {stat.value}
                  </div>
                  <div className="text-[10px] font-medium uppercase tracking-wider text-gray-600 mt-1">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>

        {/* Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2, ease: EASE }}
        >
          <div
            className="relative overflow-hidden rounded-2xl"
            style={{ border: "1px solid rgba(255,255,255,0.08)" }}
          >
            {data.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={data.image} alt="About" className="w-full h-96 object-cover" style={{ opacity: 0.85 }} />
            ) : (
              <div
                className="w-full h-96"
                style={{ background: "linear-gradient(135deg, var(--color-primary)15, var(--color-secondary)10)" }}
              />
            )}
            {/* Gradient overlay */}
            <div
              className="absolute inset-0"
              style={{
                background: "linear-gradient(135deg, var(--color-primary)08, transparent 60%)",
              }}
            />
          </div>
        </motion.div>
      </div>
    </div>
  );
}

// ── Dark Testimonials ────────────────────────────────────────────────────────

function DarkTestimonials({ section, editable, onFieldUpdate, theme, pdfMode }: {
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
    <div ref={ref as React.LegacyRef<HTMLDivElement>} className="px-4 sm:px-6 py-14 sm:py-24" style={{ background: "#070710" }}>
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-px flex-1 max-w-24" style={{ background: "var(--color-primary)40" }} />
            <span className="text-[10px] font-bold uppercase tracking-[0.3em]" style={{ color: "var(--color-primary)" }}>
              Testimonials
            </span>
            <div className="h-px flex-1 max-w-24" style={{ background: "var(--color-primary)40" }} />
          </div>
          {section ? (
            <EditableText
              value={data.heading || "What Clients Say"}
              field="heading"
              sectionId={section.id}
              editable={editable}
              onFieldUpdate={onFieldUpdate}
              className="text-3xl sm:text-4xl md:text-5xl font-bold text-white"
              as="h2"
              style={hStyle}
            />
          ) : (
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white" style={hStyle}>What Clients Say</h2>
          )}
        </motion.div>

        <div className="space-y-5">
          {items.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -28 : 28 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.65, delay: i * 0.12, ease: EASE }}
              className="relative p-8 rounded-2xl overflow-hidden group"
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.06)",
              }}
            >
              {/* Decorative large quote */}
              <div
                className="absolute top-2 right-6 text-8xl font-bold leading-none select-none pointer-events-none"
                style={{ color: "var(--color-primary)", opacity: 0.1, fontFamily: hFont }}
              >
                &ldquo;
              </div>
              {/* Hover glow */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{ background: `radial-gradient(ellipse at left center, var(--color-primary)05, transparent 70%)` }}
              />

              <div className="relative z-10">
                <StarRating rating={t.rating} />
                <p className="mt-4 text-base text-gray-400 italic leading-relaxed">&ldquo;{t.text}&rdquo;</p>
                <div className="mt-5 flex items-center gap-3">
                  <div
                    className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0"
                    style={{ background: "linear-gradient(135deg, var(--color-primary), var(--color-secondary))" }}
                  >
                    {t.name.charAt(0).toUpperCase()}
                  </div>
                  <p className="font-semibold text-white text-sm">{t.name}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Dark Contact ─────────────────────────────────────────────────────────────

function DarkContact({ section, editable, onFieldUpdate, theme, pdfMode }: {
  section?: PageSection;
  editable?: boolean;
  onFieldUpdate?: (id: string, field: string, value: string) => void;
  theme: TemplateTheme;
  pdfMode?: boolean;
}) {
  const { ref, visible: inView } = useSectionVisible(pdfMode);
  const data = (section?.data ?? {}) as {
    heading?: string;
    subheading?: string;
    phone?: string;
    email?: string;
    address?: string;
    hours?: string;
  };
  const hFont = theme.headingFont;
  const hStyle: React.CSSProperties = hFont ? { fontFamily: hFont } : {};

  return (
    <div id="contact" ref={ref as React.LegacyRef<HTMLDivElement>} className="px-4 sm:px-6 py-14 sm:py-24 relative overflow-hidden" style={{ background: "#0a0a16" }}>
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse 60% 40% at 80% 50%, var(--color-primary)08, transparent)`,
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          {section ? (
            <EditableText
              value={data.heading || "Let's Work Together"}
              field="heading"
              sectionId={section.id}
              editable={editable}
              onFieldUpdate={onFieldUpdate}
              className="text-3xl sm:text-4xl md:text-5xl font-bold text-white"
              as="h2"
              style={hStyle}
            />
          ) : (
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white" style={hStyle}>Let&apos;s Work Together</h2>
          )}
          {data.subheading && (
            <p className="mt-4 text-gray-500 text-base">{data.subheading}</p>
          )}
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: EASE }}
            className="space-y-6"
          >
            {[
              { label: "Phone", value: data.phone },
              { label: "Email", value: data.email },
              { label: "Address", value: data.address },
              { label: "Hours", value: data.hours },
            ].filter((item) => item.value).map((item) => (
              <div
                key={item.label}
                className="flex items-start gap-4 p-4 rounded-xl"
                style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.05)" }}
              >
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 text-[10px] font-bold uppercase text-white"
                  style={{ background: "var(--color-primary)20", color: "var(--color-primary)" }}
                >
                  {item.label[0]}
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-gray-600">{item.label}</p>
                  <p className="text-white text-sm mt-0.5">{item.value}</p>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15, ease: EASE }}
          >
            <form
              className="p-8 rounded-2xl space-y-5"
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.06)",
                backdropFilter: "blur(10px)",
              }}
              onSubmit={(e) => e.preventDefault()}
            >
              {["Your Name", "Email Address", "Phone Number"].map((label) => (
                <div key={label}>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-600 mb-1.5">{label}</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 rounded-lg text-sm text-white bg-white/5 border border-white/8 outline-none focus:border-[var(--color-primary)] transition-colors placeholder-gray-700"
                    placeholder={`Enter ${label.toLowerCase()}`}
                  />
                </div>
              ))}
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-600 mb-1.5">Message</label>
                <textarea
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg text-sm text-white bg-white/5 border border-white/8 outline-none focus:border-[var(--color-primary)] transition-colors placeholder-gray-700 resize-none"
                  placeholder="Tell us about your project..."
                />
              </div>
              <button
                type="submit"
                className="w-full py-3 rounded-lg text-sm font-semibold text-white transition-all hover:opacity-90"
                style={{ background: `linear-gradient(135deg, var(--color-primary), var(--color-secondary))` }}
              >
                Send Message
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

// ── Dark Footer ──────────────────────────────────────────────────────────────

function DarkFooter({ section, editable, onFieldUpdate, theme }: {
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
    <footer
      className="px-6 py-8"
      style={{
        background: "#070710",
        borderTop: "1px solid rgba(255,255,255,0.04)",
      }}
    >
      <div className="mx-auto max-w-6xl flex flex-col md:flex-row items-center justify-between gap-4">
        {section ? (
          <EditableText
            value={data.businessName || "Your Brand"}
            field="businessName"
            sectionId={section.id}
            editable={editable}
            onFieldUpdate={onFieldUpdate}
            className="text-lg font-bold text-white"
            as="span"
            style={hStyle}
          />
        ) : (
          <span className="text-lg font-bold text-white" style={hStyle}>Your Brand</span>
        )}
        <p className="text-xs text-gray-700">
          {data.copyright || `© ${new Date().getFullYear()} All rights reserved`}
        </p>
        <div className="h-px w-24" style={{ background: "linear-gradient(90deg, var(--color-primary)40, transparent)" }} />
      </div>
    </footer>
  );
}

// ── Main Export ──────────────────────────────────────────────────────────────

export function TemplateDark({ sections, settings, theme, editable, pdfMode, onFieldUpdate }: TemplateProps) {
  const find = (type: string) => sections.find((s) => s.visible && s.type === type);

  useEffect(() => {
    if (!theme.fontUrl) return;
    const id = `gfont-dark-${theme.templateId}`;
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
    "--color-background": "#070710",
  } as React.CSSProperties;

  const shared = { editable, onFieldUpdate, theme, pdfMode };

  return (
    <div style={{ ...cssVars, fontFamily: theme.fontFamily || "sans-serif" }} className="bg-[#070710] text-gray-100">
      <DarkHeader section={find("header")} {...shared} />
      <DarkHero section={find("hero")} {...shared} />
      <DarkServices section={find("services")} {...shared} />
      <DarkAbout section={find("about")} {...shared} />
      <DarkTestimonials section={find("testimonials")} {...shared} />
      {find("map") && (
        <MapSection section={find("map")!} theme={theme} editable={editable} pdfMode={pdfMode} onFieldUpdate={onFieldUpdate} />
      )}
      <DarkContact section={find("contact")} {...shared} />
      <DarkFooter section={find("footer")} {...shared} />
    </div>
  );
}
