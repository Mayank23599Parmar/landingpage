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

export function FooterSection({ section, theme, editable, onFieldUpdate }: Props) {
  const data = section.data as { copyright?: string; poweredBy?: string };
  const dark = theme?.dark ?? false;
  const bg = dark ? "bg-black border-white/10" : "bg-gray-900 border-gray-800";

  return (
    <footer className={`border-t ${bg} px-6 py-10 text-center text-gray-400`}>
      <div className="mx-auto max-w-6xl">
        <EditableText
          value={data.copyright || "© All rights reserved"}
          field="copyright"
          sectionId={section.id}
          editable={editable}
          onFieldUpdate={onFieldUpdate}
          className="block text-sm"
          as="p"
        />
        <EditableText
          value={data.poweredBy || "Built with PageCraft"}
          field="poweredBy"
          sectionId={section.id}
          editable={editable}
          onFieldUpdate={onFieldUpdate}
          className="mt-1 text-xs opacity-50"
          as="p"
        />
      </div>
    </footer>
  );
}
