"use client";

/**
 * TemplateCentered — everything perfectly centered, elegant editorial feel
 * Visual DNA: All content centered, serif headings, generous vertical rhythm, thin rules.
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

function CenHeader({ section, settings, editable, onFieldUpdate, theme }: {
  section?: PageSection; settings: PageSettings; editable?: boolean;
  onFieldUpdate?: (id: string, f: string, v: string) => void; theme: TemplateTheme;
}) {
  const data = (section?.data ?? {}) as { businessName?: string; ctaText?: string; ctaPhone?: string; logo?: string | null };
  const hStyle: React.CSSProperties = theme.headingFont ? { fontFamily: theme.headingFont } : {};
  return (
    <header className="border-b border-gray-200">
      <div className="border-b border-gray-200 h-px" />
      <div className="py-4 text-center">
        <div className="flex items-center justify-center gap-3">
          {data.logo && <img src={data.logo} alt="" className="h-7 w-auto" />}
          {section
            ? <EditableText value={data.businessName || "Brand"} field="businessName" sectionId={section.id}
                editable={editable} onFieldUpdate={onFieldUpdate}
                className="text-xl font-bold text-gray-900 tracking-tight" as="span" style={hStyle} />
            : <span className="text-xl font-bold text-gray-900" style={hStyle}>Brand</span>
          }
        </div>
        {data.ctaText && (
          <div className="mt-3">
            <a href={data.ctaPhone ? `tel:${data.ctaPhone}` : "#contact"}
              className="text-xs font-semibold uppercase tracking-widest"
              style={{ color: "var(--color-primary)" }}>
              {data.ctaText}
            </a>
          </div>
        )}
      </div>
      <div className="h-px bg-gray-200" />
    </header>
  );
}

function CenHero({ section, editable, onFieldUpdate, theme, pdfMode, settings }: {
  section?: PageSection; editable?: boolean;
  onFieldUpdate?: (id: string, f: string, v: string) => void; theme: TemplateTheme; pdfMode?: boolean; settings: PageSettings;
}) {
  const { ref, visible: inView } = useSectionVisible(pdfMode);
  const data = (section?.data ?? {}) as {
    headline?: string; subheadline?: string; ctaText?: string; ctaText2?: string;
    backgroundImage?: string | null; image?: string | null;
  };
  const heroBg = data.backgroundImage || data.image;
  const hStyle: React.CSSProperties = theme.headingFont ? { fontFamily: theme.headingFont } : {};

  return (
    <section ref={ref as React.LegacyRef<HTMLDivElement>} className="py-20 sm:py-32 text-center px-4 sm:px-6">
      <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.9, ease: EASE }} className="mx-auto max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-[0.3em] mb-6" style={{ color: "var(--color-primary)" }}>
          Premium Service
        </p>
        {section
          ? <EditableText value={data.headline || "Excellence at Every Step"} field="headline"
              sectionId={section.id} editable={editable} onFieldUpdate={onFieldUpdate}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 leading-tight" as="h1" style={hStyle} />
          : <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 leading-tight" style={hStyle}>Excellence at Every Step</h1>
        }
        {section
          ? <EditableText value={data.subheadline || "Crafted with care, delivered with precision."} field="subheadline"
              sectionId={section.id} editable={editable} onFieldUpdate={onFieldUpdate}
              className="mt-6 text-lg text-gray-500 max-w-xl mx-auto leading-relaxed" as="p" />
          : <p className="mt-6 text-lg text-gray-500 max-w-xl mx-auto">Crafted with care, delivered with precision.</p>
        }
        <div className="mt-10 flex flex-wrap gap-3 justify-center">
          {data.ctaText && (
            <a href="#contact" className="px-8 py-3.5 rounded-full font-semibold text-white text-sm"
              style={{ background: "var(--color-primary)" }}>{data.ctaText}</a>
          )}
          {data.ctaText2 && (
            <a href="#services" className="px-8 py-3.5 rounded-full font-semibold text-sm border-2"
              style={{ borderColor: "var(--color-primary)", color: "var(--color-primary)" }}>{data.ctaText2}</a>
          )}
        </div>
      </motion.div>
      {heroBg && (
        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.9, delay: 0.3, ease: EASE }}
          className="mt-14 mx-auto max-w-4xl rounded-3xl overflow-hidden shadow-2xl" style={{ height: "380px" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={heroBg} alt="" className="w-full h-full object-cover" />
        </motion.div>
      )}
    </section>
  );
}

function CenServices({ section, editable, onFieldUpdate, theme, pdfMode }: {
  section?: PageSection; editable?: boolean;
  onFieldUpdate?: (id: string, f: string, v: string) => void; theme: TemplateTheme; pdfMode?: boolean;
}) {
  const { ref, visible: inView } = useSectionVisible(pdfMode);
  const data = (section?.data ?? {}) as { heading?: string; subheading?: string; items?: Array<{title: string; description: string}> };
  const services = (data.items ?? []).slice(0, 6);
  const hStyle: React.CSSProperties = theme.headingFont ? { fontFamily: theme.headingFont } : {};

  return (
    <section ref={ref as React.LegacyRef<HTMLDivElement>} id="services" className="py-16 sm:py-24 border-t border-gray-200">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }} className="mb-14">
          {section
            ? <EditableText value={data.heading || "Our Services"} field="heading" sectionId={section.id}
                editable={editable} onFieldUpdate={onFieldUpdate}
                className="text-2xl sm:text-3xl font-bold text-gray-900" as="h2" style={hStyle} />
            : <h2 className="text-2xl sm:text-3xl font-bold text-gray-900" style={hStyle}>Our Services</h2>
          }
          <div className="mt-4 mx-auto h-px w-12" style={{ background: "var(--color-primary)" }} />
          {data.subheading && section && (
            <EditableText value={data.subheading} field="subheading" sectionId={section.id}
              editable={editable} onFieldUpdate={onFieldUpdate}
              className="mt-4 text-base text-gray-500 max-w-lg mx-auto" as="p" />
          )}
        </motion.div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-0">
          {services.map((svc, i) => (
            <motion.div key={i} initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="p-8 border-b border-r border-gray-100 text-left group hover:bg-gray-50 transition-colors">
              <p className="text-xs font-bold text-gray-300 mb-4 tracking-widest">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="font-bold text-gray-900 group-hover:text-[var(--color-primary)] transition-colors" style={hStyle}>{svc.title}</h3>
              <p className="mt-2 text-sm text-gray-500 leading-relaxed">{svc.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CenAbout({ section, editable, onFieldUpdate, theme, pdfMode }: {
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
    <section ref={ref as React.LegacyRef<HTMLDivElement>} id="about" className="py-16 sm:py-24 bg-gray-50 text-center">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: EASE }}>
          <p className="text-xs font-bold uppercase tracking-[0.25em] mb-4" style={{ color: "var(--color-primary)" }}>Our Story</p>
          {section
            ? <EditableText value={data.heading || "Who We Are"} field="heading" sectionId={section.id}
                editable={editable} onFieldUpdate={onFieldUpdate}
                className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900" as="h2" style={hStyle} />
            : <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900" style={hStyle}>Who We Are</h2>
          }
          {section
            ? <EditableText value={data.body || "We are dedicated professionals who care deeply about our craft and our clients."} field="body"
                sectionId={section.id} editable={editable} onFieldUpdate={onFieldUpdate}
                className="mt-5 text-base text-gray-600 leading-loose" as="p" />
            : <p className="mt-5 text-base text-gray-600 leading-loose">We are dedicated professionals who care deeply about our craft.</p>
          }
          {stats.length > 0 && (
            <div className="mt-8 flex justify-center gap-8 flex-wrap">
              {stats.map((s, i) => (
                <div key={i} className="text-center">
                  <p className="text-3xl font-bold" style={{ color: "var(--color-primary)" }}>{s.v}</p>
                  <p className="text-xs text-gray-400 mt-1 uppercase tracking-wider">{s.l}</p>
                </div>
              ))}
            </div>
          )}
          {data.image && (
            <div className="mt-10 rounded-2xl overflow-hidden shadow-lg">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={data.image} alt="About" className="w-full h-72 object-cover" />
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}

function CenTestimonials({ section, editable, onFieldUpdate, theme, pdfMode }: {
  section?: PageSection; editable?: boolean;
  onFieldUpdate?: (id: string, f: string, v: string) => void; theme: TemplateTheme; pdfMode?: boolean;
}) {
  const { ref, visible: inView } = useSectionVisible(pdfMode);
  const data = (section?.data ?? {}) as { heading?: string; items?: Array<{name: string; role?: string; quote: string; rating?: number}> };
  const items = (data.items ?? []).slice(0, 3);
  const hStyle: React.CSSProperties = theme.headingFont ? { fontFamily: theme.headingFont } : {};
  const featured = items[0];
  const rest = items.slice(1);

  return (
    <section ref={ref as React.LegacyRef<HTMLDivElement>} id="testimonials" className="py-16 sm:py-24 border-t border-gray-200">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }} className="mb-10">
          {section
            ? <EditableText value={data.heading || "Testimonials"} field="heading" sectionId={section.id}
                editable={editable} onFieldUpdate={onFieldUpdate}
                className="text-xs font-bold uppercase tracking-[0.25em] text-gray-400" as="p" />
            : <p className="text-xs font-bold uppercase tracking-[0.25em] text-gray-400">Testimonials</p>
          }
        </motion.div>
        {featured && (
          <motion.div initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: EASE }}>
            <StarRating rating={featured.rating ?? 5} />
            <p className="mt-6 text-xl sm:text-2xl text-gray-700 italic leading-relaxed max-w-2xl mx-auto" style={hStyle}>
              "{featured.quote}"
            </p>
            <p className="mt-5 text-sm font-semibold text-gray-900">{featured.name}</p>
            {featured.role && <p className="text-xs text-gray-400">{featured.role}</p>}
          </motion.div>
        )}
        {rest.length > 0 && (
          <div className="mt-12 pt-10 border-t border-gray-100 grid grid-cols-1 sm:grid-cols-2 gap-8">
            {rest.map((item, i) => (
              <motion.div key={i} initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }} className="text-left">
                <p className="text-gray-600 text-sm italic leading-relaxed">"{item.quote}"</p>
                <p className="mt-3 text-sm font-semibold text-gray-900">{item.name}</p>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function CenContact({ section, editable, onFieldUpdate, theme, pdfMode }: {
  section?: PageSection; editable?: boolean;
  onFieldUpdate?: (id: string, f: string, v: string) => void; theme: TemplateTheme; pdfMode?: boolean;
}) {
  const { ref, visible: inView } = useSectionVisible(pdfMode);
  const data = (section?.data ?? {}) as { heading?: string; subheading?: string; phone?: string; email?: string; address?: string; ctaText?: string };
  const hStyle: React.CSSProperties = theme.headingFont ? { fontFamily: theme.headingFont } : {};

  return (
    <section ref={ref as React.LegacyRef<HTMLDivElement>} id="contact" className="py-16 sm:py-24 bg-gray-50 text-center">
      <div className="mx-auto max-w-lg px-4 sm:px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: EASE }}>
          {section
            ? <EditableText value={data.heading || "Get In Touch"} field="heading" sectionId={section.id}
                editable={editable} onFieldUpdate={onFieldUpdate}
                className="text-2xl sm:text-3xl font-bold text-gray-900" as="h2" style={hStyle} />
            : <h2 className="text-2xl sm:text-3xl font-bold text-gray-900" style={hStyle}>Get In Touch</h2>
          }
          {data.subheading && (
            <p className="mt-3 text-sm text-gray-500">{data.subheading}</p>
          )}
          <div className="mt-5 text-sm text-gray-600 space-y-1">
            {data.phone && <p>{data.phone}</p>}
            {data.email && <p>{data.email}</p>}
          </div>
          <div className="mt-8 space-y-4 text-left">
            <input placeholder="Your Name" className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm focus:outline-none" />
            <input placeholder="Email or Phone" className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm focus:outline-none" />
            <textarea rows={4} placeholder="Message" className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm resize-none focus:outline-none" />
            <button className="w-full py-3.5 rounded-xl font-semibold text-white text-sm"
              style={{ background: "var(--color-primary)" }}>
              {data.ctaText || "Send Message"}
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function TemplateCentered({ sections, settings, theme, editable, pdfMode, onFieldUpdate }: TemplateProps) {
  useEffect(() => {
    if (!theme.fontUrl) return;
    const id = `gfont-cen-${theme.templateId}`;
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
      <CenHeader section={getSec(sections, "header")} settings={settings} {...props} />
      <CenHero section={getSec(sections, "hero")} settings={settings} {...props} />
      <CenServices section={getSec(sections, "services")} {...props} />
      <CenAbout section={getSec(sections, "about")} {...props} />
      <CenTestimonials section={getSec(sections, "testimonials")} {...props} />
      {getSec(sections, "map") && (
        <MapSection section={getSec(sections, "map")!} theme={theme} editable={editable} pdfMode={pdfMode} onFieldUpdate={onFieldUpdate} />
      )}
      <CenContact section={getSec(sections, "contact")} {...props} />
      <footer className="border-t border-gray-200 py-6 text-center">
        <p className="text-xs text-gray-400">{(getSec(sections, "footer")?.data as {businessName?: string})?.businessName || "Your Brand"} © {new Date().getFullYear()}</p>
      </footer>
    </div>
  );
}
