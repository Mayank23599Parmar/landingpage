"use client";

import { motion } from "framer-motion";
import type { PageSection } from "@/lib/types";
import { useSectionVisible } from "@/lib/useSectionVisible";
import type { TemplateTheme } from "@/lib/templateThemes";
import { EditableText } from "./EditableText";

interface GalleryItem {
  src: string;
  alt?: string;
  caption?: string;
  span?: "wide" | "tall" | "normal"; // grid span hint
}

interface Props {
  section: PageSection;
  theme?: TemplateTheme;
  editable?: boolean;
  pdfMode?: boolean;
  onFieldUpdate?: (sectionId: string, field: string, value: string) => void;
}

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

// Curated Unsplash photos per "style" bucket
const SALON_PHOTOS = [
  "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=800&q=80",
  "https://images.unsplash.com/photo-1562322140-8baeececf3df?w=800&q=80",
  "https://images.unsplash.com/photo-1595867818082-083862f3d630?w=800&q=80",
  "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=800&q=80",
  "https://images.unsplash.com/photo-1487412947147-5cebf100d293?w=800&q=80",
  "https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=800&q=80",
];

const CREATIVE_PHOTOS = [
  "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
  "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=800&q=80",
  "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
  "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=800&q=80",
  "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&q=80",
  "https://images.unsplash.com/photo-1601925228008-dca3ed74f9c2?w=800&q=80",
];

const RETAIL_PHOTOS = [
  "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80",
  "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=800&q=80",
  "https://images.unsplash.com/photo-1523381294911-8d3cead13475?w=800&q=80",
  "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800&q=80",
  "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80",
  "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=800&q=80",
];

function getDefaultPhotos(industry?: string): GalleryItem[] {
  const photos =
    industry === "creative" ? CREATIVE_PHOTOS
    : industry === "retail" ? RETAIL_PHOTOS
    : SALON_PHOTOS;

  const spans: Array<"wide" | "tall" | "normal"> = ["wide", "normal", "tall", "normal", "wide", "normal"];
  return photos.map((src, i) => ({
    src,
    alt: `Gallery photo ${i + 1}`,
    span: spans[i % spans.length],
  }));
}

export function GallerySection({ section, theme, editable, pdfMode, onFieldUpdate }: Props) {
  const { ref, visible: inView } = useSectionVisible(pdfMode);

  const data = section.data as {
    heading?: string;
    subheading?: string;
    items?: GalleryItem[];
    industry?: string;
  };

  const dark = theme?.dark ?? false;
  const textColor = dark ? "text-gray-100" : "text-gray-900";
  const subColor = dark ? "text-gray-400" : "text-gray-600";
  const hFont = theme?.headingFont;
  const hStyle: React.CSSProperties = hFont ? { fontFamily: hFont } : {};
  const headingExtra = theme?.headingClass ?? "";
  const speed = theme?.animSpeed;
  const baseDur = speed === "slow" ? 0.7 : speed === "fast" ? 0.35 : 0.5;

  const items: GalleryItem[] = (data.items && data.items.length > 0)
    ? data.items
    : getDefaultPhotos(data.industry);

  const sectionBg = dark ? "bg-[#0a0a12]" : "bg-white";

  return (
    <section id="gallery" className={`px-4 sm:px-6 py-12 sm:py-20 ${sectionBg}`} ref={ref}>
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <EditableText
            value={data.heading || "Our Work"}
            field="heading"
            sectionId={section.id}
            editable={editable}
            onFieldUpdate={onFieldUpdate}
            className={`text-3xl md:text-4xl font-bold ${textColor} ${headingExtra}`}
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
              className={`mt-3 text-base ${subColor}`}
              as="p"
            />
          )}
          <div className="mt-4 mx-auto h-1 w-14 rounded-full" style={{ background: "var(--color-primary)" }} />
        </motion.div>

        {/* Masonry-style grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4 auto-rows-[140px] sm:auto-rows-[180px] md:auto-rows-[200px]">
          {items.map((item, i) => {
            const colSpan = item.span === "wide" ? "col-span-2" : "col-span-1";
            const rowSpan = item.span === "tall" ? "row-span-2" : "row-span-1";

            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: baseDur, delay: i * 0.07, ease: EASE }}
                className={`relative overflow-hidden rounded-2xl group cursor-pointer ${colSpan} ${rowSpan}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.src}
                  alt={item.alt || ""}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300" />
                {item.caption && (
                  <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <p className="text-white text-sm font-medium">{item.caption}</p>
                  </div>
                )}
                {/* Corner accent */}
                <div
                  className="absolute top-3 right-3 w-2 h-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: "var(--color-primary)" }}
                />
              </motion.div>
            );
          })}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-10 text-center"
        >
          <p className={`text-sm ${subColor}`}>
            Follow us for more —
            <span className="ml-1 font-semibold" style={{ color: "var(--color-primary)" }}>
              @yourbusiness
            </span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
