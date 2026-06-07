"use client";

import { useEffect } from "react";
import type { PageSection, PageSettings } from "@/lib/types";
import type { TemplateTheme } from "@/lib/templateThemes";
import { getTheme } from "@/lib/templateThemes";
import { getIndustryFromTemplateId } from "@/lib/industryContent";
import { HeaderSection } from "./HeaderSection";
import { HeroSection } from "./HeroSection";
import { ServicesSection } from "./ServicesSection";
import { AboutSection } from "./AboutSection";
import { TestimonialsSection } from "./TestimonialsSection";
import { SocialSection } from "./SocialSection";
import { MapSection } from "./MapSection";
import { ContactSection } from "./ContactSection";
import { FooterSection } from "./FooterSection";
import { MenuSection } from "./MenuSection";
import { GallerySection } from "./GallerySection";
import { TeamSection } from "./TeamSection";
import { TemplateDark } from "@/components/templates/TemplateDark";
import { TemplateMagazine } from "@/components/templates/TemplateMagazine";
import { TemplateBold } from "@/components/templates/TemplateBold";
import { TemplateSplit } from "@/components/templates/TemplateSplit";
import { TemplateVibrant } from "@/components/templates/TemplateVibrant";
import { TemplateMinimal } from "@/components/templates/TemplateMinimal";
import { TemplateDiagonal } from "@/components/templates/TemplateDiagonal";
import { TemplateCentered } from "@/components/templates/TemplateCentered";
import { TemplateNeon } from "@/components/templates/TemplateNeon";

interface SectionRendererProps {
  sections: PageSection[];
  settings: PageSettings;
  templateId?: string;
  editable?: boolean;
  pdfMode?: boolean;
  onFieldUpdate?: (sectionId: string, field: string, value: string) => void;
}

export function SectionRenderer({
  sections,
  settings,
  templateId,
  editable = false,
  pdfMode = false,
  onFieldUpdate,
}: SectionRendererProps) {
  const theme: TemplateTheme = getTheme(templateId ?? "");
  const industry = getIndustryFromTemplateId(templateId ?? "") ?? undefined;

  // Load Google Fonts for this template
  useEffect(() => {
    if (!theme.fontUrl) return;
    const id = `gfont-${theme.templateId}`;
    if (document.getElementById(id)) return;
    const link = document.createElement("link");
    link.id = id;
    link.rel = "stylesheet";
    link.href = theme.fontUrl;
    document.head.appendChild(link);
  }, [theme.fontUrl, theme.templateId]);

  const visible = [...sections]
    .filter((s) => s.visible)
    .sort((a, b) => a.order - b.order);

  const templateProps = { sections: visible, settings, theme, editable, pdfMode, onFieldUpdate };

  // ─── Standalone template routing ────────────────────────────────────────────
  // Prefer explicit renderer field; fall back to legacy flag-based detection.

  const r = theme.renderer;
  if (r === "bold")     return <TemplateBold {...templateProps} />;
  if (r === "dark")     return <TemplateDark {...templateProps} />;
  if (r === "magazine") return <TemplateMagazine {...templateProps} />;
  if (r === "split")    return <TemplateSplit {...templateProps} />;
  if (r === "vibrant")  return <TemplateVibrant {...templateProps} />;
  if (r === "minimal")  return <TemplateMinimal {...templateProps} />;
  if (r === "diagonal") return <TemplateDiagonal {...templateProps} />;
  if (r === "centered") return <TemplateCentered {...templateProps} />;
  if (r === "neon")     return <TemplateNeon {...templateProps} />;

  // Legacy flag-based routing (for the original 10 hand-crafted templates)
  if (theme.dark && theme.animVariant === "explosive") return <TemplateBold {...templateProps} />;
  if (theme.dark) return <TemplateDark {...templateProps} />;
  if (theme.heroLayout === "magazine") return <TemplateMagazine {...templateProps} />;

  // ─── Default: section-by-section rendering ──────────────────────────────────

  const cssVars = {
    "--color-primary": settings.primaryColor,
    "--color-secondary": settings.secondaryColor,
    "--color-background": settings.backgroundColor,
    "--color-text": settings.textColor || "#1F2937",
    "--font-body": theme.fontFamily,
    "--font-heading": theme.headingFont,
  } as React.CSSProperties;

  const bgClass = theme.dark
    ? "bg-[#0f0f0f] text-gray-100"
    : "bg-[var(--color-background)] text-[var(--color-text)]";

  const getAltBg = (order: number) =>
    order % 2 === 0 ? "" : theme.sectionAlt;

  const props = { theme, editable, pdfMode, onFieldUpdate };

  const sectionPage = (section: PageSection, child: React.ReactNode) => (
    <div
      key={section.id}
      className={pdfMode ? "pdf-section-page" : undefined}
      data-section-type={section.type}
    >
      {child}
    </div>
  );

  return (
    <div
      style={{ ...cssVars, fontFamily: "var(--font-body)" }}
      className={`${bgClass} ${theme.rootClass}`}
    >
      {visible.map((section) => {
        const altBg = ["services", "about", "testimonials"].includes(section.type)
          ? getAltBg(section.order)
          : "";

        const wrapped = (child: React.ReactNode) => (
          <div key={section.id} className={altBg}>
            {child}
          </div>
        );

        switch (section.type) {
          case "header":
            return sectionPage(section, <HeaderSection section={section} {...props} />);
          case "hero":
            return sectionPage(section, <HeroSection section={section} {...props} />);
          case "services":
            return sectionPage(
              section,
              wrapped(<ServicesSection section={section} {...props} />)
            );
          case "about":
            return sectionPage(
              section,
              wrapped(<AboutSection section={section} industry={industry} {...props} />)
            );
          case "testimonials":
            return sectionPage(
              section,
              wrapped(<TestimonialsSection section={section} {...props} />)
            );
          case "menu":
            return sectionPage(section, <MenuSection section={section} {...props} />);
          case "gallery":
            return sectionPage(section, <GallerySection section={section} {...props} />);
          case "team":
            return sectionPage(section, <TeamSection section={section} {...props} />);
          case "social":
            return sectionPage(section, <SocialSection section={section} {...props} />);
          case "map":
            return sectionPage(section, <MapSection section={section} {...props} />);
          case "contact":
            return sectionPage(section, <ContactSection section={section} {...props} />);
          case "footer":
            return sectionPage(section, <FooterSection section={section} {...props} />);
          default:
            return null;
        }
      })}
    </div>
  );
}
