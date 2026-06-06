"use client";

import type { PageSection } from "@/lib/types";
import type { TemplateTheme } from "@/lib/templateThemes";
import { EditableText } from "./EditableText";

interface Props {
  section: PageSection;
  theme?: TemplateTheme;
  editable?: boolean;
  onFieldUpdate?: (sectionId: string, field: string, value: string) => void;
}

export function HeaderSection({ section, theme, editable, onFieldUpdate }: Props) {
  const data = section.data as {
    logo?: string | null;
    businessName?: string;
    tagline?: string;
    ctaText?: string;
    ctaPhone?: string;
  };

  const dark = theme?.dark ?? false;
  const btnClass =
    theme?.btnClass ??
    "rounded-full bg-[var(--color-primary)] px-5 py-2 text-sm font-semibold text-white";
  const hFont = theme?.headingFont;
  const animVariant = theme?.animVariant;

  // ─── BOLD MODERN: all-caps dark bar ─────────────────────────────────────
  if (animVariant === "explosive") {
    return (
      <header
        className="sticky top-0 z-50"
        style={{ background: "#000", borderBottom: "1px solid rgba(255,214,0,0.2)" }}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            {data.logo && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={data.logo} alt="Logo" className="h-9 w-9 rounded object-cover" />
            )}
            <div>
              <EditableText
                value={data.businessName || "BRAND NAME"} field="businessName"
                sectionId={section.id} editable={editable} onFieldUpdate={onFieldUpdate}
                className="block text-base font-black uppercase tracking-widest text-white"
                as="span" style={{ fontFamily: hFont }}
              />
              {data.tagline && (
                <EditableText
                  value={data.tagline} field="tagline"
                  sectionId={section.id} editable={editable} onFieldUpdate={onFieldUpdate}
                  className="text-[10px] uppercase tracking-widest text-yellow-400/70" as="span"
                />
              )}
            </div>
          </div>
          {data.ctaText && (
            <a href={data.ctaPhone ? `tel:${data.ctaPhone}` : "#contact"} className={btnClass}>
              {data.ctaText}
            </a>
          )}
        </div>
      </header>
    );
  }

  // ─── TECH / DARK headers ─────────────────────────────────────────────────
  if (dark) {
    return (
      <header
        className="sticky top-0 z-50"
        style={{
          background: "rgba(7,7,16,0.9)",
          backdropFilter: "blur(20px)",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            {data.logo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={data.logo} alt="Logo" className="h-9 w-9 rounded-full object-cover" />
            ) : (
              <div
                className="h-9 w-9 rounded-lg flex items-center justify-center text-xs font-bold text-white"
                style={{ background: "linear-gradient(135deg,var(--color-primary),var(--color-secondary))" }}
              >
                {(data.businessName || "B").charAt(0).toUpperCase()}
              </div>
            )}
            <div>
              <EditableText
                value={data.businessName || "Business Name"} field="businessName"
                sectionId={section.id} editable={editable} onFieldUpdate={onFieldUpdate}
                className="block text-base font-bold text-white" as="span"
                style={{ fontFamily: hFont }}
              />
              {data.tagline && (
                <EditableText
                  value={data.tagline} field="tagline"
                  sectionId={section.id} editable={editable} onFieldUpdate={onFieldUpdate}
                  className="text-xs text-gray-500" as="span"
                />
              )}
            </div>
          </div>
          {data.ctaText && (
            <a href={data.ctaPhone ? `tel:${data.ctaPhone}` : "#contact"} className={btnClass}>
              {data.ctaText}
            </a>
          )}
        </div>
      </header>
    );
  }

  // ─── LIGHT headers (professional / medical / beauty / retail / education)
  const borderStyle =
    theme?.servicesLayout === "numbered"
      ? "border-b border-gray-100"
      : "border-b border-gray-100";

  return (
    <header
      className={`sticky top-0 z-50 bg-white/95 backdrop-blur ${borderStyle}`}
      style={{ boxShadow: "0 1px 0 rgba(0,0,0,0.05)" }}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <div className="flex items-center gap-3">
          {data.logo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={data.logo} alt="Logo" className="h-10 w-10 rounded-full object-cover" />
          ) : (
            <div
              className="h-9 w-9 rounded-full flex items-center justify-center text-xs font-bold text-white"
              style={{ background: "linear-gradient(135deg,var(--color-primary),var(--color-secondary))" }}
            >
              {(data.businessName || "B").charAt(0).toUpperCase()}
            </div>
          )}
          <div>
            <EditableText
              value={data.businessName || "Business Name"} field="businessName"
              sectionId={section.id} editable={editable} onFieldUpdate={onFieldUpdate}
              className="block text-lg font-bold text-gray-900" as="span"
              style={{ fontFamily: hFont }}
            />
            {data.tagline && (
              <EditableText
                value={data.tagline} field="tagline"
                sectionId={section.id} editable={editable} onFieldUpdate={onFieldUpdate}
                className="text-xs text-gray-400" as="span"
              />
            )}
          </div>
        </div>
        {data.ctaText && (
          <a href={data.ctaPhone ? `tel:${data.ctaPhone}` : "#contact"} className={btnClass}>
            {data.ctaText}
          </a>
        )}
      </div>
    </header>
  );
}
