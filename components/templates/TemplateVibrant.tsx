"use client";

/**
 * TemplateVibrant — playful, colorful, card-forward design
 * Visual DNA: Gradient blobs, rounded-3xl cards, energetic color use, pill badges.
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

function VibrantHeader({ section, settings, editable, onFieldUpdate, theme }: {
  section?: PageSection; settings: PageSettings; editable?: boolean;
  onFieldUpdate?: (id: string, f: string, v: string) => void; theme: TemplateTheme;
}) {
  const data = (section?.data ?? {}) as { businessName?: string; ctaText?: string; ctaPhone?: string; logo?: string | null };
  const hStyle: React.CSSProperties = theme.headingFont ? { fontFamily: theme.headingFont } : {};
  return (
    <header className="sticky top-0 z-50 bg-white/90 border-b border-gray-100" style={{ backdropFilter: "blur(16px)" }}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          {data.logo ? <img src={data.logo} alt="" className="h-8 w-auto" /> :
            <div className="h-9 w-9 rounded-2xl flex items-center justify-center text-white text-sm font-extrabold"
              style={{ background: `linear-gradient(135deg, ${settings.primaryColor}, ${settings.secondaryColor})` }}>
              {(data.businessName || "B")[0]}
            </div>
          }
          {section
            ? <EditableText value={data.businessName || "Brand"} field="businessName" sectionId={section.id}
                editable={editable} onFieldUpdate={onFieldUpdate}
                className="text-base font-extrabold text-gray-900" as="span" style={hStyle} />
            : <span className="text-base font-extrabold text-gray-900" style={hStyle}>Brand</span>
          }
        </div>
        {data.ctaText && (
          <a href={data.ctaPhone ? `tel:${data.ctaPhone}` : "#contact"}
            className="px-5 py-2 rounded-full text-sm font-bold text-white"
            style={{ background: `linear-gradient(135deg, var(--color-primary), var(--color-secondary))` }}>
            {data.ctaText}
          </a>
        )}
      </div>
    </header>
  );
}

function VibrantHero({ section, editable, onFieldUpdate, theme, pdfMode }: {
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
    <section ref={ref as React.LegacyRef<HTMLDivElement>}
      className="relative overflow-hidden py-20 sm:py-28 text-center">
      {/* Gradient blob backgrounds */}
      <div className="absolute top-0 left-0 w-72 h-72 rounded-full blur-3xl pointer-events-none"
        style={{ background: "var(--color-primary)", opacity: 0.12, transform: "translate(-30%, -30%)" }} />
      <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full blur-3xl pointer-events-none"
        style={{ background: "var(--color-secondary)", opacity: 0.12, transform: "translate(30%, 30%)" }} />
      {heroBg && (
        <div className="absolute inset-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={heroBg} alt="" className="w-full h-full object-cover" style={{ opacity: 0.12 }} />
        </div>
      )}
      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: EASE }}>
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-white mb-6"
            style={{ background: `linear-gradient(135deg, var(--color-primary), var(--color-secondary))` }}>
            ✦ Premium Service
          </span>
          {section
            ? <EditableText value={data.headline || "Making Every Moment Extraordinary"} field="headline"
                sectionId={section.id} editable={editable} onFieldUpdate={onFieldUpdate}
                className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight" as="h1" style={hStyle} />
            : <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight" style={hStyle}>Making Every Moment Extraordinary</h1>
          }
          {section
            ? <EditableText value={data.subheadline || "A better way to experience quality."} field="subheadline"
                sectionId={section.id} editable={editable} onFieldUpdate={onFieldUpdate}
                className="mt-5 text-lg text-gray-500 max-w-xl mx-auto" as="p" />
            : <p className="mt-5 text-lg text-gray-500 max-w-xl mx-auto">A better way to experience quality.</p>
          }
          <div className="mt-8 flex flex-wrap gap-3 justify-center">
            {data.ctaText && (
              <a href="#contact" className="px-7 py-3.5 rounded-full font-bold text-white text-sm shadow-lg"
                style={{ background: `linear-gradient(135deg, var(--color-primary), var(--color-secondary))` }}>
                {data.ctaText}
              </a>
            )}
            {data.ctaText2 && (
              <a href="#services" className="px-7 py-3.5 rounded-full font-bold text-sm bg-white shadow-md border border-gray-100"
                style={{ color: "var(--color-primary)" }}>
                {data.ctaText2}
              </a>
            )}
          </div>
        </motion.div>
        {/* Floating stat pills */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-12 flex flex-wrap justify-center gap-3">
          {["500+ Clients", "15+ Years", "98% Satisfaction"].map((t, i) => (
            <span key={i} className="px-4 py-2 rounded-full text-xs font-semibold bg-white shadow-md border border-gray-100 text-gray-700">{t}</span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function VibrantServices({ section, editable, onFieldUpdate, theme, pdfMode }: {
  section?: PageSection; editable?: boolean;
  onFieldUpdate?: (id: string, f: string, v: string) => void; theme: TemplateTheme; pdfMode?: boolean;
}) {
  const { ref, visible: inView } = useSectionVisible(pdfMode);
  const data = (section?.data ?? {}) as { heading?: string; subheading?: string; items?: Array<{title: string; description: string; icon?: string}> };
  const services = (data.items ?? []).slice(0, 6);
  const hStyle: React.CSSProperties = theme.headingFont ? { fontFamily: theme.headingFont } : {};
  const cardColors = ["var(--color-primary)", "var(--color-secondary)", "var(--color-primary)"];

  return (
    <section ref={ref as React.LegacyRef<HTMLDivElement>} id="services" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }} className="text-center mb-14">
          {section
            ? <EditableText value={data.heading || "Our Services"} field="heading" sectionId={section.id}
                editable={editable} onFieldUpdate={onFieldUpdate}
                className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900" as="h2" style={hStyle} />
            : <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900" style={hStyle}>Our Services</h2>
          }
          {data.subheading && section && (
            <EditableText value={data.subheading} field="subheading" sectionId={section.id}
              editable={editable} onFieldUpdate={onFieldUpdate}
              className="mt-3 text-base text-gray-500 max-w-xl mx-auto" as="p" />
          )}
        </motion.div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((svc, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 28 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.08, ease: EASE }}
              className="rounded-3xl overflow-hidden bg-white border border-gray-100 shadow-sm hover:shadow-lg transition-shadow">
              <div className="h-2 w-full" style={{ background: cardColors[i % 3] }} />
              <div className="p-6">
                <div className="w-10 h-10 rounded-2xl flex items-center justify-center text-white text-sm font-bold mb-4"
                  style={{ background: cardColors[i % 3] }}>
                  {String(i + 1).padStart(2, "0")}
                </div>
                <h3 className="font-extrabold text-gray-900 text-base" style={hStyle}>{svc.title}</h3>
                <p className="mt-2 text-sm text-gray-500 leading-relaxed">{svc.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function VibrantAbout({ section, editable, onFieldUpdate, theme, pdfMode }: {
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
    <section ref={ref as React.LegacyRef<HTMLDivElement>} id="about" className="py-16 sm:py-24 bg-gray-50">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: EASE }}>
          {stats.length > 0 && (
            <div className="flex flex-wrap justify-center gap-4 mb-10">
              {stats.map((s, i) => (
                <div key={i} className="px-6 py-3 rounded-full font-bold text-white"
                  style={{ background: i % 2 === 0 ? "var(--color-primary)" : "var(--color-secondary)" }}>
                  <span className="text-lg">{s.v}</span>
                  <span className="ml-1.5 text-xs font-normal opacity-90">{s.l}</span>
                </div>
              ))}
            </div>
          )}
          {section
            ? <EditableText value={data.heading || "About Us"} field="heading" sectionId={section.id}
                editable={editable} onFieldUpdate={onFieldUpdate}
                className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900" as="h2" style={hStyle} />
            : <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900" style={hStyle}>About Us</h2>
          }
          {section
            ? <EditableText value={data.body || "We are passionate about delivering exceptional experiences."} field="body"
                sectionId={section.id} editable={editable} onFieldUpdate={onFieldUpdate}
                className="mt-5 text-base text-gray-600 max-w-2xl mx-auto leading-relaxed" as="p" />
            : <p className="mt-5 text-base text-gray-600 max-w-2xl mx-auto leading-relaxed">We are passionate about delivering exceptional experiences.</p>
          }
          {data.image && (
            <div className="mt-10 rounded-3xl overflow-hidden shadow-xl max-w-2xl mx-auto">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={data.image} alt="About" className="w-full h-64 sm:h-80 object-cover" />
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}

function VibrantTestimonials({ section, editable, onFieldUpdate, theme, pdfMode }: {
  section?: PageSection; editable?: boolean;
  onFieldUpdate?: (id: string, f: string, v: string) => void; theme: TemplateTheme; pdfMode?: boolean;
}) {
  const { ref, visible: inView } = useSectionVisible(pdfMode);
  const data = (section?.data ?? {}) as { heading?: string; items?: Array<{name: string; role?: string; quote: string; rating?: number}> };
  const items = (data.items ?? []).slice(0, 3);
  const hStyle: React.CSSProperties = theme.headingFont ? { fontFamily: theme.headingFont } : {};

  return (
    <section ref={ref as React.LegacyRef<HTMLDivElement>} id="testimonials" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }} className="text-center mb-12">
          {section
            ? <EditableText value={data.heading || "Loved By Our Clients"} field="heading" sectionId={section.id}
                editable={editable} onFieldUpdate={onFieldUpdate}
                className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900" as="h2" style={hStyle} />
            : <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900" style={hStyle}>Loved By Our Clients</h2>
          }
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {items.map((item, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1, ease: EASE }}
              className="rounded-3xl bg-white border border-gray-100 p-6 shadow-sm hover:shadow-lg transition-shadow">
              <p className="text-4xl font-extrabold leading-none mb-3" style={{ color: "var(--color-primary)" }}>&ldquo;</p>
              <StarRating rating={item.rating ?? 5} />
              <p className="mt-3 text-gray-700 text-sm leading-relaxed italic">{`"${item.quote}"`}</p>
              <div className="mt-4 flex items-center gap-3">
                <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold"
                  style={{ background: i % 2 === 0 ? "var(--color-primary)" : "var(--color-secondary)" }}>
                  {item.name[0]}
                </div>
                <div>
                  <p className="font-bold text-sm text-gray-900">{item.name}</p>
                  {item.role && <p className="text-xs text-gray-400">{item.role}</p>}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function VibrantContact({ section, editable, onFieldUpdate, theme, pdfMode }: {
  section?: PageSection; editable?: boolean;
  onFieldUpdate?: (id: string, f: string, v: string) => void; theme: TemplateTheme; pdfMode?: boolean;
}) {
  const { ref, visible: inView } = useSectionVisible(pdfMode);
  const data = (section?.data ?? {}) as { heading?: string; subheading?: string; phone?: string; email?: string; address?: string; ctaText?: string };
  const hStyle: React.CSSProperties = theme.headingFont ? { fontFamily: theme.headingFont } : {};

  return (
    <section ref={ref as React.LegacyRef<HTMLDivElement>} id="contact" className="py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 overflow-hidden rounded-3xl grid grid-cols-1 lg:grid-cols-2 shadow-xl">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, ease: EASE }}
          className="p-8 sm:p-12 flex flex-col justify-center text-white"
          style={{ background: `linear-gradient(135deg, var(--color-primary), var(--color-secondary))` }}>
          {section
            ? <EditableText value={data.heading || "Let's Connect"} field="heading" sectionId={section.id}
                editable={editable} onFieldUpdate={onFieldUpdate}
                className="text-2xl sm:text-3xl font-extrabold" as="h2" style={hStyle} />
            : <h2 className="text-2xl sm:text-3xl font-extrabold" style={hStyle}>{"Let's Connect"}</h2>
          }
          {data.subheading && (
            <p className="mt-3 text-white/80 text-sm">{data.subheading}</p>
          )}
          <div className="mt-8 space-y-3 text-sm">
            {data.phone && <p className="flex items-center gap-2 text-white/90">📞 {data.phone}</p>}
            {data.email && <p className="flex items-center gap-2 text-white/90">✉️ {data.email}</p>}
            {data.address && <p className="flex items-center gap-2 text-white/90">📍 {data.address}</p>}
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 20 }} animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, ease: EASE }}
          className="p-8 sm:p-12 bg-white space-y-4">
          <input placeholder="Your Name" className="w-full rounded-2xl border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:ring-2" />
          <input placeholder="Email or Phone" className="w-full rounded-2xl border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:ring-2" />
          <textarea rows={4} placeholder="Your Message" className="w-full rounded-2xl border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:ring-2 resize-none" />
          <button className="w-full py-3.5 rounded-2xl font-bold text-white text-sm"
            style={{ background: `linear-gradient(135deg, var(--color-primary), var(--color-secondary))` }}>
            {data.ctaText || "Send Message"}
          </button>
        </motion.div>
      </div>
    </section>
  );
}

export function TemplateVibrant({ sections, settings, theme, editable, pdfMode, onFieldUpdate }: TemplateProps) {
  useEffect(() => {
    if (!theme.fontUrl) return;
    const id = `gfont-vib-${theme.templateId}`;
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
      <VibrantHeader section={getSec(sections, "header")} settings={settings} {...props} />
      <VibrantHero section={getSec(sections, "hero")} {...props} />
      <VibrantServices section={getSec(sections, "services")} {...props} />
      <VibrantAbout section={getSec(sections, "about")} {...props} />
      <VibrantTestimonials section={getSec(sections, "testimonials")} {...props} />
      {getSec(sections, "map") && (
        <MapSection section={getSec(sections, "map")!} theme={theme} editable={editable} pdfMode={pdfMode} onFieldUpdate={onFieldUpdate} />
      )}
      <VibrantContact section={getSec(sections, "contact")} {...props} />
      <footer className="py-8" style={{ background: "var(--color-primary)" }}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6 text-center">
          <p className="text-white font-bold" style={{ fontFamily: theme.headingFont }}>{(getSec(sections, "footer")?.data as {businessName?: string})?.businessName || "Your Brand"}</p>
          <p className="text-white/60 text-xs mt-1">© {new Date().getFullYear()} All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
