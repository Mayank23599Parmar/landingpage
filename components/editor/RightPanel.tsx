"use client";

import { useEditorStore } from "@/lib/store/editorStore";
import { PageTemplate } from "@/templates";

export function RightPanel() {
  const pageData = useEditorStore((s) => s.pageData);
  const updateSection = useEditorStore((s) => s.updateSection);

  if (!pageData) return null;

  return (
    <div className="h-full overflow-y-auto bg-[var(--app-bg)] p-4">
      {/* Browser chrome mockup */}
      <div
        className="mx-auto max-w-4xl overflow-hidden rounded-xl border border-[var(--app-border)]"
        style={{ boxShadow: "var(--app-card-shadow)" }}
      >
        {/* Browser bar */}
        <div
          className="flex items-center gap-3 border-b border-[var(--app-border-subtle)] bg-[var(--app-preview-chrome)] px-4 py-3"
        >
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full" style={{ background: "rgba(248,113,113,0.7)" }} />
            <div className="w-3 h-3 rounded-full" style={{ background: "rgba(251,191,36,0.7)" }} />
            <div className="w-3 h-3 rounded-full" style={{ background: "rgba(52,211,153,0.6)" }} />
          </div>
          <div className="app-input flex flex-1 items-center gap-2 rounded-md px-3 py-1 text-xs text-[var(--app-text-faint)]">
            <svg className="w-3 h-3 opacity-50" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
            </svg>
            pagecraft.in/{pageData.slug}
          </div>
        </div>

        {/* Page content */}
        <div className="bg-white overflow-hidden">
          <PageTemplate
            pageData={pageData}
            editable
            onFieldUpdate={(sectionId, field, value) =>
              updateSection(sectionId, { [field]: value })
            }
          />
        </div>
      </div>
    </div>
  );
}
