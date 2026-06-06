"use client";

import { MapPin } from "lucide-react";
import type { PageSection } from "@/lib/types";
import type { TemplateTheme } from "@/lib/templateThemes";
import { EditableText } from "./EditableText";

interface Props {
  section: PageSection;
  theme?: TemplateTheme;
  editable?: boolean;
  pdfMode?: boolean;
  onFieldUpdate?: (sectionId: string, field: string, value: string) => void;
}

function PdfMapPlaceholder({
  address,
  dark,
}: {
  address?: string;
  dark: boolean;
}) {
  return (
    <div
      className={`relative flex h-80 w-full flex-col items-center justify-center overflow-hidden rounded-2xl border shadow-md ${
        dark ? "border-white/10 bg-slate-900" : "border-gray-200 bg-slate-100"
      }`}
    >
      {/* Grid pattern resembling a map */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(rgba(99,102,241,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.15) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background: dark
            ? "radial-gradient(circle at 50% 40%, rgba(99,102,241,0.25), transparent 70%)"
            : "radial-gradient(circle at 50% 40%, rgba(99,102,241,0.12), transparent 70%)",
        }}
      />
      <MapPin className="relative z-10 mb-3 h-10 w-10 text-[var(--color-primary)]" />
      <p className={`relative z-10 max-w-md px-6 text-center text-sm font-semibold ${dark ? "text-gray-100" : "text-gray-800"}`}>
        {address || "Your business address"}
      </p>
      <p className={`relative z-10 mt-1 text-xs ${dark ? "text-gray-400" : "text-gray-500"}`}>
        Location map
      </p>
    </div>
  );
}

export function MapSection({ section, theme, editable, pdfMode, onFieldUpdate }: Props) {
  const data = section.data as {
    address?: string;
    googleMapsEmbed?: string;
    workingHours?: string;
  };

  const dark = theme?.dark ?? false;
  const bg = dark ? "bg-transparent" : "bg-gray-50";
  const textColor = dark ? "text-gray-100" : "text-gray-800";
  const subColor = dark ? "text-gray-400" : "text-gray-500";

  return (
    <section className={`${bg} px-6 py-16`}>
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 text-center">
          <EditableText
            value={data.address || "Your business address"}
            field="address"
            sectionId={section.id}
            editable={editable}
            onFieldUpdate={onFieldUpdate}
            className={`text-lg font-medium ${textColor}`}
            as="p"
          />
          <EditableText
            value={data.workingHours || "Working hours"}
            field="workingHours"
            sectionId={section.id}
            editable={editable}
            onFieldUpdate={onFieldUpdate}
            className={`mt-2 text-sm ${subColor}`}
            as="p"
          />
        </div>
        {pdfMode ? (
          <PdfMapPlaceholder address={data.address} dark={dark} />
        ) : (
          data.googleMapsEmbed && (
            <iframe
              src={data.googleMapsEmbed}
              className="h-80 w-full rounded-2xl border-0 shadow-md"
              loading="lazy"
              title="Location map"
            />
          )
        )}
      </div>
    </section>
  );
}
