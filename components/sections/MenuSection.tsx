"use client";

import { motion } from "framer-motion";
import type { PageSection } from "@/lib/types";
import { useSectionVisible } from "@/lib/useSectionVisible";
import type { TemplateTheme } from "@/lib/templateThemes";
import { EditableText } from "./EditableText";

interface MenuItem {
  name: string;
  description: string;
  price?: string;
  badge?: string; // e.g. "Chef's Pick", "Vegan", "Spicy"
}

interface MenuCategory {
  category: string;
  items: MenuItem[];
}

interface Props {
  section: PageSection;
  theme?: TemplateTheme;
  editable?: boolean;
  pdfMode?: boolean;
  onFieldUpdate?: (sectionId: string, field: string, value: string) => void;
}

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function MenuSection({ section, theme, editable, pdfMode, onFieldUpdate }: Props) {
  const { ref, visible: inView } = useSectionVisible(pdfMode);

  const data = section.data as {
    heading?: string;
    subheading?: string;
    categories?: MenuCategory[];
  };

  const dark = theme?.dark ?? false;
  const textColor = dark ? "text-gray-100" : "text-gray-900";
  const subColor = dark ? "text-gray-400" : "text-gray-600";
  const hFont = theme?.headingFont;
  const hStyle: React.CSSProperties = hFont ? { fontFamily: hFont } : {};
  const headingExtra = theme?.headingClass ?? "";
  const cardClass = theme?.cardClass ?? "bg-white rounded-2xl border border-gray-100";

  const speed = theme?.animSpeed;
  const baseDur = speed === "slow" ? 0.7 : speed === "fast" ? 0.35 : 0.5;

  const categories: MenuCategory[] = data.categories || [
    {
      category: "Starters",
      items: [
        { name: "Bruschetta al Pomodoro", description: "Toasted bread with fresh tomatoes, garlic, and basil", price: "$12" },
        { name: "Burrata e Prosciutto", description: "Creamy burrata with prosciutto di Parma and fig jam", price: "$18", badge: "Chef's Pick" },
        { name: "Zuppa del Giorno", description: "Daily soup with artisan bread", price: "$10" },
      ],
    },
    {
      category: "Mains",
      items: [
        { name: "Risotto ai Funghi Porcini", description: "Arborio rice with porcini mushrooms, Parmigiano Reggiano", price: "$28", badge: "Signature" },
        { name: "Branzino al Forno", description: "Whole roasted sea bass, capers, olives, cherry tomatoes", price: "$34" },
        { name: "Tagliata di Manzo", description: "Sliced prime beef with arugula, cherry tomatoes, shaved Parmigiano", price: "$38" },
      ],
    },
    {
      category: "Desserts",
      items: [
        { name: "Tiramisù Classico", description: "House-made with Savoiardi, mascarpone, espresso", price: "$14", badge: "Must Try" },
        { name: "Panna Cotta", description: "Vanilla cream with seasonal berry compote", price: "$12" },
      ],
    },
  ];

  const sectionBg = dark
    ? "bg-[#09090f]"
    : "bg-[var(--color-primary)]/3";

  return (
    <section id="menu" className={`px-4 sm:px-6 py-12 sm:py-20 ${sectionBg}`} ref={ref}>
      <div className="mx-auto max-w-3xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <EditableText
            value={data.heading || "Our Menu"}
            field="heading"
            sectionId={section.id}
            editable={editable}
            onFieldUpdate={onFieldUpdate}
            className={`text-4xl md:text-5xl font-bold ${textColor} ${headingExtra}`}
            as="h2"
            style={hStyle}
          />
          {data.subheading && (
            <EditableText
              value={data.subheading}
              field="subheading"
              sectionId={section.id}
              editable={editable}
              onFieldUpdate={onFieldUpdate}
              className={`mt-3 text-base italic ${subColor}`}
              as="p"
            />
          )}
          <div
            className="mx-auto mt-5 h-px w-16"
            style={{ background: `linear-gradient(90deg, transparent, var(--color-primary), transparent)` }}
          />
        </motion.div>

        {/* Menu Categories */}
        <div className="space-y-12">
          {categories.map((cat, ci) => (
            <motion.div
              key={ci}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: baseDur, delay: ci * 0.15, ease: EASE }}
            >
              {/* Category Label */}
              <div className="flex items-center gap-4 mb-6">
                <div className="h-px flex-1" style={{ background: dark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)" }} />
                <span
                  className="shrink-0 text-xs font-bold uppercase tracking-[0.2em] px-4 py-1 rounded-full"
                  style={{
                    color: "var(--color-primary)",
                    background: dark ? "rgba(255,255,255,0.04)" : "var(--color-primary)10",
                    border: `1px solid var(--color-primary)30`,
                    fontFamily: hFont,
                  }}
                >
                  {cat.category}
                </span>
                <div className="h-px flex-1" style={{ background: dark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)" }} />
              </div>

              {/* Menu Items */}
              <div className="space-y-4">
                {cat.items.map((item, ii) => (
                  <motion.div
                    key={ii}
                    initial={{ opacity: 0, x: -16 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: baseDur * 0.9, delay: ci * 0.15 + ii * 0.08, ease: EASE }}
                    className={`p-5 ${cardClass} group hover:shadow-md transition-shadow`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className={`font-semibold text-base ${textColor}`} style={hStyle}>
                            {item.name}
                          </span>
                          {item.badge && (
                            <span
                              className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full"
                              style={{
                                background: "var(--color-secondary)",
                                color: dark ? "#000" : "#fff",
                              }}
                            >
                              {item.badge}
                            </span>
                          )}
                        </div>
                        <p className={`mt-1 text-sm leading-relaxed ${subColor}`}>{item.description}</p>
                      </div>
                      {item.price && (
                        <span
                          className="shrink-0 font-bold text-base tabular-nums"
                          style={{ color: "var(--color-primary)", fontFamily: hFont }}
                        >
                          {item.price}
                        </span>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Footer note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className={`mt-12 text-center text-xs italic ${subColor}`}
        >
          Prices subject to change. Please inform your server of any allergies.
        </motion.p>
      </div>
    </section>
  );
}
