"use client";

import type { PageData } from "@/lib/types";
import { SectionRenderer } from "@/components/sections/SectionRenderer";

interface TemplateProps {
  pageData: PageData;
  editable?: boolean;
  pdfMode?: boolean;
  onFieldUpdate?: (sectionId: string, field: string, value: string) => void;
}

/**
 * PageTemplate — universal dispatcher.
 * Routes to the correct template renderer based on pageData.templateId.
 * Each template applies its own theme (colors, fonts, animations, layouts)
 * via the TemplateTheme system in lib/templateThemes.ts.
 * The SectionRenderer picks up the theme and applies it to every section.
 */
export function PageTemplate({ pageData, editable, pdfMode, onFieldUpdate }: TemplateProps) {
  return (
    <div
      id="landing-page-preview"
      className={pdfMode ? "pdf-export-mode min-h-0" : "min-h-screen"}
    >
      <SectionRenderer
        sections={pageData.sections}
        settings={pageData.settings}
        templateId={pageData.templateId}
        editable={editable}
        pdfMode={pdfMode}
        onFieldUpdate={onFieldUpdate}
      />
    </div>
  );
}
