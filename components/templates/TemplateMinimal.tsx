"use client";

/**
 * TemplateMinimal — ultra-minimal, typography-first design
 * Visual DNA: Maximum whitespace, serif headings, no cards/borders/icons, hairline rules only.
 */

import { useEffect } from "react";
import { motion } from "framer-motion";
import type { PageSection, PageSettings } from "@/lib/types";
import type { TemplateTheme } from "@/lib/templateThemes";
import { useSectionVisible } from "@/lib/useSectionVisible";
import { EditableText } from "@/components/sections/EditableText";
import { MapSection } from "@/components/sections/MapSection";

interface TemplateProps {
  sections: PageSection[];
  settings: PageSettings;
  theme: TemplateTheme;
  editable?: boolean;
  pdfMode?: boolean;
  onFieldUpdate?: (sectionId: string, field: string, value: string) => void;
}

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
function getSec(sections: PageSection[], id: string) { return sections.find(s => s.id === id); }

function MinimalHeader({ section, settings, editable, onFieldUpdate, theme }: {
  section?: PageSection; settings: PageSettings; editable?: boolean;
  onFieldUpdate?: (id: string, f: string, v: string) => void; theme: TemplateTheme;
}) {
  const data = (section?.data ?? {}) as { businessName?: string; ctaText?: string; ctaPhone?: string; logo?: string | null };
  const hStyle: React.CSSProperties = theme.headingFont ? { fontFamily: theme.headingFont } : {};
  return (
    <header className="border-b border-gray-200 py-5">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          {data.logo && <img src={data.logo} alt="Logo" className="h-7 w-auto object-contain" />}
          {section
            ? <EditableText value={data.businessName || "Brand"} field="businessName" sectionId={section.id}
                editable={editable} onFieldUpdate={onFieldUpdate}
                className="text-base font-semibold text-gray-900 tracking-tight" as="span" style={hStyle} />
            : <span className="text-base font-semibold text-gray-900" style={hStyle}>Brand</span>
          }
        </div>
        {data.ctaText && (
          <a href={data.ctaPhone ? `tel:${data.ctaPhone}` : "#contact"}
            className="text-sm font-medium underline underline-offset-4 decoration-2"
            style={{ color: "var(--color-primary)" }}>
            {data.ctaText}
          </a>
        )}
      </div>
    </header>
  );
}

function MinimalHero({ section, editable, onFieldUpdate, theme, pdfMode }: {
  section?: PageSection; editable?: boolean;
  onFieldUpdate?: (id: string, f: string, v: string) => void; theme: TemplateTheme; pdfMode?: boolean;
}) {
  const { ref, visible: inView } = useSectionVisible(pdfMode);
  const data = (section?.data ?? {}) as {
    headline?: string; subheadline?: string; ctaText?: string;
    backgroundImage?: string | null; image?: string | null;
  };
  const heroBg = data.backgroundImage || data.image;
  const hStyle: React.CSSProperties = theme.headingFont ? { fontFamily: theme.headingFont } : {};

  return (
    <section ref={ref as React.LegacyRef<HTMLDivElement>} className="py-16 sm:py-24 md:py-32">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 grid grid-cols-1 md:grid-cols-[1fr_260px] gap-10 md:gap-16 items-start">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: EASE }}>
          {section
            ? <EditableText value={data.headline || "Quiet Excellence. Lasting Results."}
                field="headline" sectionId={section.id} editable={editable} onFieldUpdate={onFieldUpdate}
                className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-950 leading-tight" as="h1" style={hStyle} />
            : <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-950 leading-tight" style={hStyle}>Quiet Excellence. Lasting Results.</h1>
          }
          {section
            ? <EditableText value={data.subheadline || "A refined approach to quality service."} field="subheadline"
                sectionId={section.id} editable={editable} onFieldUpdate={onFieldUpdate}
                className="mt-6 text-base text-gray-500 leading-relaxed max-w-lg" as="p" />
            : <p className="mt-6 text-base text-gray-500 leading-relaxed max-w-lg">A refined approach to quality service.</p>
          }
          {data.ctaText && (
            <a href="#contact" className="mt-8 inline-block text-sm font-semibold underline underline-offset-4 decoration-2"
              style={{ color: "var(--color-primary)" }}>
              {data.ctaText} →
            </a>
          )}
        </motion.div>
        {heroBg && (
          <motion.div initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 1, delay: 0.2 }}
            className="hidden md:block rounded-2xl overflow-hidden" style={{ height: "320px" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={heroBg} alt="" className="w-full h-full object-cover" />
          </motion.div>
        )}
      </div>
    </section>
  );
}

function MinimalServices({ section, editable, onFieldUpdate, theme, pdfMode }: {
  section?: PageSection; editable?: boolean;
  onFieldUpdate?: (id: string, f: string, v: string) => void; theme: TemplateTheme; pdfMode?: boolean;
}) {
  const { ref, visible: inView } = useSectionVisible(pdfMode);
  const data = (section?.data ?? {}) as { heading?: string; items?: Array<{title: string; description: string}> };
  const services = (data.items ?? []).slice(0, 6);
  const hStyle: React.CSSProperties = theme.headingFont ? { fontFamily: theme.headingFont } : {};

  return (
    <section ref={ref as React.LegacyRef<HTMLDivElement>} id="services" className="py-12 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="border-t border-gray-900 pt-10 mb-12">
          {section
            ? <EditableText value={data.heading || "What We Do"} field="heading" sectionId={section.id}
                editable={editable} onFieldUpdate={onFieldUpdate}
                className="text-xs font-bold uppercase tracking-[0.2em] text-gray-400" as="p" />
            : <p className="text-xs font-bold uppercase tracking-[0.2em] text-gray-400">What We Do</p>
          }
        </div>
        <div className="space-y-0">
          {services.map((svc, i) => (
            <motion.div key={i} initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="grid grid-cols-[40px_1fr] gap-6 py-8 border-b border-gray-100 group">
              <p className="text-xs text-gray-300 font-mono mt-1">0{i + 1}</p>
              <div>
                <h3 className="text-lg font-bold text-gray-900 group-hover:text-[var(--color-primary)] transition-colors" style={hStyle}>{svc.title}</h3>
                <p className="mt-2 text-sm text-gray-500 leading-relaxed">{svc.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function MinimalAbout({ section, editable, onFieldUpdate, theme, pdfMode }: {
  section?: PageSection; editable?: boolean;
  onFieldUpdate?: (id: string, f: string, v: string) => void; theme: TemplateTheme; pdfMode?: boolean;
}) {
  const { ref, visible: inView } = useSectionVisible(pdfMode);
  const data = (section?.data ?? {}) as {
    heading?: string; body?: string; image?: string | null;
    stat1Value?: string; stat1Label?: string; stat2Value?: string; stat2Label?: string; stat3Value?: string; stat3Label?: string;
  };
  const hStyle: React.CSSProperties = theme.headingFont ? { fontFamily: theme.headingFont } : {};
  const stats = [{ v: data.stat1Value, l: data.stat1Label }, { v: data.stat2Value, l: data.stat2Label }, { v: data.stat3Value, l: data.stat3Label }].filter(s => s.v);

  return (
    <section ref={ref as React.LegacyRef<HTMLDivElement>} id="about" className="py-12 sm:py-20 bg-gray-50">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: EASE }}>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-gray-400 mb-8">Our Story</p>
          {section
            ? <EditableText value={data.heading || "Built on Craft"} field="heading" sectionId={section.id}
                editable={editable} onFieldUpdate={onFieldUpdate}
                className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 max-w-xl" as="h2" style={hStyle} />
            : <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 max-w-xl" style={hStyle}>Built on Craft</h2>
          }
          {section
            ? <EditableText value={data.body || "We believe in doing less, better. Every detail is considered."} field="body"
                sectionId={section.id} editable={editable} onFieldUpdate={onFieldUpdate}
                className="mt-6 text-base text-gray-600 leading-loose max-w-2xl" as="p" />
            : <p className="mt-6 text-base text-gray-600 leading-loose max-w-2xl">We believe in doing less, better.</p>
          }
          {stats.length > 0 && (
            <div className="mt-10 flex flex-wrap gap-8">
              {stats.map((s, i) => (
                <div key={i}>
                  <p className="text-2xl font-bold" style={{ color: "var(--color-primary)" }}>{s.v}</p>
                  <p className="text-xs text-gray-400 mt-1 uppercase tracking-wider">{s.l}</p>
                </div>
              ))}
            </div>
          )}
          {data.image && (
            <div className="mt-10 rounded-xl overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={data.image} alt="About" className="w-full h-64 sm:h-80 object-cover" />
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}

function MinimalTestimonials({ section, editable, onFieldUpdate, theme, pdfMode }: {
  section?: PageSection; editable?: boolean;
  onFieldUpdate?: (id: string, f: string, v: string) => void; theme: TemplateTheme; pdfMode?: boolean;
}) {
  const { ref, visible: inView } = useSectionVisible(pdfMode);
  const data = (section?.data ?? {}) as { heading?: string; items?: Array<{name: string; role?: string; quote: string}> };
  const items = (data.items ?? []).slice(0, 3);
  const hStyle: React.CSSProperties = theme.headingFont ? { fontFamily: theme.headingFont } : {};

  return (
    <section ref={ref as React.LegacyRef<HTMLDivElement>} id="testimonials" className="py-12 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="border-t border-gray-900 pt-10 mb-12">
          {section
            ? <EditableText value={data.heading || "Kind Words"} field="heading" sectionId={section.id}
                editable={editable} onFieldUpdate={onFieldUpdate}
                className="text-xs font-bold uppercase tracking-[0.2em] text-gray-400" as="p" />
            : <p className="text-xs font-bold uppercase tracking-[0.2em] text-gray-400">Kind Words</p>
          }
        </div>
        <div className="space-y-12">
          {items.map((item, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.12, ease: EASE }}>
              <p className="text-4xl font-bold leading-none mb-4" style={{ color: "var(--color-primary)", fontFamily: theme.headingFont }}>❝</p>
              <p className="text-lg sm:text-xl text-gray-700 italic leading-relaxed max-w-2xl">{item.quote}</p>
              <p className="mt-4 text-sm text-gray-400">— {item.name}{item.role ? `, ${item.role}` : ""}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function MinimalContact({ section, editable, onFieldUpdate, theme, pdfMode }: {
  section?: PageSection; editable?: boolean;
  onFieldUpdate?: (id: string, f: string, v: string) => void; theme: TemplateTheme; pdfMode?: boolean;
}) {
  const { ref, visible: inView } = useSectionVisible(pdfMode);
  const data = (section?.data ?? {}) as { heading?: string; phone?: string; email?: string; address?: string; ctaText?: string };
  const hStyle: React.CSSProperties = theme.headingFont ? { fontFamily: theme.headingFont } : {};

  return (
    <section ref={ref as React.LegacyRef<HTMLDivElement>} id="contact" className="py-12 sm:py-20 bg-gray-50">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="border-t border-gray-900 pt-10 mb-10">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-gray-400">Contact</p>
        </div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }} className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            {section
              ? <EditableText value={data.heading || "Let's Talk"} field="heading" sectionId={section.id}
                  editable={editable} onFieldUpdate={onFieldUpdate}
                  className="text-2xl sm:text-3xl font-bold text-gray-900" as="h2" style={hStyle} />
              : <h2 className="text-2xl sm:text-3xl font-bold text-gray-900" style={hStyle}>Let's Talk</h2>
            }
            <div className="mt-6 space-y-3 text-sm text-gray-600">
              {data.phone && <p>{data.phone}</p>}
              {data.email && <p>{data.email}</p>}
              {data.address && <p>{data.address}</p>}
            </div>
          </div>
          <div className="space-y-4">
            <input placeholder="Name" className="w-full border-0 border-b border-gray-300 bg-transparent pb-3 text-sm focus:outline-none focus:border-gray-900 transition-colors" />
            <input placeholder="Email" className="w-full border-0 border-b border-gray-300 bg-transparent pb-3 text-sm focus:outline-none focus:border-gray-900 transition-colors" />
            <textarea rows={3} placeholder="Message" className="w-full border-0 border-b border-gray-300 bg-transparent pb-3 text-sm focus:outline-none focus:border-gray-900 transition-colors resize-none" />
            <button className="mt-4 px-7 py-3 text-sm font-semibold text-white rounded-none"
              style={{ background: "var(--color-primary)" }}>
              {data.ctaText || "Send"}
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function TemplateMinimal({ sections, settings, theme, editable, pdfMode, onFieldUpdate }: TemplateProps) {
  useEffect(() => {
    if (!theme.fontUrl) return;
    const id = `gfont-min-${theme.templateId}`;
    if (document.getElementById(id)) return;
    const link = document.createElement("link");
    link.id = id; link.rel = "stylesheet"; link.href = theme.fontUrl;
    document.head.appendChild(link);
  }, [theme.fontUrl, theme.templateId]);

  const cssVars = {
    "--color-primary": settings.primaryColor,
    "--color-secondary": settings.secondaryColor,
  } as React.CSSProperties;

  const props = { editable, pdfMode, onFieldUpdate, theme };

  return (
    <div style={{ ...cssVars, fontFamily: theme.fontFamily || "Georgia, serif" }} className="bg-white text-gray-900">
      <MinimalHeader section={getSec(sections, "header")} settings={settings} {...props} />
      <MinimalHero section={getSec(sections, "hero")} {...props} />
      <MinimalServices section={getSec(sections, "services")} {...props} />
      <MinimalAbout section={getSec(sections, "about")} {...props} />
      <MinimalTestimonials section={getSec(sections, "testimonials")} {...props} />
      {getSec(sections, "map") && (
        <MapSection section={getSec(sections, "map")!} theme={theme} editable={editable} pdfMode={pdfMode} onFieldUpdate={onFieldUpdate} />
      )}
      <MinimalContact section={getSec(sections, "contact")} {...props} />
      <footer className="border-t border-gray-200 py-6">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-sm text-gray-500">{(getSec(sections, "footer")?.data as {businessName?: string})?.businessName || "Your Brand"}</p>
          <p className="text-xs text-gray-400">© {new Date().getFullYear()}</p>
        </div>
      </footer>
    </div>
  );
}
