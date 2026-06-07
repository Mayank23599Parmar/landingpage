"use client";

import { motion } from "framer-motion";
import type { PageSection } from "@/lib/types";
import { useSectionVisible } from "@/lib/useSectionVisible";
import type { TemplateTheme } from "@/lib/templateThemes";
import { EditableText } from "./EditableText";
import { getAboutPlaceholderImage } from "@/lib/placeholders";

interface Props {
  section: PageSection;
  theme?: TemplateTheme;
  editable?: boolean;
  pdfMode?: boolean;
  onFieldUpdate?: (sectionId: string, field: string, value: string) => void;
  industry?: string;
}

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

function DefaultAboutImage({ industry }: { industry?: string }) {
  const src = getAboutPlaceholderImage(industry);
  return (
    <div className="relative h-full min-h-[280px] w-full overflow-hidden rounded-2xl shadow-lg">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="About our business" className="h-full w-full object-cover" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(0,0,0,0.08) 100%)",
        }}
      />
      {/* Skeleton shimmer overlay */}
      <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    </div>
  );
}

export function AboutSection({ section, theme, editable, pdfMode, onFieldUpdate, industry }: Props) {
  const { ref, visible: inView } = useSectionVisible(pdfMode);

  const data = section.data as {
    heading?: string;
    body?: string;
    image?: string | null;
    stats?: { value: string; label: string }[];
  };

  const layout = theme?.aboutLayout ?? "split";
  const dark = theme?.dark ?? false;
  const textColor = dark ? "text-gray-100" : "text-gray-900";
  const subColor = dark ? "text-gray-400" : "text-gray-600";
  const headingExtra = theme?.headingClass ?? "";
  const statStyle = theme?.statStyle ?? "plain";
  const cardClass = theme?.cardClass ?? "rounded-xl border border-gray-100 bg-white shadow-sm";
  const hFont = theme?.headingFont;
  const hStyle: React.CSSProperties = hFont ? { fontFamily: hFont } : {};

  const speed = theme?.animSpeed;
  const baseDur = speed === "slow" ? 0.8 : speed === "fast" ? 0.4 : 0.65;

  const stats = data.stats || [];

  const AboutImage = () =>
    data.image ? (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={data.image}
        alt="About"
        className="h-full w-full max-h-96 rounded-2xl object-cover shadow-lg"
      />
    ) : (
      <DefaultAboutImage industry={industry} />
    );

  if (layout === "story") {
    const accentBg = dark ? "bg-stone-900/60" : "bg-[var(--color-primary)]/5";

    return (
      <section id="about" className={`px-6 py-20 ${accentBg}`} ref={ref}>
        <div className="mx-auto max-w-5xl">
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8 }}
            className="mb-6 select-none text-8xl leading-none"
            style={{ color: "var(--color-primary)", opacity: 0.2, fontFamily: hFont }}
          >
            &ldquo;
          </motion.div>

          <div className="grid items-center gap-12 md:grid-cols-[1fr_320px]">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: baseDur, ease: EASE }}
            >
              <EditableText
                value={data.heading || "About Us"}
                field="heading"
                sectionId={section.id}
                editable={editable}
                onFieldUpdate={onFieldUpdate}
                className={`mb-6 text-2xl sm:text-3xl font-bold md:text-4xl ${textColor} ${headingExtra}`}
                as="h2"
                style={hStyle}
              />
              <EditableText
                value={data.body || "Tell your story here."}
                field="body"
                sectionId={section.id}
                editable={editable}
                onFieldUpdate={onFieldUpdate}
                className={`text-lg italic leading-relaxed ${subColor}`}
                as="p"
              />
              {stats.length > 0 && (
                <div className="mt-8 flex flex-wrap gap-6">
                  {stats.map((stat, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 16 }}
                      animate={inView ? { opacity: 1, y: 0 } : {}}
                      transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                    >
                      <div
                        className="text-3xl font-bold"
                        style={{ color: "var(--color-primary)", fontFamily: hFont }}
                      >
                        {stat.value}
                      </div>
                      <div className={`mt-1 text-xs ${subColor}`}>{stat.label}</div>
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: baseDur, delay: 0.2, ease: EASE }}
              className="h-72 overflow-hidden rounded-2xl"
            >
              <AboutImage />
            </motion.div>
          </div>
        </div>
      </section>
    );
  }

  if (layout === "centered") {
    return (
      <section id="about" className="px-6 py-20" ref={ref}>
        <div className="mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: baseDur }}
            className="mb-12 h-56 overflow-hidden rounded-2xl"
          >
            <AboutImage />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: baseDur, delay: 0.15 }}
          >
            <EditableText
              value={data.heading || "About Us"}
              field="heading"
              sectionId={section.id}
              editable={editable}
              onFieldUpdate={onFieldUpdate}
              className={`mb-5 text-2xl sm:text-3xl font-bold md:text-4xl ${textColor} ${headingExtra}`}
              as="h2"
              style={hStyle}
            />
            <EditableText
              value={data.body || "Tell your story here."}
              field="body"
              sectionId={section.id}
              editable={editable}
              onFieldUpdate={onFieldUpdate}
              className={`mx-auto max-w-2xl text-lg leading-relaxed ${subColor}`}
              as="p"
            />
          </motion.div>

          {stats.length > 0 && (
            <div className="mx-auto mt-10 grid max-w-lg grid-cols-3 gap-4">
              {stats.map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                  className={
                    statStyle === "card"
                      ? `p-4 text-center ${cardClass}`
                      : statStyle === "pill"
                        ? "rounded-full bg-[var(--color-primary)]/10 px-2 py-3 text-center"
                        : "text-center"
                  }
                >
                  <div
                    className="text-2xl font-bold"
                    style={{ color: "var(--color-primary)", fontFamily: hFont }}
                  >
                    {stat.value}
                  </div>
                  <div className={`mt-1 text-xs ${subColor}`}>{stat.label}</div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>
    );
  }

  return (
    <section id="about" className="px-6 py-20" ref={ref}>
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2 lg:items-center">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: baseDur, ease: EASE }}
        >
          <EditableText
            value={data.heading || "About Us"}
            field="heading"
            sectionId={section.id}
            editable={editable}
            onFieldUpdate={onFieldUpdate}
            className={`mb-5 text-2xl sm:text-3xl font-bold md:text-4xl ${textColor} ${headingExtra}`}
            as="h2"
            style={hStyle}
          />
          <EditableText
            value={data.body || "Tell your story here."}
            field="body"
            sectionId={section.id}
            editable={editable}
            onFieldUpdate={onFieldUpdate}
            className={`text-base leading-relaxed ${subColor}`}
            as="p"
          />
          {stats.length > 0 && (
            <div className="mt-8 grid grid-cols-3 gap-4">
              {stats.map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                  className={
                    statStyle === "card"
                      ? `p-4 text-center ${cardClass}`
                      : statStyle === "pill"
                        ? "rounded-full bg-[var(--color-primary)]/10 px-2 py-3 text-center"
                        : "text-center"
                  }
                >
                  <div
                    className="text-2xl font-bold"
                    style={{ color: "var(--color-primary)", fontFamily: hFont }}
                  >
                    {stat.value}
                  </div>
                  <div className={`mt-1 text-xs ${subColor}`}>{stat.label}</div>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: baseDur, delay: 0.15, ease: EASE }}
          className="min-h-[280px]"
        >
          <AboutImage />
        </motion.div>
      </div>
    </section>
  );
}
