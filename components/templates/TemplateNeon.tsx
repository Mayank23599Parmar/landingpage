"use client";

/**
 * TemplateNeon — cyberpunk dark aesthetic with neon color accents
 * Visual DNA: Deep #0a0a1a navy bg, neon glows, glass morphism, tech feel.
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
const BG = "#0a0a1a";
function getSec(sections: PageSection[], id: string) { return sections.find(s => s.id === id); }

function NeonHeader({ section, editable, onFieldUpdate, theme }: {
  section?: PageSection; editable?: boolean;
  onFieldUpdate?: (id: string, f: string, v: string) => void; theme: TemplateTheme;
}) {
  const data = (section?.data ?? {}) as { businessName?: string; ctaText?: string; ctaPhone?: string; logo?: string | null };
  const hStyle: React.CSSProperties = theme.headingFont ? { fontFamily: theme.headingFont } : {};
  return (
    <header className="sticky top-0 z-50 px-4 sm:px-6 py-4"
      style={{ background: "rgba(10,10,26,0.9)", backdropFilter: "blur(20px)", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
      <div className="mx-auto max-w-6xl flex items-center justify-between">
        <div className="flex items-center gap-3">
          {data.logo ? <img src={data.logo} alt="" className="h-8 w-auto" /> :
            <div className="h-8 w-8 rounded-lg flex items-center justify-center text-white text-sm font-bold"
              style={{ background: "var(--color-primary)", boxShadow: "0 0 12px var(--color-primary)" }}>
              {(data.businessName || "B")[0]}
            </div>
          }
          {section
            ? <EditableText value={data.businessName || "Brand"} field="businessName" sectionId={section.id}
                editable={editable} onFieldUpdate={onFieldUpdate}
                className="text-base font-bold" as="span"
                style={{ ...hStyle, color: "var(--color-primary)", textShadow: "0 0 16px var(--color-primary)" }} />
            : <span className="text-base font-bold" style={{ color: "var(--color-primary)", fontFamily: theme.headingFont }}>Brand</span>
          }
        </div>
        {data.ctaText && (
          <a href={data.ctaPhone ? `tel:${data.ctaPhone}` : "#contact"}
            className="px-5 py-2 rounded-full text-sm font-bold text-white border"
            style={{ borderColor: "var(--color-primary)", boxShadow: "0 0 12px var(--color-primary)40" }}>
            {data.ctaText}
          </a>
        )}
      </div>
    </header>
  );
}

function NeonHero({ section, editable, onFieldUpdate, theme, pdfMode }: {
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
      className="relative min-h-[90vh] flex items-center overflow-hidden"
      style={{ background: BG }}>
      {heroBg && (
        <><img src={heroBg} alt="" className="absolute inset-0 w-full h-full object-cover" style={{ opacity: 0.1 }} />
          <div className="absolute inset-0" style={{ background: `linear-gradient(to bottom, rgba(10,10,26,0.8), ${BG})` }} /></>
      )}
      {/* Neon glow orb */}
      <div className="absolute top-10 right-10 w-72 h-72 rounded-full blur-3xl pointer-events-none"
        style={{ background: "var(--color-primary)", opacity: 0.15 }} />
      <div className="absolute bottom-20 left-10 w-48 h-48 rounded-full blur-3xl pointer-events-none"
        style={{ background: "var(--color-secondary)", opacity: 0.1 }} />
      {/* Top neon line */}
      <div className="absolute top-0 left-0 right-0 h-px"
        style={{ background: `linear-gradient(90deg, transparent, var(--color-primary), transparent)` }} />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 py-20 sm:py-28">
        <motion.div initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: EASE }} className="max-w-3xl">
          <div className="flex items-center gap-3 mb-8">
            <div className="h-px w-10" style={{ background: "var(--color-primary)" }} />
            <span className="text-[10px] font-bold uppercase tracking-[0.3em]"
              style={{ color: "var(--color-primary)" }}>Next Level Service</span>
          </div>
          {section
            ? <EditableText value={data.headline || "The Future is Now"} field="headline"
                sectionId={section.id} editable={editable} onFieldUpdate={onFieldUpdate}
                className="text-4xl sm:text-5xl md:text-7xl font-bold text-white leading-tight" as="h1"
                style={{ ...hStyle, textShadow: "0 0 40px rgba(255,255,255,0.1)" }} />
            : <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-white leading-tight" style={hStyle}>The Future is Now</h1>
          }
          {section
            ? <EditableText value={data.subheadline || "Cutting-edge solutions for forward-thinking businesses."} field="subheadline"
                sectionId={section.id} editable={editable} onFieldUpdate={onFieldUpdate}
                className="mt-6 text-lg text-gray-400 max-w-xl leading-relaxed" as="p" />
            : <p className="mt-6 text-lg text-gray-400 max-w-xl">Cutting-edge solutions for forward-thinking businesses.</p>
          }
          <div className="mt-10 flex flex-wrap gap-4">
            {data.ctaText && (
              <a href="#contact" className="px-7 py-3.5 rounded-full text-sm font-bold text-white"
                style={{ background: "var(--color-primary)", boxShadow: "0 0 20px var(--color-primary)60" }}>
                {data.ctaText}
              </a>
            )}
            {data.ctaText2 && (
              <a href="#services" className="px-7 py-3.5 rounded-full text-sm font-bold text-white border border-white/20">
                {data.ctaText2}
              </a>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function NeonServices({ section, editable, onFieldUpdate, theme, pdfMode }: {
  section?: PageSection; editable?: boolean;
  onFieldUpdate?: (id: string, f: string, v: string) => void; theme: TemplateTheme; pdfMode?: boolean;
}) {
  const { ref, visible: inView } = useSectionVisible(pdfMode);
  const data = (section?.data ?? {}) as { heading?: string; subheading?: string; items?: Array<{title: string; description: string}> };
  const services = (data.items ?? []).slice(0, 6);
  const hStyle: React.CSSProperties = theme.headingFont ? { fontFamily: theme.headingFont } : {};

  return (
    <section ref={ref as React.LegacyRef<HTMLDivElement>} id="services" className="py-16 sm:py-24"
      style={{ background: BG }}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }} className="mb-14">
          {section
            ? <EditableText value={data.heading || "Services"} field="heading" sectionId={section.id}
                editable={editable} onFieldUpdate={onFieldUpdate}
                className="text-2xl sm:text-3xl md:text-4xl font-bold text-white" as="h2" style={hStyle} />
            : <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white" style={hStyle}>Services</h2>
          }
          <div className="mt-3 h-px w-12" style={{ background: "var(--color-primary)", boxShadow: "0 0 8px var(--color-primary)" }} />
        </motion.div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map((svc, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.08, ease: EASE }}
              className="rounded-xl p-6 relative overflow-hidden group"
              style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderLeft: "3px solid var(--color-primary)" }}>
              <p className="text-3xl font-bold absolute top-3 right-4 opacity-10 text-white">{String(i + 1).padStart(2, "0")}</p>
              <div className="w-8 h-8 rounded-lg mb-4 flex items-center justify-center"
                style={{ background: "var(--color-primary)20", border: "1px solid var(--color-primary)40" }}>
                <div className="w-3 h-3 rounded-full" style={{ background: "var(--color-primary)" }} />
              </div>
              <h3 className="font-bold text-white text-base" style={hStyle}>{svc.title}</h3>
              <p className="mt-2 text-sm text-gray-500 leading-relaxed">{svc.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function NeonAbout({ section, editable, onFieldUpdate, theme, pdfMode }: {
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
    <section ref={ref as React.LegacyRef<HTMLDivElement>} id="about" className="py-16 sm:py-24"
      style={{ background: "rgba(10,10,26,0.95)", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {data.image && (
          <motion.div initial={{ opacity: 0, x: -24 }} animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: EASE }}
            className="rounded-2xl overflow-hidden"
            style={{ border: "1px solid var(--color-primary)30", boxShadow: "0 0 30px var(--color-primary)15" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={data.image} alt="About" className="w-full h-80 object-cover" style={{ filter: "brightness(0.9) contrast(1.1)" }} />
          </motion.div>
        )}
        <motion.div initial={{ opacity: 0, x: 24 }} animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, ease: EASE }}>
          {section
            ? <EditableText value={data.heading || "About Us"} field="heading" sectionId={section.id}
                editable={editable} onFieldUpdate={onFieldUpdate}
                className="text-2xl sm:text-3xl md:text-4xl font-bold text-white" as="h2" style={hStyle} />
            : <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white" style={hStyle}>About Us</h2>
          }
          {section
            ? <EditableText value={data.body || "We are pioneers in our field, combining innovation with expertise."} field="body"
                sectionId={section.id} editable={editable} onFieldUpdate={onFieldUpdate}
                className="mt-5 text-gray-400 leading-relaxed" as="p" />
            : <p className="mt-5 text-gray-400 leading-relaxed">We are pioneers in our field, combining innovation with expertise.</p>
          }
          {stats.length > 0 && (
            <div className="mt-8 flex flex-wrap gap-4">
              {stats.map((s, i) => (
                <div key={i} className="px-5 py-3 rounded-xl"
                  style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
                  <p className="text-xl font-bold" style={{ color: "var(--color-primary)", textShadow: "0 0 16px var(--color-primary)" }}>{s.v}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{s.l}</p>
                </div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}

function NeonTestimonials({ section, editable, onFieldUpdate, theme, pdfMode }: {
  section?: PageSection; editable?: boolean;
  onFieldUpdate?: (id: string, f: string, v: string) => void; theme: TemplateTheme; pdfMode?: boolean;
}) {
  const { ref, visible: inView } = useSectionVisible(pdfMode);
  const data = (section?.data ?? {}) as { heading?: string; items?: Array<{name: string; role?: string; quote: string; rating?: number}> };
  const items = (data.items ?? []).slice(0, 3);
  const hStyle: React.CSSProperties = theme.headingFont ? { fontFamily: theme.headingFont } : {};

  return (
    <section ref={ref as React.LegacyRef<HTMLDivElement>} id="testimonials"
      className="py-16 sm:py-24" style={{ background: BG, borderTop: "1px solid rgba(255,255,255,0.04)" }}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }} className="mb-12 text-center">
          {section
            ? <EditableText value={data.heading || "What They Say"} field="heading" sectionId={section.id}
                editable={editable} onFieldUpdate={onFieldUpdate}
                className="text-2xl sm:text-3xl md:text-4xl font-bold text-white" as="h2" style={hStyle} />
            : <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white" style={hStyle}>What They Say</h2>
          }
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {items.map((item, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1, ease: EASE }}
              className="rounded-2xl p-6"
              style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", backdropFilter: "blur(10px)" }}>
              <StarRating rating={item.rating ?? 5} />
              <p className="mt-4 text-gray-400 text-sm italic leading-relaxed">{`"${item.quote}"`}</p>
              <div className="mt-5 flex items-center gap-3">
                <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold"
                  style={{ background: "var(--color-primary)", boxShadow: "0 0 10px var(--color-primary)60" }}>
                  {item.name[0]}
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">{item.name}</p>
                  {item.role && <p className="text-gray-600 text-xs">{item.role}</p>}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function NeonContact({ section, editable, onFieldUpdate, theme, pdfMode }: {
  section?: PageSection; editable?: boolean;
  onFieldUpdate?: (id: string, f: string, v: string) => void; theme: TemplateTheme; pdfMode?: boolean;
}) {
  const { ref, visible: inView } = useSectionVisible(pdfMode);
  const data = (section?.data ?? {}) as { heading?: string; subheading?: string; phone?: string; email?: string; address?: string; ctaText?: string };
  const hStyle: React.CSSProperties = theme.headingFont ? { fontFamily: theme.headingFont } : {};

  return (
    <section ref={ref as React.LegacyRef<HTMLDivElement>} id="contact" className="py-16 sm:py-24"
      style={{ background: "rgba(10,10,26,0.98)", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
      <div className="mx-auto max-w-5xl px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        <motion.div initial={{ opacity: 0, x: -24 }} animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, ease: EASE }}>
          <div className="h-px w-12 mb-6" style={{ background: "var(--color-primary)", boxShadow: "0 0 8px var(--color-primary)" }} />
          {section
            ? <EditableText value={data.heading || "Let's Build Together"} field="heading" sectionId={section.id}
                editable={editable} onFieldUpdate={onFieldUpdate}
                className="text-2xl sm:text-3xl md:text-4xl font-bold text-white" as="h2" style={hStyle} />
            : <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white" style={hStyle}>{"Let's Build Together"}</h2>
          }
          <div className="mt-6 space-y-3 text-sm text-gray-400">
            {data.phone && <p>📞 {data.phone}</p>}
            {data.email && <p>✉️ {data.email}</p>}
            {data.address && <p>📍 {data.address}</p>}
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 24 }} animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, ease: EASE }} className="space-y-4">
          {(["Name", "Email or Phone"] as const).map((ph, i) => (
            <input key={i} placeholder={ph}
              className="w-full rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:ring-1"
              style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", "--tw-ring-color": "var(--color-primary)" } as React.CSSProperties} />
          ))}
          <textarea rows={4} placeholder="Message"
            className="w-full rounded-xl px-4 py-3 text-sm text-white resize-none focus:outline-none focus:ring-1"
            style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)" } as React.CSSProperties} />
          <button className="w-full py-3.5 rounded-xl font-bold text-white text-sm"
            style={{ background: "var(--color-primary)", boxShadow: "0 0 20px var(--color-primary)50" }}>
            {data.ctaText || "Send Message"}
          </button>
        </motion.div>
      </div>
    </section>
  );
}

export function TemplateNeon({ sections, settings, theme, editable, pdfMode, onFieldUpdate }: TemplateProps) {
  useEffect(() => {
    if (!theme.fontUrl) return;
    const id = `gfont-neon-${theme.templateId}`;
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
    <div style={{ ...cssVars, fontFamily: theme.fontFamily || "system-ui", background: BG }} className="text-white">
      <NeonHeader section={getSec(sections, "header")} {...props} />
      <NeonHero section={getSec(sections, "hero")} {...props} />
      <NeonServices section={getSec(sections, "services")} {...props} />
      <NeonAbout section={getSec(sections, "about")} {...props} />
      <NeonTestimonials section={getSec(sections, "testimonials")} {...props} />
      {getSec(sections, "map") && (
        <MapSection section={getSec(sections, "map")!} theme={theme} editable={editable} pdfMode={pdfMode} onFieldUpdate={onFieldUpdate} />
      )}
      <NeonContact section={getSec(sections, "contact")} {...props} />
      <footer className="py-5 text-center border-t" style={{ background: BG, borderColor: "rgba(255,255,255,0.06)" }}>
        <p className="text-xs text-gray-600">{(getSec(sections, "footer")?.data as {businessName?: string})?.businessName || "Your Brand"} © {new Date().getFullYear()}</p>
      </footer>
    </div>
  );
}
