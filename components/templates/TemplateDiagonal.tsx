"use client";

/**
 * TemplateDiagonal — dynamic diagonal sections with angled clip-paths
 * Visual DNA: Angled cuts between sections, bold color blocks, geometric energy.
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
function getSec(sections: PageSection[], id: string) { return sections.find(s => s.id === id); }

function DiagHeader({ section, settings, editable, onFieldUpdate, theme }: {
  section?: PageSection; settings: PageSettings; editable?: boolean;
  onFieldUpdate?: (id: string, f: string, v: string) => void; theme: TemplateTheme;
}) {
  const data = (section?.data ?? {}) as { businessName?: string; ctaText?: string; ctaPhone?: string; logo?: string | null };
  const hStyle: React.CSSProperties = theme.headingFont ? { fontFamily: theme.headingFont } : {};
  return (
    <header className="sticky top-0 z-50 text-white py-4 px-4 sm:px-6"
      style={{ background: "var(--color-primary)" }}>
      <div className="mx-auto max-w-6xl flex items-center justify-between">
        <div className="flex items-center gap-3">
          {data.logo ? <img src={data.logo} alt="" className="h-8 w-auto" /> :
            <div className="h-8 w-8 rounded-lg bg-white/20 flex items-center justify-center text-white text-sm font-bold">
              {(data.businessName || "B")[0]}
            </div>
          }
          {section
            ? <EditableText value={data.businessName || "Brand"} field="businessName" sectionId={section.id}
                editable={editable} onFieldUpdate={onFieldUpdate}
                className="text-base font-bold text-white" as="span" style={hStyle} />
            : <span className="text-base font-bold text-white" style={hStyle}>Brand</span>
          }
        </div>
        {data.ctaText && (
          <a href={data.ctaPhone ? `tel:${data.ctaPhone}` : "#contact"}
            className="px-5 py-2 rounded-lg text-sm font-bold bg-white"
            style={{ color: "var(--color-primary)" }}>
            {data.ctaText}
          </a>
        )}
      </div>
    </header>
  );
}

function DiagHero({ section, editable, onFieldUpdate, theme, pdfMode }: {
  section?: PageSection; editable?: boolean;
  onFieldUpdate?: (id: string, f: string, v: string) => void; theme: TemplateTheme; pdfMode?: boolean;
}) {
  const { ref, visible: inView } = useSectionVisible(pdfMode);
  const data = (section?.data ?? {}) as {
    headline?: string; subheadline?: string; ctaText?: string; ctaText2?: string;
    backgroundImage?: string | null; image?: string | null;
  };
  const heroBg = data.backgroundImage || data.image;
  const hStyle: React.CSSProperties = theme.headingFont ? { fontFamily: theme.headingFont } : {};

  return (
    <div ref={ref as React.LegacyRef<HTMLDivElement>}
      className="relative overflow-hidden min-h-[90vh] flex items-center"
      style={{ background: "var(--color-primary)" }}>
      {heroBg && (
        <><img src={heroBg} alt="" className="absolute inset-0 w-full h-full object-cover" style={{ opacity: 0.2 }} />
          <div className="absolute inset-0 bg-black/30" /></>
      )}
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-white"
        style={{ clipPath: "polygon(0 100%, 100% 100%, 100% 0, 0 60%)" }} />
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 py-20 sm:py-28">
        <motion.div initial={{ opacity: 0, x: -40 }} animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.9, ease: EASE }} className="max-w-2xl">
          <div className="flex items-center gap-3 mb-8">
            <div className="h-px w-10 bg-white/60" />
            <span className="text-[11px] text-white/70 font-bold uppercase tracking-[0.25em]">Premium Service</span>
          </div>
          {section
            ? <EditableText value={data.headline || "Bold Vision. Delivered."} field="headline"
                sectionId={section.id} editable={editable} onFieldUpdate={onFieldUpdate}
                className="text-4xl sm:text-5xl md:text-7xl font-bold text-white leading-tight" as="h1" style={hStyle} />
            : <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-white leading-tight" style={hStyle}>Bold Vision. Delivered.</h1>
          }
          {section
            ? <EditableText value={data.subheadline || "We bring your ideas to life with precision and passion."} field="subheadline"
                sectionId={section.id} editable={editable} onFieldUpdate={onFieldUpdate}
                className="mt-6 text-lg text-white/75 max-w-xl" as="p" />
            : <p className="mt-6 text-lg text-white/75 max-w-xl">We bring your ideas to life with precision and passion.</p>
          }
          <div className="mt-10 flex flex-wrap gap-3">
            {data.ctaText && (
              <a href="#contact" className="px-7 py-3.5 rounded-lg text-sm font-bold bg-white"
                style={{ color: "var(--color-primary)" }}>{data.ctaText}</a>
            )}
            {data.ctaText2 && (
              <a href="#services" className="px-7 py-3.5 rounded-lg text-sm font-bold border-2 border-white text-white">{data.ctaText2}</a>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function DiagServices({ section, editable, onFieldUpdate, theme, pdfMode }: {
  section?: PageSection; editable?: boolean;
  onFieldUpdate?: (id: string, f: string, v: string) => void; theme: TemplateTheme; pdfMode?: boolean;
}) {
  const { ref, visible: inView } = useSectionVisible(pdfMode);
  const data = (section?.data ?? {}) as { heading?: string; subheading?: string; items?: Array<{title: string; description: string}> };
  const services = (data.items ?? []).slice(0, 6);
  const hStyle: React.CSSProperties = theme.headingFont ? { fontFamily: theme.headingFont } : {};

  return (
    <section ref={ref as React.LegacyRef<HTMLDivElement>} id="services" className="relative py-16 sm:py-24 bg-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }} className="mb-14">
          {section
            ? <EditableText value={data.heading || "Services"} field="heading" sectionId={section.id}
                editable={editable} onFieldUpdate={onFieldUpdate}
                className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900" as="h2" style={hStyle} />
            : <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900" style={hStyle}>Services</h2>
          }
          <div className="mt-3 h-1 w-14 rounded-full" style={{ background: "var(--color-primary)" }} />
        </motion.div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((svc, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.08, ease: EASE }}
              className="group relative overflow-hidden rounded-2xl border border-gray-100 bg-gray-50 p-6 hover:border-[var(--color-primary)] transition-colors">
              <div className="absolute -top-4 -right-4 w-20 h-20 rounded-full opacity-10 transition-opacity group-hover:opacity-20"
                style={{ background: "var(--color-primary)" }} />
              <p className="text-3xl font-bold mb-4" style={{ color: "var(--color-primary)", opacity: 0.25 }}>{String(i + 1).padStart(2, "0")}</p>
              <h3 className="font-bold text-gray-900 text-base" style={hStyle}>{svc.title}</h3>
              <p className="mt-2 text-sm text-gray-500 leading-relaxed">{svc.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
      {/* Bottom diagonal cut */}
      <div className="absolute bottom-0 left-0 right-0 h-12"
        style={{ background: "var(--color-primary)", clipPath: "polygon(0 100%, 100% 100%, 100% 80%, 0 0)" }} />
    </section>
  );
}

function DiagAbout({ section, editable, onFieldUpdate, theme, pdfMode }: {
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
    <section ref={ref as React.LegacyRef<HTMLDivElement>} id="about" className="py-20 sm:py-28"
      style={{ background: "var(--color-primary)" }}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        <motion.div initial={{ opacity: 0, x: -30 }} animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, ease: EASE }}
          className="relative rounded-2xl overflow-hidden"
          style={{ border: "4px solid rgba(255,255,255,0.2)" }}>
          {data.image
            ? <img src={data.image} alt="" className="w-full h-80 object-cover" />
            : <div className="w-full h-80 flex items-center justify-center bg-white/10">
                <span className="text-5xl font-bold text-white/30">US</span>
              </div>
          }
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 30 }} animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, ease: EASE }}>
          {section
            ? <EditableText value={data.heading || "About Us"} field="heading" sectionId={section.id}
                editable={editable} onFieldUpdate={onFieldUpdate}
                className="text-2xl sm:text-3xl md:text-4xl font-bold text-white" as="h2" style={hStyle} />
            : <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white" style={hStyle}>About Us</h2>
          }
          {section
            ? <EditableText value={data.body || "We are a team of passionate professionals dedicated to excellence."} field="body"
                sectionId={section.id} editable={editable} onFieldUpdate={onFieldUpdate}
                className="mt-5 text-base text-white/80 leading-relaxed" as="p" />
            : <p className="mt-5 text-base text-white/80 leading-relaxed">We are a team of passionate professionals.</p>
          }
          {stats.length > 0 && (
            <div className="mt-8 flex flex-wrap gap-6">
              {stats.map((s, i) => (
                <div key={i} className="bg-white/10 rounded-xl px-5 py-3">
                  <p className="text-2xl font-bold text-white">{s.v}</p>
                  <p className="text-xs text-white/60 mt-0.5">{s.l}</p>
                </div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}

function DiagTestimonials({ section, editable, onFieldUpdate, theme, pdfMode }: {
  section?: PageSection; editable?: boolean;
  onFieldUpdate?: (id: string, f: string, v: string) => void; theme: TemplateTheme; pdfMode?: boolean;
}) {
  const { ref, visible: inView } = useSectionVisible(pdfMode);
  const data = (section?.data ?? {}) as { heading?: string; items?: Array<{name: string; role?: string; quote: string; rating?: number}> };
  const items = (data.items ?? []).slice(0, 3);
  const hStyle: React.CSSProperties = theme.headingFont ? { fontFamily: theme.headingFont } : {};

  return (
    <section ref={ref as React.LegacyRef<HTMLDivElement>} id="testimonials" className="py-16 sm:py-24 bg-gray-950">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }} className="mb-12 text-center">
          {section
            ? <EditableText value={data.heading || "Client Stories"} field="heading" sectionId={section.id}
                editable={editable} onFieldUpdate={onFieldUpdate}
                className="text-2xl sm:text-3xl md:text-4xl font-bold text-white" as="h2" style={hStyle} />
            : <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white" style={hStyle}>Client Stories</h2>
          }
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {items.map((item, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1, ease: EASE }}
              className="rounded-2xl p-6 bg-white/5 border border-white/10">
              <StarRating rating={item.rating ?? 5} />
              <p className="mt-4 text-gray-300 text-sm italic leading-relaxed">"{item.quote}"</p>
              <p className="mt-4 font-semibold text-white text-sm">{item.name}</p>
              {item.role && <p className="text-xs text-gray-500">{item.role}</p>}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function DiagContact({ section, editable, onFieldUpdate, theme, pdfMode }: {
  section?: PageSection; editable?: boolean;
  onFieldUpdate?: (id: string, f: string, v: string) => void; theme: TemplateTheme; pdfMode?: boolean;
}) {
  const { ref, visible: inView } = useSectionVisible(pdfMode);
  const data = (section?.data ?? {}) as { heading?: string; phone?: string; email?: string; address?: string; ctaText?: string };
  const hStyle: React.CSSProperties = theme.headingFont ? { fontFamily: theme.headingFont } : {};

  return (
    <section ref={ref as React.LegacyRef<HTMLDivElement>} id="contact" className="py-16 sm:py-24 bg-white">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <motion.div initial={{ opacity: 0, x: -24 }} animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: EASE }}>
            <div className="h-1 w-12 rounded-full mb-6" style={{ background: "var(--color-primary)" }} />
            {section
              ? <EditableText value={data.heading || "Contact Us"} field="heading" sectionId={section.id}
                  editable={editable} onFieldUpdate={onFieldUpdate}
                  className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900" as="h2" style={hStyle} />
              : <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900" style={hStyle}>Contact Us</h2>
            }
            <div className="mt-6 space-y-3 text-sm text-gray-600">
              {data.phone && <p>📞 {data.phone}</p>}
              {data.email && <p>✉️ {data.email}</p>}
              {data.address && <p>📍 {data.address}</p>}
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 24 }} animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: EASE }} className="space-y-4">
            <input placeholder="Name" className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm" />
            <input placeholder="Email or Phone" className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm" />
            <textarea rows={4} placeholder="Message" className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm resize-none" />
            <button className="w-full py-3.5 rounded-xl font-bold text-white text-sm"
              style={{ background: "var(--color-primary)" }}>
              {data.ctaText || "Send Message"}
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function TemplateDiagonal({ sections, settings, theme, editable, pdfMode, onFieldUpdate }: TemplateProps) {
  useEffect(() => {
    if (!theme.fontUrl) return;
    const id = `gfont-diag-${theme.templateId}`;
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
    <div style={{ ...cssVars, fontFamily: theme.fontFamily || "system-ui" }} className="bg-white text-gray-900">
      <DiagHeader section={getSec(sections, "header")} settings={settings} {...props} />
      <DiagHero section={getSec(sections, "hero")} {...props} />
      <DiagServices section={getSec(sections, "services")} {...props} />
      <DiagAbout section={getSec(sections, "about")} {...props} />
      <DiagTestimonials section={getSec(sections, "testimonials")} {...props} />
      {getSec(sections, "map") && (
        <MapSection section={getSec(sections, "map")!} theme={theme} editable={editable} pdfMode={pdfMode} onFieldUpdate={onFieldUpdate} />
      )}
      <DiagContact section={getSec(sections, "contact")} {...props} />
      <footer className="py-6 text-center text-white text-sm" style={{ background: "var(--color-primary)" }}>
        <p>{(getSec(sections, "footer")?.data as {businessName?: string})?.businessName || "Your Brand"} © {new Date().getFullYear()}</p>
      </footer>
    </div>
  );
}
