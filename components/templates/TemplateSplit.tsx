"use client";

/**
 * TemplateSplit — clean two-panel split design throughout
 * Visual DNA: Every section uses left-right split. White bg, clean lines, generous whitespace.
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

function getSec(sections: PageSection[], id: string) {
  return sections.find((s) => s.id === id);
}

// ── Header ───────────────────────────────────────────────────────────────────

function SplitHeader({ section, editable, onFieldUpdate, theme, settings }: {
  section?: PageSection; editable?: boolean;
  onFieldUpdate?: (id: string, f: string, v: string) => void;
  theme: TemplateTheme; settings: PageSettings;
}) {
  const data = (section?.data ?? {}) as { logo?: string | null; businessName?: string; ctaText?: string; ctaPhone?: string };
  const hStyle: React.CSSProperties = theme.headingFont ? { fontFamily: theme.headingFont } : {};

  return (
    <header className="sticky top-0 z-50 bg-white/95 border-b border-gray-100" style={{ backdropFilter: "blur(12px)" }}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          {data.logo
            ? <img src={data.logo} alt="Logo" className="h-8 w-auto object-contain" />
            : <div className="h-8 w-8 rounded-lg flex items-center justify-center text-sm font-bold text-white"
                style={{ background: `linear-gradient(135deg, ${settings.primaryColor}, ${settings.secondaryColor})` }}>
                {(data.businessName || "B")[0]}
              </div>
          }
          {section
            ? <EditableText value={data.businessName || "Brand"} field="businessName" sectionId={section.id}
                editable={editable} onFieldUpdate={onFieldUpdate}
                className="text-base font-bold text-gray-900" as="span" style={hStyle} />
            : <span className="text-base font-bold text-gray-900" style={hStyle}>Brand</span>
          }
        </div>
        {data.ctaText && (
          <a href={data.ctaPhone ? `tel:${data.ctaPhone}` : "#contact"}
            className="px-5 py-2 rounded-full text-sm font-semibold text-white"
            style={{ background: `var(--color-primary)` }}>
            {data.ctaText}
          </a>
        )}
      </div>
    </header>
  );
}

// ── Hero ─────────────────────────────────────────────────────────────────────

function SplitHero({ section, editable, onFieldUpdate, theme, pdfMode }: {
  section?: PageSection; editable?: boolean;
  onFieldUpdate?: (id: string, f: string, v: string) => void;
  theme: TemplateTheme; pdfMode?: boolean;
}) {
  const { ref, visible: inView } = useSectionVisible(pdfMode);
  const data = (section?.data ?? {}) as {
    headline?: string; subheadline?: string; ctaText?: string; ctaText2?: string;
    backgroundImage?: string | null; image?: string | null; phone?: string;
  };
  const heroBg = data.backgroundImage || data.image;
  const hStyle: React.CSSProperties = theme.headingFont ? { fontFamily: theme.headingFont } : {};

  return (
    <div ref={ref as React.LegacyRef<HTMLDivElement>}
      className="grid grid-cols-1 lg:grid-cols-2 min-h-[90vh]">
      {/* Left — text panel */}
      <motion.div
        initial={{ opacity: 0, x: -40 }} animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.8, ease: EASE }}
        className="flex flex-col justify-center px-6 sm:px-10 lg:px-16 py-16 lg:py-24 bg-white order-2 lg:order-1">
        <div className="h-1 w-14 rounded-full mb-8" style={{ background: "var(--color-primary)" }} />
        {section
          ? <EditableText value={data.headline || "Exceptional Quality, Every Time"} field="headline"
              sectionId={section.id} editable={editable} onFieldUpdate={onFieldUpdate}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight" as="h1" style={hStyle} />
          : <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight" style={hStyle}>Exceptional Quality, Every Time</h1>
        }
        {section
          ? <EditableText value={data.subheadline || "We deliver results that matter."} field="subheadline"
              sectionId={section.id} editable={editable} onFieldUpdate={onFieldUpdate}
              className="mt-5 text-lg text-gray-500 max-w-md leading-relaxed" as="p" />
          : <p className="mt-5 text-lg text-gray-500 max-w-md leading-relaxed">We deliver results that matter.</p>
        }
        <div className="mt-8 flex flex-wrap gap-3">
          {data.ctaText && (
            <a href="#contact" className="px-7 py-3 rounded-full font-semibold text-white text-sm"
              style={{ background: "var(--color-primary)" }}>{data.ctaText}</a>
          )}
          {data.ctaText2 && (
            <a href="#services" className="px-7 py-3 rounded-full font-semibold text-sm border-2"
              style={{ borderColor: "var(--color-primary)", color: "var(--color-primary)" }}>{data.ctaText2}</a>
          )}
        </div>
      </motion.div>
      {/* Right — photo panel */}
      <motion.div
        initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 1, ease: EASE }}
        className="relative min-h-[50vh] lg:min-h-full overflow-hidden order-1 lg:order-2">
        {heroBg
          ? <><img src={heroBg} alt="" className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/20" /></>
          : <div className="absolute inset-0 flex items-center justify-center"
              style={{ background: `linear-gradient(135deg, var(--color-primary)20, var(--color-secondary)30)` }}>
              <div className="w-40 h-40 rounded-full" style={{ background: "var(--color-primary)", opacity: 0.15 }} />
            </div>
        }
        <div className="absolute bottom-6 left-6 right-6">
          <div className="bg-white/90 rounded-2xl px-5 py-4 backdrop-blur-sm inline-block shadow-lg">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Trusted by</p>
            <p className="text-2xl font-bold text-gray-900" style={{ color: "var(--color-primary)" }}>500+</p>
            <p className="text-xs text-gray-500">Satisfied clients</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

// ── Services ─────────────────────────────────────────────────────────────────

function SplitServices({ section, editable, onFieldUpdate, theme, pdfMode }: {
  section?: PageSection; editable?: boolean;
  onFieldUpdate?: (id: string, f: string, v: string) => void;
  theme: TemplateTheme; pdfMode?: boolean;
}) {
  const { ref, visible: inView } = useSectionVisible(pdfMode);
  const data = (section?.data ?? {}) as { heading?: string; subheading?: string; items?: Array<{title: string; description: string; icon?: string}> };
  const services = (data.items ?? []).slice(0, 6);
  const hStyle: React.CSSProperties = theme.headingFont ? { fontFamily: theme.headingFont } : {};

  return (
    <section ref={ref as React.LegacyRef<HTMLDivElement>} id="services" className="py-16 sm:py-24 bg-gray-50">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }} className="mb-12">
          {section
            ? <EditableText value={data.heading || "Our Services"} field="heading" sectionId={section.id}
                editable={editable} onFieldUpdate={onFieldUpdate}
                className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900" as="h2" style={hStyle} />
            : <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900" style={hStyle}>Our Services</h2>
          }
          {data.subheading && section && (
            <EditableText value={data.subheading} field="subheading" sectionId={section.id}
              editable={editable} onFieldUpdate={onFieldUpdate}
              className="mt-2 text-base text-gray-500 max-w-xl" as="p" />
          )}
        </motion.div>
        <div className="space-y-0">
          {services.map((svc, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1, ease: EASE }}
              className={`grid grid-cols-1 md:grid-cols-2 gap-0 border-b border-gray-200 ${i % 2 === 0 ? "" : "md:flex-row-reverse"}`}>
              <div className={`flex items-center gap-5 p-6 sm:p-8 ${i % 2 !== 0 ? "md:order-2" : ""}`}>
                <div className="shrink-0 w-12 h-12 rounded-xl flex items-center justify-center text-white text-lg font-bold"
                  style={{ background: "var(--color-primary)" }}>
                  {String(i + 1).padStart(2, "0")}
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-lg" style={hStyle}>{svc.title}</h3>
                  <p className="text-gray-500 text-sm mt-1">{svc.description}</p>
                </div>
              </div>
              <div className={`h-2 md:h-auto ${i % 2 !== 0 ? "md:order-1" : ""}`}
                style={{ background: i % 2 === 0 ? "var(--color-primary)08" : "var(--color-secondary)08" }} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── About ────────────────────────────────────────────────────────────────────

function SplitAbout({ section, editable, onFieldUpdate, theme, pdfMode }: {
  section?: PageSection; editable?: boolean;
  onFieldUpdate?: (id: string, f: string, v: string) => void;
  theme: TemplateTheme; pdfMode?: boolean;
}) {
  const { ref, visible: inView } = useSectionVisible(pdfMode);
  const data = (section?.data ?? {}) as {
    heading?: string; body?: string; image?: string | null;
    stat1Value?: string; stat1Label?: string; stat2Value?: string; stat2Label?: string;
    stat3Value?: string; stat3Label?: string;
  };
  const hStyle: React.CSSProperties = theme.headingFont ? { fontFamily: theme.headingFont } : {};
  const stats = [
    { v: data.stat1Value, l: data.stat1Label },
    { v: data.stat2Value, l: data.stat2Label },
    { v: data.stat3Value, l: data.stat3Label },
  ].filter(s => s.v);

  return (
    <section ref={ref as React.LegacyRef<HTMLDivElement>} id="about" className="py-16 sm:py-24 bg-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        <motion.div initial={{ opacity: 0, x: -30 }} animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, ease: EASE }}
          className="relative overflow-hidden rounded-2xl">
          {data.image
            ? <img src={data.image} alt="About" className="w-full h-96 object-cover" />
            : <div className="w-full h-96 flex items-center justify-center"
                style={{ background: `linear-gradient(135deg, var(--color-primary)15, var(--color-secondary)20)` }}>
                <span className="text-6xl font-bold" style={{ color: "var(--color-primary)", opacity: 0.2 }}>About</span>
              </div>
          }
          {stats.length > 0 && (
            <div className="absolute bottom-4 left-4 right-4 flex gap-3">
              {stats.map((s, i) => (
                <div key={i} className="flex-1 bg-white rounded-xl p-3 text-center shadow-lg">
                  <p className="text-xl font-bold" style={{ color: "var(--color-primary)" }}>{s.v}</p>
                  <p className="text-[10px] text-gray-500 font-medium">{s.l}</p>
                </div>
              ))}
            </div>
          )}
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 30 }} animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, ease: EASE }}>
          <div className="h-1 w-10 rounded-full mb-6" style={{ background: "var(--color-secondary)" }} />
          {section
            ? <EditableText value={data.heading || "Our Story"} field="heading" sectionId={section.id}
                editable={editable} onFieldUpdate={onFieldUpdate}
                className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900" as="h2" style={hStyle} />
            : <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900" style={hStyle}>Our Story</h2>
          }
          {section
            ? <EditableText value={data.body || "We are dedicated to providing the highest quality service with a personal touch."} field="body"
                sectionId={section.id} editable={editable} onFieldUpdate={onFieldUpdate}
                className="mt-5 text-base text-gray-600 leading-relaxed" as="p" />
            : <p className="mt-5 text-base text-gray-600 leading-relaxed">We are dedicated to providing the highest quality service.</p>
          }
          <a href="#contact" className="mt-8 inline-flex items-center gap-2 font-semibold text-sm"
            style={{ color: "var(--color-primary)" }}>
            Get in touch <span>→</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}

// ── Testimonials ─────────────────────────────────────────────────────────────

function SplitTestimonials({ section, editable, onFieldUpdate, theme, pdfMode }: {
  section?: PageSection; editable?: boolean;
  onFieldUpdate?: (id: string, f: string, v: string) => void;
  theme: TemplateTheme; pdfMode?: boolean;
}) {
  const { ref, visible: inView } = useSectionVisible(pdfMode);
  const data = (section?.data ?? {}) as { heading?: string; items?: Array<{name: string; role?: string; quote: string; rating?: number}> };
  const items = (data.items ?? []).slice(0, 4);
  const hStyle: React.CSSProperties = theme.headingFont ? { fontFamily: theme.headingFont } : {};

  return (
    <section ref={ref as React.LegacyRef<HTMLDivElement>} id="testimonials" className="py-16 sm:py-24 bg-gray-50">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }} className="mb-12 flex items-end justify-between">
          {section
            ? <EditableText value={data.heading || "What Our Customers Say"} field="heading" sectionId={section.id}
                editable={editable} onFieldUpdate={onFieldUpdate}
                className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 max-w-md" as="h2" style={hStyle} />
            : <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 max-w-md" style={hStyle}>What Our Customers Say</h2>
          }
          <div className="hidden sm:block h-px flex-1 ml-8 bg-gray-200" />
        </motion.div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {items.map((item, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1, ease: EASE }}
              className="bg-white rounded-2xl p-6 sm:p-8 border-l-4"
              style={{ borderLeftColor: i % 2 === 0 ? "var(--color-primary)" : "var(--color-secondary)" }}>
              <StarRating rating={item.rating ?? 5} />
              <p className="mt-4 text-gray-700 text-base italic leading-relaxed">{`"${item.quote}"`}</p>
              <div className="mt-5 flex items-center gap-3">
                <div className="w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-bold"
                  style={{ background: "var(--color-primary)" }}>
                  {item.name[0]}
                </div>
                <div>
                  <p className="font-semibold text-sm text-gray-900">{item.name}</p>
                  {item.role && <p className="text-xs text-gray-500">{item.role}</p>}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Contact ──────────────────────────────────────────────────────────────────

function SplitContact({ section, editable, onFieldUpdate, theme, pdfMode }: {
  section?: PageSection; editable?: boolean;
  onFieldUpdate?: (id: string, f: string, v: string) => void;
  theme: TemplateTheme; pdfMode?: boolean;
}) {
  const { ref, visible: inView } = useSectionVisible(pdfMode);
  const data = (section?.data ?? {}) as { heading?: string; subheading?: string; phone?: string; email?: string; address?: string; ctaText?: string };
  const hStyle: React.CSSProperties = theme.headingFont ? { fontFamily: theme.headingFont } : {};

  return (
    <section ref={ref as React.LegacyRef<HTMLDivElement>} id="contact" className="py-16 sm:py-24 bg-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-12">
        <motion.div initial={{ opacity: 0, x: -24 }} animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, ease: EASE }}>
          {section
            ? <EditableText value={data.heading || "Get In Touch"} field="heading" sectionId={section.id}
                editable={editable} onFieldUpdate={onFieldUpdate}
                className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900" as="h2" style={hStyle} />
            : <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900" style={hStyle}>Get In Touch</h2>
          }
          {data.subheading && section && (
            <EditableText value={data.subheading} field="subheading" sectionId={section.id}
              editable={editable} onFieldUpdate={onFieldUpdate}
              className="mt-3 text-base text-gray-500" as="p" />
          )}
          <div className="mt-8 space-y-4">
            {data.phone && (
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center"
                  style={{ background: "var(--color-primary)10" }}>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: "var(--color-primary)" }}>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <a href={`tel:${data.phone}`} className="text-gray-700 font-medium">{data.phone}</a>
              </div>
            )}
            {data.email && (
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center"
                  style={{ background: "var(--color-secondary)10" }}>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: "var(--color-secondary)" }}>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <span className="text-gray-700 font-medium">{data.email}</span>
              </div>
            )}
            {data.address && (
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                  style={{ background: "var(--color-primary)10" }}>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: "var(--color-primary)" }}>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <span className="text-gray-700 font-medium text-sm leading-relaxed">{data.address}</span>
              </div>
            )}
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 24 }} animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, ease: EASE }}
          className="bg-gray-50 rounded-2xl p-6 sm:p-8">
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input placeholder="Your Name" className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:ring-2" style={{ "--tw-ring-color": "var(--color-primary)" } as React.CSSProperties} />
              <input placeholder="Phone Number" className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:ring-2" />
            </div>
            <input placeholder="Email Address" className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:ring-2" />
            <textarea rows={4} placeholder="Your Message" className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:ring-2 resize-none" />
            <button className="w-full py-3 rounded-lg font-semibold text-white text-sm"
              style={{ background: "var(--color-primary)" }}>
              {data.ctaText || "Send Message"}
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ── Footer ───────────────────────────────────────────────────────────────────

function SplitFooter({ section, theme }: { section?: PageSection; theme: TemplateTheme }) {
  const data = (section?.data ?? {}) as { businessName?: string; tagline?: string };
  return (
    <footer className="border-t border-gray-100 py-8">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <p className="font-bold text-gray-900" style={{ fontFamily: theme.headingFont }}>{data.businessName || "Your Brand"}</p>
          {data.tagline && <p className="text-xs text-gray-400 mt-0.5">{data.tagline}</p>}
        </div>
        <p className="text-xs text-gray-400">© {new Date().getFullYear()} All rights reserved.</p>
      </div>
    </footer>
  );
}

// ── Main ─────────────────────────────────────────────────────────────────────

export function TemplateSplit({ sections, settings, theme, editable, pdfMode, onFieldUpdate }: TemplateProps) {
  useEffect(() => {
    if (!theme.fontUrl) return;
    const id = `gfont-split-${theme.templateId}`;
    if (document.getElementById(id)) return;
    const link = document.createElement("link");
    link.id = id; link.rel = "stylesheet"; link.href = theme.fontUrl;
    document.head.appendChild(link);
  }, [theme.fontUrl, theme.templateId]);

  const cssVars = {
    "--color-primary": settings.primaryColor,
    "--color-secondary": settings.secondaryColor,
    "--color-background": settings.backgroundColor,
  } as React.CSSProperties;

  const props = { editable, pdfMode, onFieldUpdate, theme };

  return (
    <div style={{ ...cssVars, fontFamily: theme.fontFamily || "system-ui, sans-serif" }} className="bg-white text-gray-900">
      <SplitHeader section={getSec(sections, "header")} settings={settings} {...props} />
      <SplitHero section={getSec(sections, "hero")} {...props} />
      <SplitServices section={getSec(sections, "services")} {...props} />
      <SplitAbout section={getSec(sections, "about")} {...props} />
      {getSec(sections, "gallery") && (
        <section id="gallery" className="py-12 bg-gray-50">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 grid grid-cols-2 sm:grid-cols-3 gap-3">
            {((getSec(sections, "gallery")?.data as { items?: Array<{src: string; alt?: string}> })?.items ?? []).slice(0, 6).map((img, i) => (
              <div key={i} className="relative rounded-xl overflow-hidden" style={{ height: i % 3 === 0 ? "240px" : "180px" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img.src} alt={img.alt || ""} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
              </div>
            ))}
          </div>
        </section>
      )}
      <SplitTestimonials section={getSec(sections, "testimonials")} {...props} />
      {getSec(sections, "map") && (
        <MapSection section={getSec(sections, "map")!} theme={theme} editable={editable} pdfMode={pdfMode} onFieldUpdate={onFieldUpdate} />
      )}
      <SplitContact section={getSec(sections, "contact")} {...props} />
      <SplitFooter section={getSec(sections, "footer")} theme={theme} />
    </div>
  );
}
