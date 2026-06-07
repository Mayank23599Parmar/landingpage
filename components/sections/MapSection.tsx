"use client";

import { MapPin, Clock, ExternalLink } from "lucide-react";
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

function buildEmbedUrl(address?: string, override?: string): string | null {
  if (override && override.startsWith("http")) return override;
  if (address && address.trim().length > 3) {
    return `https://maps.google.com/maps?q=${encodeURIComponent(address.trim())}&output=embed&z=15`;
  }
  return null;
}

function buildDirectionsUrl(address?: string): string {
  if (!address) return "https://maps.google.com";
  return `https://www.google.com/maps/search/${encodeURIComponent(address.trim())}`;
}

function PdfMapPlaceholder({ address, dark }: { address?: string; dark: boolean }) {
  return (
    <div
      className={`relative flex h-80 w-full flex-col items-center justify-center overflow-hidden rounded-2xl border shadow-md ${
        dark ? "border-white/10 bg-slate-900" : "border-gray-200 bg-slate-100"
      }`}
    >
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
  const bg = dark ? "bg-[#0f0f0f]" : "bg-gray-50";
  const cardBg = dark ? "bg-white/5 border border-white/10" : "bg-white border border-gray-100 shadow-md";
  const textColor = dark ? "text-gray-100" : "text-gray-800";
  const subColor = dark ? "text-gray-400" : "text-gray-500";
  const labelColor = dark ? "text-gray-300" : "text-gray-600";

  const embedUrl = buildEmbedUrl(data.address, data.googleMapsEmbed);
  const directionsUrl = buildDirectionsUrl(data.address);
  const hasLocation = !!(data.address && data.address.trim().length > 3);

  return (
    <section className={`${bg} px-4 py-12 sm:px-6 sm:py-20`}>
      <div className="mx-auto max-w-6xl">
        {/* Section heading */}
        <div className="mb-8 text-center sm:mb-12">
          <h2 className={`text-2xl font-bold sm:text-3xl ${textColor}`} style={{ color: "var(--color-primary)" }}>
            Find Us
          </h2>
          <p className={`mt-2 text-sm ${subColor}`}>Visit us at our location</p>
        </div>

        {/* Map + info card grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Map iframe — takes 2/3 width on large screens */}
          <div className="lg:col-span-2">
            {pdfMode ? (
              <PdfMapPlaceholder address={data.address} dark={dark} />
            ) : embedUrl ? (
              <iframe
                src={embedUrl}
                className="h-72 w-full rounded-2xl border-0 shadow-lg sm:h-96"
                loading="lazy"
                title="Location map"
                allowFullScreen
              />
            ) : (
              <div
                className={`flex h-72 w-full flex-col items-center justify-center rounded-2xl sm:h-96 ${
                  dark ? "border border-white/10 bg-white/5" : "border border-dashed border-gray-200 bg-gray-100"
                }`}
              >
                <MapPin className="mb-3 h-10 w-10 opacity-30" style={{ color: "var(--color-primary)" }} />
                <p className={`text-sm ${subColor}`}>
                  {editable ? "Add an address to show the map" : "Location coming soon"}
                </p>
              </div>
            )}
          </div>

          {/* Info card — takes 1/3 width on large screens */}
          <div className={`flex flex-col justify-between rounded-2xl p-6 ${cardBg}`}>
            <div>
              {/* Address */}
              <div className="mb-6">
                <div className="mb-2 flex items-center gap-2">
                  <MapPin className="h-4 w-4 flex-shrink-0" style={{ color: "var(--color-primary)" }} />
                  <span className={`text-xs font-semibold uppercase tracking-wider ${labelColor}`}>Address</span>
                </div>
                <EditableText
                  value={data.address || (editable ? "Enter your business address" : "Address not provided")}
                  field="address"
                  sectionId={section.id}
                  editable={editable}
                  onFieldUpdate={onFieldUpdate}
                  className={`text-sm leading-relaxed ${textColor}`}
                  as="p"
                />
              </div>

              {/* Working hours */}
              <div className="mb-6">
                <div className="mb-2 flex items-center gap-2">
                  <Clock className="h-4 w-4 flex-shrink-0" style={{ color: "var(--color-primary)" }} />
                  <span className={`text-xs font-semibold uppercase tracking-wider ${labelColor}`}>Hours</span>
                </div>
                <EditableText
                  value={data.workingHours || (editable ? "Enter working hours" : "Hours not provided")}
                  field="workingHours"
                  sectionId={section.id}
                  editable={editable}
                  onFieldUpdate={onFieldUpdate}
                  className={`text-sm leading-relaxed ${textColor}`}
                  as="p"
                />
              </div>
            </div>

            {/* Get Directions button */}
            {!pdfMode && (
              <a
                href={hasLocation ? directionsUrl : "#"}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-4 flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90 ${
                  !hasLocation ? "cursor-not-allowed opacity-50" : ""
                }`}
                style={{ background: "var(--color-primary)" }}
                onClick={!hasLocation ? (e) => e.preventDefault() : undefined}
              >
                <ExternalLink className="h-4 w-4" />
                Get Directions
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
