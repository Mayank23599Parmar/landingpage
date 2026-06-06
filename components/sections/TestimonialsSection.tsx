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

export function TestimonialsSection({ section, theme, editable, pdfMode, onFieldUpdate }: Props) {
  const { ref, visible: inView } = useSectionVisible(pdfMode);

  const data = section.data as {
    heading?: string;
    items?: { name: string; text: string; rating: number }[];
  };

  const dark = theme?.dark ?? false;
  const textColor = dark ? "text-gray-100" : "text-gray-900";
  const subColor = dark ? "text-gray-300" : "text-gray-600";
  const headingExtra = theme?.headingClass ?? "";
  const cardClass = theme?.cardClass ?? "rounded-2xl border border-gray-100 bg-white shadow-sm";

  const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
  const container = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12 } },
  };
  const cardAnim = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
  };

  return (
    <section className="px-6 py-20" ref={ref}>
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <EditableText
            value={data.heading || "What Customers Say"}
            field="heading"
            sectionId={section.id}
            editable={editable}
            onFieldUpdate={onFieldUpdate}
            className={`text-3xl md:text-4xl font-bold ${textColor} ${headingExtra}`}
            as="h2"
          />
        </motion.div>

        <motion.div
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          variants={container}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {(data.items || []).map((t, i) => (
            <motion.div key={i} variants={cardAnim} className={`p-6 ${cardClass}`}>
              <div className="mb-3">
                <StarRating rating={t.rating} />
              </div>
              <p className={`mb-4 text-sm leading-relaxed ${subColor}`}>&ldquo;{t.text}&rdquo;</p>
              <p className={`font-semibold text-sm ${textColor}`}>— {t.name}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
