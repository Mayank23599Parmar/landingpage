"use client";

import { useState } from "react";
import { useEditorStore } from "@/lib/store/editorStore";

import { editorInput, editorLabel, editorMuted } from "@/lib/editorThemeClasses";

function Label({ children }: { children: React.ReactNode }) {
  return <label className={editorLabel}>{children}</label>;
}

function DarkInput({
  value, onChange, placeholder, disabled,
}: {
  value: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  disabled?: boolean;
}) {
  return (
    <input
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      disabled={disabled}
      className={`${editorInput} px-3 py-2.5 ${disabled ? "opacity-50" : ""}`}
    />
  );
}

function DarkTextarea({
  value, onChange, placeholder, rows = 3,
}: {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  placeholder?: string;
  rows?: number;
}) {
  return (
    <textarea
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      rows={rows}
      className={`${editorInput} resize-none px-3 py-2.5`}
    />
  );
}

export function SettingsTab() {
  const pageData = useEditorStore((s) => s.pageData);
  const updateSEO = useEditorStore((s) => s.updateSEO);
  const [activePanel, setActivePanel] = useState<"seo" | "social">("seo");

  if (!pageData) return null;

  const keywords = (pageData.seo.keywords || []).join(", ");
  const seoExtra = pageData.seo as unknown as Record<string, string>;

  return (
    <div className="space-y-4">
      {/* Sub-tab switcher */}
      <div
        className="app-editor-block mb-5 flex overflow-hidden rounded-xl"
      >
        {(["seo", "social"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActivePanel(tab)}
            className={`flex-1 border-b-2 py-2 text-xs font-semibold uppercase tracking-wider transition-all ${
              activePanel === tab
                ? "border-indigo-500 bg-[var(--app-accent-soft)] text-[var(--app-accent-text)]"
                : "border-transparent text-[var(--app-text-faint)]"
            }`}
          >
            {tab === "seo" ? "SEO" : "Social / OG"}
          </button>
        ))}
      </div>

      {/* SEO Panel */}
      {activePanel === "seo" && (
        <div className="space-y-5">
          <div
            className="rounded-lg border border-[var(--app-accent-border)] bg-[var(--app-accent-soft)] p-3"
          >
            <p className={`${editorMuted}`}>
              These settings control how your page appears in Google and when shared on WhatsApp.
            </p>
          </div>

          <div>
            <Label>Page Title (60 chars max)</Label>
            <DarkInput
              value={pageData.seo.title}
              onChange={(e) => updateSEO({ title: e.target.value })}
              placeholder="My Business — Best Services in City"
            />
            <p className={`${editorMuted} mt-1`}>
              {pageData.seo.title.length} / 60 characters
            </p>
          </div>

          <div>
            <Label>Meta Description (160 chars max)</Label>
            <DarkTextarea
              value={pageData.seo.description}
              onChange={(e) => updateSEO({ description: e.target.value })}
              placeholder="Describe your business in 1–2 sentences. Include your city, services, and what makes you special."
              rows={4}
            />
            <p className={`${editorMuted} mt-1`}>
              {pageData.seo.description.length} / 160 characters
            </p>
          </div>

          <div>
            <Label>Keywords (comma-separated)</Label>
            <DarkInput
              value={keywords}
              onChange={(e) =>
                updateSEO({
                  keywords: e.target.value.split(",").map((k) => k.trim()).filter(Boolean),
                })
              }
              placeholder="salon, hair cut, beauty, Mumbai, Andheri"
            />
            <p className={`${editorMuted} mt-1`}>
              5–10 keywords your customers search for
            </p>
          </div>

          <div>
            <Label>Page URL Slug</Label>
            <DarkInput value={pageData.slug} disabled />
            <p className="mt-1 text-xs text-[var(--app-text-faint)]">
              Cannot be changed after publishing
            </p>
          </div>

          {/* Google search snippet preview */}
          <div>
            <Label>Google Preview</Label>
            <div
              className="app-editor-block rounded-xl p-4"
            >
              <p className="text-xs mb-1" style={{ color: "rgba(99,102,241,0.8)" }}>
                pagecraft.in/{pageData.slug}
              </p>
              <p className="text-sm font-medium text-blue-400 mb-1 leading-snug line-clamp-1">
                {pageData.seo.title || "Page Title"}
              </p>
              <p className="line-clamp-2 text-xs leading-relaxed text-[var(--app-text-muted)]">
                {pageData.seo.description || "Meta description will appear here when set…"}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Social / OG Panel */}
      {activePanel === "social" && (
        <div className="space-y-5">
          <div
            className="rounded-lg border border-[var(--app-accent-border)] bg-[var(--app-accent-soft)] p-3"
          >
            <p className={`${editorMuted}`}>
              Controls how your page looks when shared on WhatsApp, Instagram, Facebook, or Twitter.
            </p>
          </div>

          <div>
            <Label>Share Title (OG Title)</Label>
            <DarkInput
              value={seoExtra["ogTitle"] ?? pageData.seo.title}
              onChange={(e) => updateSEO({ ogTitle: e.target.value } as never)}
              placeholder="Defaults to Page Title"
            />
          </div>

          <div>
            <Label>Share Description (OG Description)</Label>
            <DarkTextarea
              value={seoExtra["ogDescription"] ?? pageData.seo.description}
              onChange={(e) => updateSEO({ ogDescription: e.target.value } as never)}
              placeholder="Short description shown in chat previews"
            />
          </div>

          <div>
            <Label>Share Image URL</Label>
            <DarkInput
              value={pageData.seo.ogImage ?? ""}
              onChange={(e) => updateSEO({ ogImage: e.target.value })}
              placeholder="https://example.com/image.jpg"
            />
            <p className={`${editorMuted} mt-1`}>
              Recommended: 1200×630px. Leave blank to use hero image.
            </p>
          </div>

          {/* WhatsApp preview card */}
          <div>
            <Label>WhatsApp Link Preview</Label>
            <div
              className="rounded-xl overflow-hidden"
              style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}
            >
              {pageData.seo.ogImage ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={pageData.seo.ogImage} alt="OG preview" className="w-full h-32 object-cover" />
              ) : (
                <div
                  className="h-32 flex items-center justify-center"
                  style={{
                    background: "linear-gradient(135deg,rgba(99,102,241,0.15),rgba(139,92,246,0.1))",
                  }}
                >
                  <span className="text-3xl opacity-25">🖼</span>
                </div>
              )}
              <div className="p-3">
                <p className="mb-0.5 text-xs text-[var(--app-text-faint)]">
                  pagecraft.in
                </p>
                <p className="text-sm font-semibold text-[var(--app-text)]">
                  {seoExtra["ogTitle"] || pageData.seo.title || "Page Title"}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
