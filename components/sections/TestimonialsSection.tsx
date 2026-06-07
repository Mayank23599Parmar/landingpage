"use client";

import { motion } from "framer-motion";
import type { PageSection } from "@/lib/types";
import { useSectionVisible } from "@/lib/useSectionVisible";
import type { TemplateTheme } from "@/lib/templateThemes";
import { EditableText } from "./EditableText";
import { StarRating } from "@/components/icons";

interface Props {
  section: PageSection;
  theme?: TemplateTheme;
  editable?: boolean;
  pdfMode?: boolean;
  onFieldUpdate?: (sectionId: string, field: string, value: string) => void;
}

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function TestimonialsSection({ section, theme, editable, pdfMode, onFieldUpdate }: Props) {
  const { ref, visible: inView } = useSectionVisible(pdfMode);

  const data = section.data as {
    heading?: string;
    items?: { name: string; text: string; rating: number; avatar?: string | null }[];
  };

  const dark = theme?.dark ?? false;
  const textColor = dark ? "text-gray-100" : "text-gray-900";
  const subColor = dark ? "text-gray-300" : "text-gray-600";
  const headingExtra = theme?.headingClass ?? "";
  const cardClass = theme?.cardClass ?? "rounded-2xl border border-gray-100 bg-white shadow-sm";
  const hFont = theme?.headingFont;
  const hStyle: React.CSSProperties = hFont ? { fontFamily: hFont } : {};
  const speed = theme?.animSpeed;
  const baseDur = speed === "slow" ? 0.75 : speed === "fast" ? 0.4 : 0.55;

  const items = data.items || [];

  // Derive layout from aboutLayout theme property:
  // "story"   → large editorial wall-of-quotes
  // "centered" → billboard: one big featured quote + smaller row
  // "split"   → default 3-col card grid (current)
  const tLayout = theme?.aboutLayout ?? "split";

  const cardAnim = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: baseDur, ease: EASE } },
  };
  const container = { hidden: {}, visible: { transition: { staggerChildren: 0.13 } } };

  // ─────────────────────────────────────────────────────────────────────────
  // STORY layout → editorial "wall of quotes" — full-width quote blocks
  // Used by: restaurant, salon, real_estate, retail story variants
  // ─────────────────────────────────────────────────────────────────────────
  if (tLayout === "story") {
    const sectionBg = dark
      ? "bg-[#06060e]"
      : "bg-[var(--color-primary)]/4";

    return (
      <section className={`px-4 sm:px-6 py-12 sm:py-20 ${sectionBg}`} ref={ref}>
        <div className="mx-auto max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }} className="mb-14 text-center"
          >
            <EditableText
              value={data.heading || "What Our Clients Say"}
              field="heading" sectionId={section.id} editable={editable} onFieldUpdate={onFieldUpdate}
              className={`text-2xl sm:text-3xl md:text-4xl ${textColor} ${headingExtra}`}
              as="h2" style={hStyle}
            />
            <div className="mt-4 mx-auto h-1 w-16 rounded-full" style={{ background: "var(--color-secondary)" }} />
          </motion.div>

          <div className="space-y-6">
            {items.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -24 : 24 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: baseDur, delay: i * 0.12, ease: EASE }}
                className={`relative p-8 ${cardClass} overflow-hidden`}
              >
                {/* Large decorative quote mark */}
                <div
                  className="absolute top-4 right-6 text-7xl font-bold leading-none select-none pointer-events-none"
                  style={{ color: "var(--color-primary)", opacity: 0.12, fontFamily: hFont }}
                >
                  &ldquo;
                </div>
                <div className="mb-3">
                  <StarRating rating={t.rating} />
                </div>
                <p className={`text-base md:text-lg leading-relaxed italic mb-5 ${subColor}`}>
                  &ldquo;{t.text}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  {/* Avatar circle */}
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white shrink-0"
                    style={{ background: `linear-gradient(135deg,var(--color-primary),var(--color-secondary))` }}
                  >
                    {t.name.charAt(0).toUpperCase()}
                  </div>
                  <p className={`font-semibold text-sm ${textColor}`}>{t.name}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // ─────────────────────────────────────────────────────────────────────────
  // CENTERED layout → billboard: one hero quote large + remaining in a row
  // Used by: gym, tech, creative centered variants
  // ─────────────────────────────────────────────────────────────────────────
  if (tLayout === "centered") {
    const [first, ...rest] = items;
    const billboardBg = dark
      ? `linear-gradient(135deg,var(--color-primary)18,var(--color-secondary)18)`
      : `linear-gradient(135deg,var(--color-primary)08,var(--color-secondary)08)`;

    return (
      <section className="px-4 sm:px-6 py-12 sm:py-20" ref={ref}>
        <div className="mx-auto max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }} className="mb-12 text-center"
          >
            <EditableText
              value={data.heading || "What Clients Say"}
              field="heading" sectionId={section.id} editable={editable} onFieldUpdate={onFieldUpdate}
              className={`text-2xl sm:text-3xl md:text-4xl ${textColor} ${headingExtra}`}
              as="h2" style={hStyle}
            />
          </motion.div>

          {/* Billboard quote */}
          {first && (
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }} animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: baseDur + 0.1, ease: EASE }}
              className={`relative p-10 mb-8 overflow-hidden ${cardClass}`}
              style={{ background: billboardBg }}
            >
              {/* Giant quote mark */}
              <div
                className="absolute -top-2 left-6 text-[120px] font-bold leading-none select-none pointer-events-none"
                style={{ color: "var(--color-primary)", opacity: 0.1, fontFamily: hFont }}
              >
                &ldquo;
              </div>
              <div className="relative z-10">
                <StarRating rating={first.rating} />
                <p className={`mt-4 text-xl md:text-2xl leading-relaxed font-medium ${textColor}`} style={hStyle}>
                  &ldquo;{first.text}&rdquo;
                </p>
                <div className="mt-6 flex items-center gap-3">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center text-base font-bold text-white shrink-0"
                    style={{ background: `linear-gradient(135deg,var(--color-primary),var(--color-secondary))` }}
                  >
                    {first.name.charAt(0).toUpperCase()}
                  </div>
                  <p className={`font-bold ${textColor}`}>— {first.name}</p>
                </div>
              </div>
            </motion.div>
          )}

          {/* Remaining testimonials in a grid */}
          {rest.length > 0 && (
            <motion.div
              className={`grid gap-4 ${rest.length === 1 ? "" : "md:grid-cols-2"}`}
              variants={container} initial="hidden" animate={inView ? "visible" : "hidden"}
            >
              {rest.map((t, i) => (
                <motion.div key={i} variants={cardAnim} className={`p-6 ${cardClass}`}>
                  <StarRating rating={t.rating} />
                  <p className={`mt-3 mb-4 text-sm leading-relaxed ${subColor}`}>&ldquo;{t.text}&rdquo;</p>
                  <p className={`font-semibold text-sm ${textColor}`}>— {t.name}</p>
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>
      </section>
    );
  }

  // ─────────────────────────────────────────────────────────────────────────
  // SPLIT layout (default) → 3-col card grid
  // ─────────────────────────────────────────────────────────────────────────
  return (
    <section className="px-4 sm:px-6 py-12 sm:py-20" ref={ref}>
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }} className="mb-12 text-center"
        >
          <EditableText
            value={data.heading || "What Customers Say"}
            field="heading" sectionId={section.id} editable={editable} onFieldUpdate={onFieldUpdate}
            className={`text-2xl sm:text-3xl md:text-4xl font-bold ${textColor} ${headingExtra}`}
            as="h2" style={hStyle}
          />
          <div className="mt-3 mx-auto h-0.5 w-12" style={{ background: "var(--color-primary)" }} />
        </motion.div>

        <motion.div
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          variants={container} initial="hidden" animate={inView ? "visible" : "hidden"}
        >
          {items.map((t, i) => (
            <motion.div
              key={i} variants={cardAnim}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className={`p-6 ${cardClass}`}
            >
              <div className="mb-3 flex items-center justify-between">
                <StarRating rating={t.rating} />
                <div
                  className="text-3xl font-bold opacity-10 select-none leading-none"
                  style={{ color: "var(--color-primary)", fontFamily: hFont }}
                >
                  &ldquo;
                </div>
              </div>
              <p className={`mb-4 text-sm leading-relaxed ${subColor}`}>&ldquo;{t.text}&rdquo;</p>
              <div className="flex items-center gap-2 pt-3 border-t" style={{ borderColor: dark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.06)" }}>
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0"
                  style={{ background: `linear-gradient(135deg,var(--color-primary),var(--color-secondary))` }}
                >
                  {t.name.charAt(0).toUpperCase()}
                </div>
                <p className={`font-semibold text-sm ${textColor}`}>{t.name}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
