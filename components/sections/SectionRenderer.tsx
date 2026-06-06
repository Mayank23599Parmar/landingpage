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
