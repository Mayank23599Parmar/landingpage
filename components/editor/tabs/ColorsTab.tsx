"use client";

import { useEditorStore } from "@/lib/store/editorStore";
import { editorBlockInner, editorLabel, editorMuted } from "@/lib/editorThemeClasses";

function Label({ children }: { children: React.ReactNode }) {
  return <p className={`${editorLabel} mb-2`}>{children}</p>;
}

const PRESETS = [
  { name: "Medical", primary: "#2563EB", secondary: "#10B981" },
  { name: "Restaurant", primary: "#92400E", secondary: "#F59E0B" },
  { name: "Beauty", primary: "#BE185D", secondary: "#F9A8D4" },
  { name: "Tech", primary: "#7C3AED", secondary: "#06B6D4" },
  { name: "Education", primary: "#1D4ED8", secondary: "#F97316" },
  { name: "Retail", primary: "#DC2626", secondary: "#F59E0B" },
  { name: "Wellness", primary: "#059669", secondary: "#34D399" },
  { name: "Finance", primary: "#0F172A", secondary: "#6366f1" },
];

const COLOR_FIELDS = [
  { key: "primaryColor" as const, label: "Primary Color" },
  { key: "secondaryColor" as const, label: "Secondary Color" },
  { key: "backgroundColor" as const, label: "Background Color" },
];

export function ColorsTab() {
  const settings = useEditorStore((s) => s.pageData?.settings);
  const updateSettings = useEditorStore((s) => s.updateSettings);

  if (!settings) return null;

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        {COLOR_FIELDS.map(({ key, label }) => (
          <div key={key}>
            <Label>{label}</Label>
            <div className={`${editorBlockInner} flex items-center gap-3 px-3 py-2.5`}>
              <div className="relative shrink-0">
                <input
                  type="color"
                  value={settings[key]}
                  onChange={(e) => updateSettings({ [key]: e.target.value })}
                  className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                  title={label}
                />
                <div
                  className="h-8 w-8 rounded-lg border-2 border-[var(--app-border)]"
                  style={{ background: settings[key] }}
                />
              </div>
              <span className="font-mono text-sm text-[var(--app-text)]">{settings[key]}</span>
              <div className={`${editorMuted} ml-auto`}>click swatch</div>
            </div>
          </div>
        ))}
      </div>

      <div className="app-divider h-px" />

      <div>
        <Label>Color Presets</Label>
        <div className="grid grid-cols-2 gap-2">
          {PRESETS.map((preset) => (
            <button
              key={preset.name}
              onClick={() => updateSettings({ primaryColor: preset.primary, secondaryColor: preset.secondary })}
              className="app-editor-block flex items-center gap-2.5 rounded-xl p-3 text-left text-xs font-semibold text-[var(--app-text)] transition-all hover:border-[var(--app-accent-border)]"
            >
              <div
                className="h-8 w-8 shrink-0 rounded-lg"
                style={{ background: `linear-gradient(135deg, ${preset.primary}, ${preset.secondary})` }}
              />
              <div>
                <p>{preset.name}</p>
                <p className="mt-0.5 font-mono text-[10px] text-[var(--app-text-faint)]">{preset.primary}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      <div>
        <Label>Preview</Label>
        <div className={`${editorBlockInner} space-y-2 p-4`}>
          <div className="h-2 rounded-full" style={{ background: `linear-gradient(90deg, ${settings.primaryColor}, ${settings.secondaryColor})` }} />
          <div className="flex gap-2">
            <div className="h-8 flex-1 rounded-lg" style={{ background: settings.primaryColor, opacity: 0.8 }} />
            <div className="h-8 flex-1 rounded-lg" style={{ background: settings.secondaryColor, opacity: 0.8 }} />
            <div className="h-8 flex-1 rounded-lg" style={{ background: settings.backgroundColor || "#ffffff" }} />
          </div>
          <div className="flex gap-2">
            <div className="h-4 w-1/2 rounded" style={{ background: settings.primaryColor, opacity: 0.25 }} />
            <div className="h-4 w-1/3 rounded" style={{ background: settings.secondaryColor, opacity: 0.2 }} />
          </div>
        </div>
      </div>
    </div>
  );
}
