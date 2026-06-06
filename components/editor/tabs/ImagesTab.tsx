"use client";

import { useRef } from "react";
import { useEditorStore } from "@/lib/store/editorStore";
import { compressImage } from "@/lib/utils/imageCompress";
import { editorBlock, editorLabel, editorMuted } from "@/lib/editorThemeClasses";

function Label({ children }: { children: React.ReactNode }) {
  return <p className={`${editorLabel} mb-2`}>{children}</p>;
}

interface ImageFieldProps {
  label: string;
  current?: string | null;
  hint?: string;
  onUpload: (file: File) => void;
  onClear: () => void;
}

function ImageField({ label, current, hint, onUpload, onClear }: ImageFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <div className={`${editorBlock} overflow-hidden`}>
      <div className="flex items-center justify-between border-b border-[var(--app-border-subtle)] px-4 py-3">
        <Label>{label}</Label>
        {current && (
          <button
            onClick={onClear}
            className="rounded px-2 py-0.5 text-xs text-red-500"
            style={{ background: "rgba(248,113,113,0.08)" }}
          >
            Remove
          </button>
        )}
      </div>

      <div className="p-3">
        {current ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={current}
            alt={label}
            className="mb-3 h-28 w-full rounded-lg border border-[var(--app-border)] object-cover"
          />
        ) : (
          <div
            className="mb-3 flex h-28 w-full cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed border-[var(--app-accent-border)] bg-[var(--app-surface-muted)] transition-all hover:border-indigo-400"
            onClick={() => inputRef.current?.click()}
          >
            <svg className="h-7 w-7 text-[var(--app-text-faint)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <p className="text-xs text-[var(--app-text-faint)]">Click to upload</p>
          </div>
        )}

        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) onUpload(file);
            e.target.value = "";
          }}
        />

        <button
          onClick={() => inputRef.current?.click()}
          className="w-full rounded-lg border border-[var(--app-accent-border)] bg-[var(--app-accent-soft)] py-2 text-xs font-semibold text-[var(--app-accent-text)] transition-all hover:bg-indigo-500/15"
        >
          {current ? "Replace Image" : "Upload Image"}
        </button>

        {hint && <p className={`${editorMuted} mt-2`}>{hint}</p>}
      </div>
    </div>
  );
}

export function ImagesTab() {
  const pageData = useEditorStore((s) => s.pageData);
  const updateSection = useEditorStore((s) => s.updateSection);

  if (!pageData) return null;

  const handleUpload = async (sectionId: string, field: string, file: File) => {
    const base64 = await compressImage(file);
    updateSection(sectionId, { [field]: base64 });
  };

  const handleClear = (sectionId: string, field: string) => {
    updateSection(sectionId, { [field]: null });
  };

  const getSection = (id: string) => pageData.sections.find((s) => s.id === id);

  const fields = [
    {
      sectionId: "header",
      field: "logo",
      label: "Logo",
      hint: "Recommended: PNG with transparent bg, 200×60px",
    },
    {
      sectionId: "hero",
      field: "backgroundImage",
      label: "Hero Background",
      hint: "Recommended: 1920×1080px. A great photo makes a big difference.",
    },
    {
      sectionId: "about",
      field: "image",
      label: "About Us Image",
      hint: "Show your team, workspace, or a photo of your business.",
    },
  ];

  return (
    <div className="space-y-4">
      {fields.map(({ sectionId, field, label, hint }) => {
        const section = getSection(sectionId);
        const current = section?.data[field] as string | null | undefined;

        return (
          <ImageField
            key={`${sectionId}-${field}`}
            label={label}
            current={current}
            hint={hint}
            onUpload={(file) => handleUpload(sectionId, field, file)}
            onClear={() => handleClear(sectionId, field)}
          />
        );
      })}

      <div className="rounded-xl border border-[var(--app-accent-border)] bg-[var(--app-accent-soft)] p-3">
        <p className="text-xs text-[var(--app-text-muted)]">
          Images are compressed and stored in your page. For best quality, use high-resolution originals — we will handle the compression automatically.
        </p>
      </div>
    </div>
  );
}
