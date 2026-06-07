"use client";

import { useState } from "react";
import { Monitor, Smartphone } from "lucide-react";
import { useEditorStore } from "@/lib/store/editorStore";
import { PageTemplate } from "@/templates";

type PreviewMode = "desktop" | "mobile";

export function RightPanel() {
  const pageData = useEditorStore((s) => s.pageData);
  const updateSection = useEditorStore((s) => s.updateSection);
  const [mode, setMode] = useState<PreviewMode>("desktop");

  if (!pageData) return null;

  return (
    <div className="h-full overflow-y-auto bg-[var(--app-bg)] p-4">
      {/* Browser chrome mockup */}
      <div
        className="mx-auto overflow-hidden rounded-xl border border-[var(--app-border)] transition-all duration-300"
        style={{
          boxShadow: "var(--app-card-shadow)",
          maxWidth: mode === "mobile" ? "390px" : "896px",
        }}
      >
        {/* Browser / device bar */}
        <div className="flex items-center gap-3 border-b border-[var(--app-border-subtle)] bg-[var(--app-preview-chrome)] px-4 py-3">
          {/* Traffic lights */}
          <div className="flex gap-1.5 shrink-0">
            <div className="w-3 h-3 rounded-full" style={{ background: "rgba(248,113,113,0.7)" }} />
            <div className="w-3 h-3 rounded-full" style={{ background: "rgba(251,191,36,0.7)" }} />
            <div className="w-3 h-3 rounded-full" style={{ background: "rgba(52,211,153,0.6)" }} />
          </div>

          {/* URL bar */}
          <div className="app-input flex flex-1 items-center gap-2 rounded-md px-3 py-1 text-xs text-[var(--app-text-faint)]">
            <svg className="w-3 h-3 opacity-50 shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
            </svg>
            pagecraft.in/{pageData.slug}
          </div>

          {/* Desktop / Mobile toggle */}
          <div className="flex items-center gap-0.5 rounded-lg p-0.5 shrink-0"
            style={{ background: "var(--app-border)" }}>
            <button
              onClick={() => setMode("desktop")}
              title="Desktop preview"
              className="flex items-center justify-center rounded-md p-1.5 transition-all"
              style={{
                background: mode === "desktop" ? "var(--app-card-bg)" : "transparent",
                color: mode === "desktop" ? "var(--app-text)" : "var(--app-text-faint)",
                boxShadow: mode === "desktop" ? "0 1px 3px rgba(0,0,0,0.3)" : "none",
              }}
            >
              <Monitor className="h-3.5 w-3.5" />
            </button>
            <button
              onClick={() => setMode("mobile")}
              title="Mobile preview"
              className="flex items-center justify-center rounded-md p-1.5 transition-all"
              style={{
                background: mode === "mobile" ? "var(--app-card-bg)" : "transparent",
                color: mode === "mobile" ? "var(--app-text)" : "var(--app-text-faint)",
                boxShadow: mode === "mobile" ? "0 1px 3px rgba(0,0,0,0.3)" : "none",
              }}
            >
              <Smartphone className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Mobile notch when in mobile mode */}
        {mode === "mobile" && (
          <div className="relative flex justify-center bg-white py-2"
            style={{ borderBottom: "1px solid rgba(0,0,0,0.06)" }}>
            <div className="h-5 w-28 rounded-full bg-gray-900" />
          </div>
        )}

        {/* Page content */}
        <div
          className="bg-white overflow-hidden"
          style={mode === "mobile" ? { width: "390px", overflowX: "hidden" } : undefined}
        >
          <PageTemplate
            pageData={pageData}
            editable
            onFieldUpdate={(sectionId, field, value) =>
              updateSection(sectionId, { [field]: value })
            }
          />
        </div>

        {/* Mobile home bar */}
        {mode === "mobile" && (
          <div className="flex justify-center bg-white py-2">
            <div className="h-1 w-28 rounded-full bg-gray-300" />
          </div>
        )}
      </div>

      {/* Mode label */}
      <p className="mt-3 text-center text-xs text-[var(--app-text-faint)]">
        {mode === "mobile" ? "Mobile (390px)" : "Desktop preview"}
      </p>
    </div>
  );
}
