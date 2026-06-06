"use client";

import { motion } from "framer-motion";
import type { PageSection } from "@/lib/types";
import { useSectionVisible } from "@/lib/useSectionVisible";
import type { TemplateTheme } from "@/lib/templateThemes";
import { Phone, Mail, MessageCircle } from "@/components/icons";

interface Props {
  section: PageSection;
  theme?: TemplateTheme;
  editable?: boolean;
  pdfMode?: boolean;
  onFieldUpdate?: (sectionId: string, field: string, value: string) => void;
}

export function ContactSection({ section, theme, pdfMode }: Props) {
  const { ref, visible: inView } = useSectionVisible(pdfMode);

  const data = section.data as {
    phone?: string;
    email?: string;
    whatsapp?: string;
  };

  const dark = theme?.dark ?? false;
  const textColor = dark ? "text-gray-300" : "text-gray-600";
  const headColor = dark ? "text-white" : "text-gray-900";
  const headingExtra = theme?.headingClass ?? "";
  const cardClass = theme?.cardClass ?? "rounded-2xl border border-gray-100 bg-white shadow-sm";

  return (
    <section id="contact" className="px-6 py-20" ref={ref}>
      <motion.div
        className="mx-auto max-w-xl text-center"
        initial={{ opacity: 0, y: 24 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <h2 className={`mb-8 text-3xl md:text-4xl font-bold ${headColor} ${headingExtra}`}>
          Get in Touch
        </h2>
        <div className={`mb-8 space-y-4 ${cardClass} p-6`}>
          {data.phone && (
            <a href={`tel:${data.phone}`} className={`flex items-center justify-center gap-3 ${textColor} hover:text-[var(--color-primary)] transition`}>
              <Phone className="h-5 w-5 text-[var(--color-primary)]" />
              <span className="font-medium">{data.phone}</span>
            </a>
          )}
          {data.email && (
            <a href={`mailto:${data.email}`} className={`flex items-center justify-center gap-3 ${textColor} hover:text-[var(--color-primary)] transition`}>
              <Mail className="h-5 w-5 text-[var(--color-primary)]" />
              <span className="font-medium">{data.email}</span>
            </a>
          )}
        </div>
        {data.whatsapp && (
          <motion.a
            href={`https://wa.me/91${data.whatsapp.replace(/\D/g, "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 rounded-full bg-[#25D366] px-8 py-3.5 font-bold text-white shadow-lg shadow-green-200"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
          >
            <MessageCircle className="h-5 w-5" />
            Chat on WhatsApp
          </motion.a>
        )}
      </motion.div>
    </section>
  );
}
