"use client";

import { motion } from "framer-motion";
import type { PageSection } from "@/lib/types";
import { useSectionVisible } from "@/lib/useSectionVisible";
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

import { ServiceIcon } from "@/components/icons";

type ServiceItem = { icon?: string; title: string; description: string };

export function ServicesSection({ section, theme, editable, pdfMode, onFieldUpdate }: Props) {
  const { ref, visible: inView } = useSectionVisible(pdfMode);

  const data = section.data as {
    heading?: string;
    items?: ServiceItem[];
  };

  const layout = theme?.servicesLayout ?? "grid";
  const cardClass = theme?.cardClass ?? "rounded-2xl border border-gray-100 bg-white shadow-sm";
  const iconBgClass = theme?.serviceIconBg ?? "bg-[var(--color-primary)]/10 text-[var(--color-primary)]";
  const headingExtra = theme?.headingClass ?? "";
  const dark = theme?.dark ?? false;
  const textColor = dark ? "text-gray-100" : "text-gray-900";
  const subColor = dark ? "text-gray-400" : "text-gray-600";
  const hFont = theme?.headingFont;
  const hStyle: React.CSSProperties = hFont ? { fontFamily: hFont } : {};

  const speed = theme?.animSpeed;
  const baseDur = speed === "fast" ? 0.35 : speed === "slow" ? 0.7 : 0.55;

  const container = { hidden: {}, visible: { transition: { staggerChildren: speed === "fast" ? 0.07 : 0.1 } } };
  const cardAnim = {
    hidden: { opacity: 0, y: 28 },
    visible: { opacity: 1, y: 0, transition: { duration: baseDur, ease: EASE } },
  };
  const springEase: [number, number, number, number] = [0.34, 1.56, 0.64, 1];
  const cardAnimExplosive = {
    hidden: { opacity: 0, scale: 0.7, y: 30 },
    visible: { opacity: 1, scale: 1, y: 0, transition: { duration: baseDur, ease: springEase } },
  };
  const cardVariant = theme?.animVariant === "explosive" ? cardAnimExplosive : cardAnim;

  const items: ServiceItem[] = data.items || [];

  /* ── NUMBERED list (Professional / Minimal) ──────────────────────────── */
  if (layout === "numbered") {
    return (
      <section id="services" className="px-4 sm:px-6 py-12 sm:py-20" ref={ref}>
        <div className="mx-auto max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }} className="mb-14"
          >
            <EditableText
              value={data.heading || "Our Services"} field="heading" sectionId={section.id}
              editable={editable} onFieldUpdate={onFieldUpdate}
              className={`text-3xl md:text-4xl font-bold ${textColor} ${headingExtra}`}
              as="h2" style={hStyle}
            />
            <div className="mt-4 h-0.5 w-12" style={{ background: "var(--color-primary)" }} />
          </motion.div>
          <div>
            {items.map((svc, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }} animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: baseDur, delay: i * 0.1, ease: EASE }}
                className="flex gap-8 py-8 border-b"
                style={{ borderColor: dark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)" }}
              >
                {/* Number */}
                <div
                  className="shrink-0 text-4xl font-bold tabular-nums"
                  style={{ color: "var(--color-primary)", opacity: 0.3, fontFamily: hFont, minWidth: 48 }}
                >
                  {String(i + 1).padStart(2, "0")}
                </div>
                <div className="flex-1">
                  <h3 className={`text-xl font-semibold mb-2 ${textColor}`} style={hStyle}>{svc.title}</h3>
                  <p className={`text-base leading-relaxed ${subColor}`}>{svc.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  /* ── MENU (Restaurant / Cafe) ────────────────────────────────────────── */
  if (layout === "menu") {
    return (
      <section id="services" className="px-4 sm:px-6 py-12 sm:py-20" ref={ref}>
        <div className="mx-auto max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }} className="mb-14 text-center"
          >
            <EditableText
              value={data.heading || "Our Menu"} field="heading" sectionId={section.id}
              editable={editable} onFieldUpdate={onFieldUpdate}
              className={`text-3xl md:text-5xl font-bold ${textColor} ${headingExtra}`}
              as="h2" style={hStyle}
            />
            <div className="mt-4 mx-auto w-24 h-0.5" style={{ background: "var(--color-secondary)" }} />
          </motion.div>
          <div className="space-y-0">
            {items.map((svc, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: baseDur, delay: i * 0.09, ease: EASE }}
                className="py-6 border-b flex items-start gap-4"
                style={{ borderColor: dark ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.07)" }}
              >
                {/* Icon */}
                <div className={`shrink-0 flex h-10 w-10 items-center justify-center rounded-full text-lg ${iconBgClass}`}>
                  <ServiceIcon name={svc.icon || "star"} className="h-5 w-5" />
                </div>
                {/* Title + dotted line + description */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-baseline gap-2">
                    <h3 className={`font-bold text-lg shrink-0 ${textColor}`} style={hStyle}>{svc.title}</h3>
                    <div className="flex-1 border-b border-dotted" style={{ borderColor: dark ? "rgba(255,255,255,0.15)" : "rgba(0,0,0,0.15)", marginBottom: 3 }} />
                  </div>
                  <p className={`text-sm mt-1 leading-relaxed ${subColor}`}>{svc.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  /* ── FEATURE alternating (Tech / Education) ──────────────────────────── */
  if (layout === "feature") {
    return (
      <section id="services" className="px-4 sm:px-6 py-12 sm:py-20" ref={ref}>
        <div className="mx-auto max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }} className="mb-16 text-center"
          >
            <EditableText
              value={data.heading || "What We Offer"} field="heading" sectionId={section.id}
              editable={editable} onFieldUpdate={onFieldUpdate}
              className={`text-3xl md:text-4xl font-bold ${textColor} ${headingExtra}`}
              as="h2" style={hStyle}
            />
          </motion.div>
          <div className="space-y-16">
            {items.map((svc, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: baseDur + 0.1, delay: i * 0.12, ease: EASE }}
                className={`flex flex-col md:flex-row gap-10 items-center ${i % 2 === 1 ? "md:flex-row-reverse" : ""}`}
              >
                {/* Visual panel */}
                <div
                  className="shrink-0 w-full md:w-64 h-48 rounded-2xl flex items-center justify-center text-5xl"
                  style={{
                    background: `linear-gradient(135deg, var(--color-primary)22, var(--color-secondary)22)`,
                    border: `1px solid var(--color-primary)30`,
                  }}
                >
                  <span><ServiceIcon name={svc.icon || "star"} className="h-5 w-5" /></span>
                </div>
                {/* Text */}
                <div className="flex-1">
                  <div className="h-1 w-10 mb-4 rounded-full" style={{ background: "var(--color-primary)" }} />
                  <h3 className={`text-2xl font-bold mb-3 ${textColor}`} style={hStyle}>{svc.title}</h3>
                  <p className={`text-base leading-relaxed ${subColor}`}>{svc.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  /* ── LARGE-CARDS 2-col (Bold / Glamour / Real Estate) ───────────────── */
  if (layout === "large-cards") {
    return (
      <section id="services" className="px-4 sm:px-6 py-12 sm:py-20" ref={ref}>
        <div className="mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }} className="mb-14 text-center"
          >
            <EditableText
              value={data.heading || "Our Services"} field="heading" sectionId={section.id}
              editable={editable} onFieldUpdate={onFieldUpdate}
              className={`text-3xl md:text-4xl font-bold ${textColor} ${headingExtra}`}
              as="h2" style={hStyle}
            />
          </motion.div>
          <motion.div
            className="grid gap-6 sm:grid-cols-2"
            variants={container} initial="hidden" animate={inView ? "visible" : "hidden"}
          >
            {items.map((svc, i) => (
              <motion.div
                key={i} variants={cardVariant}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className={`overflow-hidden ${cardClass}`}
              >
                {/* Colored header strip */}
                <div
                  className="px-6 py-5 flex items-center gap-4"
                  style={{ background: `linear-gradient(135deg, var(--color-primary)22, var(--color-secondary)22)` }}
                >
                  <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-xl text-2xl ${iconBgClass}`}>
                    <ServiceIcon name={svc.icon || "star"} className="h-5 w-5" />
                  </div>
                  <h3 className={`text-xl font-bold ${textColor}`} style={hStyle}>{svc.title}</h3>
                </div>
                {/* Body */}
                <div className="px-6 py-5">
                  <p className={`text-sm leading-relaxed ${subColor}`}>{svc.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    );
  }

  /* ── GRID (default: Medical / Retail / etc.) ─────────────────────────── */
  return (
    <section id="services" className="px-4 sm:px-6 py-12 sm:py-20" ref={ref}>
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }} className="mb-12 text-center"
        >
          <EditableText
            value={data.heading || "Our Services"} field="heading" sectionId={section.id}
            editable={editable} onFieldUpdate={onFieldUpdate}
            className={`text-3xl md:text-4xl font-bold ${textColor} ${headingExtra}`}
            as="h2" style={hStyle}
          />
        </motion.div>
        <motion.div
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          variants={container} initial="hidden" animate={inView ? "visible" : "hidden"}
        >
          {items.map((svc, i) => (
            <motion.div
              key={i} variants={cardVariant}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className={`p-6 transition ${cardClass}`}
            >
              <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl text-2xl ${iconBgClass}`}>
                <ServiceIcon name={svc.icon || "star"} className="h-5 w-5" />
              </div>
              <h3 className={`mb-2 text-lg font-semibold ${textColor}`} style={hStyle}>{svc.title}</h3>
              <p className={`text-sm leading-relaxed ${subColor}`}>{svc.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
