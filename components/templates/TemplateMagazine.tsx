"use client";

/**
 * TemplateMagazine — editorial print-inspired layout
 * Used for heroLayout === "magazine" templates
 *
 * Visual DNA:
 * - Newspaper/magazine masthead with horizontal rules
 * - Oversized serif headlines (Playfair / Cormorant style)
 * - Column-based editorial layouts
 * - No rounded corners, no floating shadows
 * - Flat ink-on-paper aesthetic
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

// ── Sub-components ──────────────────────────────────────────────────────────

function HRule({ thick }: { thick?: boolean }) {
  return (
    <div className="w-full">
      <div className="h-[3px] bg-gray-900" />
      {thick && <div className="h-px bg-gray-900 mt-[3px]" />}
    </div>
  );
}

function MagazineHeader({ section, editable, onFieldUpdate, hFont }: {
  section?: PageSection;
  editable?: boolean;
  onFieldUpdate?: (id: string, field: string, value: string) => void;
  hFont?: string;
}) {
  const data = (section?.data ?? {}) as {
    businessName?: string;
    tagline?: string;
    ctaText?: string;
    ctaPhone?: string;
    logo?: string | null;
  };
  const hStyle: React.CSSProperties = hFont ? { fontFamily: hFont } : {};
  const today = new Date().toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" });

  return (
    <header className="bg-white px-4 sm:px-6 pt-4 sm:pt-6 pb-0">
      <div className="mx-auto max-w-6xl">
        {/* Top bar */}
        <div className="flex items-center justify-between pb-2 text-[10px] tracking-widest uppercase text-gray-500 font-medium">
          <span>{today}</span>
          {data.ctaText && (
            <a
              href={data.ctaPhone ? `tel:${data.ctaPhone}` : "#contact"}
              className="px-4 py-1 text-white text-[10px] font-bold uppercase tracking-widest"
              style={{ background: "var(--color-primary)" }}
            >
              {data.ctaText}
            </a>
          )}
        </div>
        <HRule thick />
        <div className="py-6 text-center">
          <div className="flex items-center justify-center gap-4">
            {data.logo && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={data.logo} alt="Logo" className="h-10 w-10 object-cover" />
            )}
            {section ? (
              <EditableText
                value={data.businessName || "THE BUSINESS"}
                field="businessName"
                sectionId={section.id}
                editable={editable}
                onFieldUpdate={onFieldUpdate}
                className="text-2xl sm:text-4xl md:text-5xl lg:text-7xl font-black tracking-tight text-gray-900 uppercase"
                as="h1"
                style={{ ...hStyle, letterSpacing: "-0.03em" }}
              />
            ) : (
              <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-7xl font-black tracking-tight text-gray-900 uppercase" style={hStyle}>
                THE BUSINESS
              </h1>
            )}
          </div>
          {data.tagline && section && (
            <EditableText
              value={data.tagline}
              field="tagline"
              sectionId={section.id}
              editable={editable}
              onFieldUpdate={onFieldUpdate}
              className="mt-2 text-xs tracking-[0.25em] uppercase text-gray-500"
              as="p"
            />
          )}
        </div>
        <HRule />
      </div>
    </header>
  );
}

function MagazineHero({ section, editable, onFieldUpdate, theme, pdfMode }: {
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
    phone?: string;
  };
  const hFont = theme.headingFont;
  const hStyle: React.CSSProperties = hFont ? { fontFamily: hFont } : {};

  return (
    <div ref={ref as React.LegacyRef<HTMLDivElement>} className="bg-white px-4 sm:px-6 py-10 sm:py-12">
      <div className="mx-auto max-w-6xl">
        {/* Magazine grid: wide left text + right image column */}
        <div className="grid md:grid-cols-[1fr_380px] gap-8 md:gap-10 items-start">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: EASE }}
          >
            {/* Category label */}
            <div className="mb-4 flex items-center gap-3">
              <div className="h-px flex-1 bg-gray-900" />
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-gray-900 px-2">
                Featured
              </span>
              <div className="h-px flex-1 bg-gray-900" />
            </div>

            {/* Giant headline */}
            {section ? (
              <EditableText
                value={data.headline || "Exceptional Service You Deserve"}
                field="headline"
                sectionId={section.id}
                editable={editable}
                onFieldUpdate={onFieldUpdate}
                className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-[1.05] text-gray-900"
                as="h2"
                style={{ ...hStyle, letterSpacing: "-0.02em" }}
              />
            ) : (
              <h2 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-[1.05] text-gray-900" style={hStyle}>
                Exceptional Service You Deserve
              </h2>
            )}

            {/* Intro / deck */}
            <div className="mt-6 border-l-4 border-gray-900 pl-4">
              {section ? (
                <EditableText
                  value={data.subheadline || "Trusted by thousands. Driven by results. We deliver excellence in every engagement."}
                  field="subheadline"
                  sectionId={section.id}
                  editable={editable}
                  onFieldUpdate={onFieldUpdate}
                  className="text-lg italic text-gray-600 leading-relaxed"
                  as="p"
                />
              ) : (
                <p className="text-lg italic text-gray-600 leading-relaxed">
                  Trusted by thousands. Driven by results. We deliver excellence in every engagement.
                </p>
              )}
            </div>

            {/* CTA buttons */}
            <div className="mt-8 flex flex-wrap gap-3">
              {data.ctaText && (
                <a
                  href={data.phone ? `tel:${data.phone}` : "#contact"}
                  className="inline-block px-8 py-3 text-white font-bold uppercase text-sm tracking-widest"
                  style={{ background: "var(--color-primary)" }}
                >
                  {data.ctaText}
                </a>
              )}
              {data.ctaText2 && (
                <a
                  href="#about"
                  className="inline-block px-8 py-3 text-gray-900 font-bold uppercase text-sm tracking-widest border-2 border-gray-900"
                >
                  {data.ctaText2}
                </a>
              )}
            </div>

            {/* Publication stats */}
            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-gray-200 pt-6">
              {[
                { num: "500+", label: "Clients Served" },
                { num: "15+", label: "Years Experience" },
                { num: "98%", label: "Satisfaction Rate" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="text-2xl font-black text-gray-900" style={hStyle}>{stat.num}</div>
                  <div className="mt-0.5 text-[10px] font-medium uppercase tracking-wider text-gray-500">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: editorial image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.15, ease: EASE }}
          >
            <div className="relative">
              {/* Heavy border frame */}
              <div className="border-4 border-gray-900 overflow-hidden">
                {data.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={data.image} alt="Hero" className="w-full h-[460px] object-cover" />
                ) : (
                  <div
                    className="w-full h-[460px]"
                    style={{ background: "linear-gradient(135deg, var(--color-primary)30, var(--color-secondary)30)" }}
                  >
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-6xl font-black text-gray-300 uppercase tracking-widest" style={hStyle}>
                        Photo
                      </span>
                    </div>
                  </div>
                )}
              </div>
              {/* Caption */}
              <div className="mt-2 flex items-center gap-2">
                <div className="h-px flex-1 bg-gray-300" />
                <p className="text-[10px] uppercase tracking-[0.2em] text-gray-500">Our Story</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

function MagazineServices({ section, editable, onFieldUpdate, theme, pdfMode }: {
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
    <div ref={ref as React.LegacyRef<HTMLDivElement>} className="bg-gray-50 px-4 sm:px-6 py-10 sm:py-16">
      <div className="mx-auto max-w-6xl">
        <HRule thick />
        <div className="py-10">
          {/* Section label */}
          <div className="mb-8 flex items-baseline gap-6">
            <div
              className="shrink-0 text-[10px] font-bold uppercase tracking-[0.3em] px-3 py-1 text-white"
              style={{ background: "var(--color-primary)" }}
            >
              Services
            </div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6 }}
            >
              {section ? (
                <EditableText
                  value={data.heading || "What We Offer"}
                  field="heading"
                  sectionId={section.id}
                  editable={editable}
                  onFieldUpdate={onFieldUpdate}
                  className="text-2xl sm:text-3xl md:text-5xl font-black text-gray-900"
                  as="h2"
                  style={hStyle}
                />
              ) : (
                <h2 className="text-2xl sm:text-3xl md:text-5xl font-black text-gray-900" style={hStyle}>What We Offer</h2>
              )}
            </motion.div>
          </div>

          {/* Two-column numbered list */}
          <div className="grid md:grid-cols-2 gap-0">
            {items.map((svc, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.55, delay: i * 0.08, ease: EASE }}
                className="flex gap-5 py-6 border-b border-gray-300"
              >
                <span
                  className="shrink-0 text-5xl font-black leading-none tabular-nums opacity-20 text-gray-900"
                  style={hStyle}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-1" style={hStyle}>{svc.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{svc.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
        <HRule />
      </div>
    </div>
  );
}

function MagazineAbout({ section, editable, onFieldUpdate, theme, pdfMode }: {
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
    <div id="about" ref={ref as React.LegacyRef<HTMLDivElement>} className="bg-white px-4 sm:px-6 py-10 sm:py-16">
      <div className="mx-auto max-w-6xl">
        <div className="grid md:grid-cols-[300px_1fr] gap-8 md:gap-12 items-start">
          {/* Left: image */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <div className="border-2 border-gray-900 overflow-hidden">
              {data.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={data.image} alt="About" className="w-full h-80 object-cover" />
              ) : (
                <div
                  className="w-full h-80"
                  style={{ background: "linear-gradient(135deg, var(--color-primary)20, var(--color-secondary)20)" }}
                />
              )}
            </div>
            {/* Stats row */}
            {stats.length > 0 && (
              <div className="mt-4 grid grid-cols-2 gap-2">
                {stats.slice(0, 4).map((stat, i) => (
                  <div key={i} className="border border-gray-300 p-3">
                    <div className="text-xl font-black text-gray-900" style={hStyle}>{stat.value}</div>
                    <div className="text-[10px] uppercase tracking-wider text-gray-500 mt-0.5">{stat.label}</div>
                  </div>
                ))}
              </div>
            )}
          </motion.div>

          {/* Right: text */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15, ease: EASE }}
          >
            <div className="mb-2 text-[10px] font-bold uppercase tracking-[0.3em] text-gray-500">Our Story</div>
            {section ? (
              <EditableText
                value={data.heading || "About Us"}
                field="heading"
                sectionId={section.id}
                editable={editable}
                onFieldUpdate={onFieldUpdate}
                className="text-2xl sm:text-3xl md:text-5xl font-black text-gray-900 mb-6"
                as="h2"
                style={hStyle}
              />
            ) : (
              <h2 className="text-2xl sm:text-3xl md:text-5xl font-black text-gray-900 mb-6" style={hStyle}>About Us</h2>
            )}

            {/* Decorative drop cap area */}
            <div className="text-6xl font-black float-left mr-2 leading-none text-gray-900" style={hStyle}>
              &ldquo;
            </div>
            {section ? (
              <EditableText
                value={data.body || "We believe in doing things the right way. Our commitment to excellence has made us one of the most trusted names in the industry."}
                field="body"
                sectionId={section.id}
                editable={editable}
                onFieldUpdate={onFieldUpdate}
                className="text-lg italic text-gray-700 leading-relaxed clear-left"
                as="p"
              />
            ) : (
              <p className="text-lg italic text-gray-700 leading-relaxed clear-left">
                We believe in doing things the right way. Our commitment to excellence has made us one of the most trusted names in the industry.
              </p>
            )}

            <div className="mt-6 border-t border-gray-200 pt-4">
              <a
                href="#contact"
                className="inline-block px-8 py-3 text-white font-bold uppercase text-sm tracking-widest"
                style={{ background: "var(--color-primary)" }}
              >
                Work With Us →
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

function MagazineTestimonials({ section, editable, onFieldUpdate, theme, pdfMode }: {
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
    <div ref={ref as React.LegacyRef<HTMLDivElement>} className="bg-gray-900 px-4 sm:px-6 py-10 sm:py-16 text-white">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-baseline gap-4 mb-10">
          <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-gray-400 shrink-0">
            The Verdict
          </div>
          <div className="h-px flex-1 bg-gray-700" />
          {section ? (
            <EditableText
              value={data.heading || "What Clients Say"}
              field="heading"
              sectionId={section.id}
              editable={editable}
              onFieldUpdate={onFieldUpdate}
              className="text-3xl md:text-4xl font-black text-white shrink-0"
              as="h2"
              style={hStyle}
            />
          ) : (
            <h2 className="text-3xl md:text-4xl font-black text-white shrink-0" style={hStyle}>What Clients Say</h2>
          )}
        </div>

        <div className="grid md:grid-cols-3 gap-0">
          {items.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1, ease: EASE }}
              className="p-6 border-l border-gray-700 first:border-l-0"
            >
              {/* Giant quote */}
              <div className="text-6xl font-black leading-none mb-4" style={{ color: "var(--color-primary)", fontFamily: hFont }}>
                &ldquo;
              </div>
              <StarRating rating={t.rating} />
              <p className="mt-3 text-base italic text-gray-300 leading-relaxed">&ldquo;{t.text}&rdquo;</p>
              <div className="mt-4 pt-4 border-t border-gray-700">
                <p className="font-bold text-white text-sm">— {t.name}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

function MagazineContact({ section, editable, onFieldUpdate, theme, pdfMode }: {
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
    <div id="contact" ref={ref as React.LegacyRef<HTMLDivElement>} className="bg-white px-4 sm:px-6 py-10 sm:py-16">
      <div className="mx-auto max-w-6xl">
        <HRule thick />
        <div className="py-10 grid md:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-gray-500 mb-3">Contact</div>
            {section ? (
              <EditableText
                value={data.heading || "Get In Touch"}
                field="heading"
                sectionId={section.id}
                editable={editable}
                onFieldUpdate={onFieldUpdate}
                className="text-2xl sm:text-3xl md:text-5xl font-black text-gray-900 mb-6"
                as="h2"
                style={hStyle}
              />
            ) : (
              <h2 className="text-2xl sm:text-3xl md:text-5xl font-black text-gray-900 mb-6" style={hStyle}>Get In Touch</h2>
            )}

            <div className="space-y-4 text-sm text-gray-700 border-l-2 border-gray-900 pl-4">
              {data.phone && <p><span className="font-bold uppercase text-[10px] tracking-widest block text-gray-500">Phone</span>{data.phone}</p>}
              {data.email && <p><span className="font-bold uppercase text-[10px] tracking-widest block text-gray-500">Email</span>{data.email}</p>}
              {data.address && <p><span className="font-bold uppercase text-[10px] tracking-widest block text-gray-500">Address</span>{data.address}</p>}
              {data.hours && <p><span className="font-bold uppercase text-[10px] tracking-widest block text-gray-500">Hours</span>{data.hours}</p>}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15, ease: EASE }}
          >
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              {["Your Name", "Email Address", "Phone Number"].map((label) => (
                <div key={label}>
                  <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500 mb-1">{label}</label>
                  <input
                    type="text"
                    className="w-full border-b-2 border-gray-900 py-2 text-sm text-gray-900 bg-transparent outline-none focus:border-[var(--color-primary)] transition-colors"
                    placeholder={`Your ${label.toLowerCase()}`}
                  />
                </div>
              ))}
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500 mb-1">Message</label>
                <textarea
                  rows={4}
                  className="w-full border-b-2 border-gray-900 py-2 text-sm text-gray-900 bg-transparent outline-none focus:border-[var(--color-primary)] transition-colors resize-none"
                  placeholder="How can we help you?"
                />
              </div>
              <button
                type="submit"
                className="px-8 py-3 text-white font-bold uppercase text-sm tracking-widest mt-2"
                style={{ background: "var(--color-primary)" }}
              >
                Send Message
              </button>
            </form>
          </motion.div>
        </div>
        <HRule />
      </div>
    </div>
  );
}

function MagazineFooter({ section, editable, onFieldUpdate, theme }: {
  section?: PageSection;
  editable?: boolean;
  onFieldUpdate?: (id: string, field: string, value: string) => void;
  theme: TemplateTheme;
}) {
  const data = (section?.data ?? {}) as {
    businessName?: string;
    tagline?: string;
    copyright?: string;
  };
  const hFont = theme.headingFont;
  const hStyle: React.CSSProperties = hFont ? { fontFamily: hFont } : {};

  return (
    <footer className="bg-gray-900 px-6 py-8">
      <div className="mx-auto max-w-6xl flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          {section ? (
            <EditableText
              value={data.businessName || "Your Business"}
              field="businessName"
              sectionId={section.id}
              editable={editable}
              onFieldUpdate={onFieldUpdate}
              className="text-xl font-black text-white uppercase tracking-wide"
              as="span"
              style={hStyle}
            />
          ) : (
            <span className="text-xl font-black text-white uppercase tracking-wide" style={hStyle}>Your Business</span>
          )}
        </div>
        <p className="text-xs text-gray-500 tracking-wider uppercase">
          {data.copyright || `© ${new Date().getFullYear()} All rights reserved`}
        </p>
      </div>
    </footer>
  );
}

// ── Main Export ──────────────────────────────────────────────────────────────

export function TemplateMagazine({ sections, settings, theme, editable, pdfMode, onFieldUpdate }: TemplateProps) {
  const find = (type: string) => sections.find((s) => s.visible && s.type === type);

  // Load Google Font
  useEffect(() => {
    if (!theme.fontUrl) return;
    const id = `gfont-mag-${theme.templateId}`;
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
    "--color-background": settings.backgroundColor,
  } as React.CSSProperties;

  const shared = { editable, onFieldUpdate, theme, pdfMode };

  return (
    <div style={{ ...cssVars, fontFamily: "'Georgia', serif" }} className="bg-white text-gray-900">
      <MagazineHeader section={find("header")} {...shared} hFont={theme.headingFont} />
      <MagazineHero section={find("hero")} {...shared} />
      <MagazineServices section={find("services")} {...shared} />
      <MagazineAbout section={find("about")} {...shared} />
      <MagazineTestimonials section={find("testimonials")} {...shared} />
      {find("map") && (
        <MapSection section={find("map")!} theme={theme} editable={editable} pdfMode={pdfMode} onFieldUpdate={onFieldUpdate} />
      )}
      <MagazineContact section={find("contact")} {...shared} />
      <MagazineFooter section={find("footer")} {...shared} />
    </div>
  );
}
