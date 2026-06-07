"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { LeftPanel } from "@/components/editor/LeftPanel";
import { RightPanel } from "@/components/editor/RightPanel";
import { ShareSheet } from "@/components/ShareSheet";
import { PdfPreviewModal } from "@/components/editor/PdfPreviewModal";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { useEditorStore } from "@/lib/store/editorStore";
import type { PageData } from "@/lib/types";

export default function EditorPage() {
  const { pageId } = useParams<{ pageId: string }>();
  const router = useRouter();
  const setPageData = useEditorStore((s) => s.setPageData);
  const pageData = useEditorStore((s) => s.pageData);
  const isSaving = useEditorStore((s) => s.isSaving);
  const setSaving = useEditorStore((s) => s.setSaving);
  const setLastSaved = useEditorStore((s) => s.setLastSaved);
  const lastSaved = useEditorStore((s) => s.lastSaved);
  const [showShare, setShowShare] = useState(false);
  const [publishing, setPublishing] = useState(false);
  const [publishSuccess, setPublishSuccess] = useState(false);
  const [showPdfPreview, setShowPdfPreview] = useState(false);
  const [pdfFilename, setPdfFilename] = useState("");
  const saveTimer = useRef<ReturnType<typeof setTimeout>>();

  const handleDownloadPdf = () => {
    const biz = pageData?.sections.find((s) => s.id === "header")?.data.businessName as string | undefined;
    setPdfFilename(biz ? `${biz} — Landing Page` : "My Business Landing Page");
    setShowPdfPreview(true);
  };

  useEffect(() => {
    fetch(`/api/pages/${pageId}`)
      .then((r) => r.json())
      .then((data: PageData & { error?: string }) => {
        if (data.error) { router.replace("/dashboard"); return; }
        setPageData(data);
      });
  }, [pageId, setPageData, router]);

  const savePage = useCallback(async () => {
    if (!pageData) return;
    setSaving(true);
    await fetch(`/api/pages/${pageId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        sections: pageData.sections,
        settings: pageData.settings,
        seo: pageData.seo,
      }),
    });
    setSaving(false);
    setLastSaved(new Date());
  }, [pageData, pageId, setSaving, setLastSaved]);

  useEffect(() => {
    if (!pageData) return;
    if (saveTimer.current) clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(savePage, 2000);
    return () => { if (saveTimer.current) clearTimeout(saveTimer.current); };
  }, [pageData, savePage]);

  const handlePublish = async () => {
    setPublishing(true);
    const res = await fetch(`/api/publish/${pageId}`, { method: "POST" });
    setPublishing(false);
    if (res.status === 402) { router.push("/pricing"); return; }
    if (res.ok) {
      setPublishSuccess(true);
      setTimeout(() => setPublishSuccess(false), 3000);
      setShowShare(true);
    }
  };

  const businessName =
    (pageData?.sections.find((s) => s.id === "header")?.data.businessName as string) ||
    "My Business";

  // Format last saved time
  const savedLabel = lastSaved
    ? `Saved ${lastSaved.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}`
    : null;

  const [mobileTab, setMobileTab] = useState<"edit" | "preview">("edit");

  return (
    <div className="app-page flex h-screen flex-col">
      {/* Premium Header */}
      <header
        className="app-header flex shrink-0 items-center justify-between px-3 sm:px-4 py-0"
        style={{ height: 52, zIndex: 50 }}
      >
        {/* Left: nav + business name */}
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <button
            onClick={() => router.push("/dashboard")}
            className="app-btn-ghost flex items-center gap-1.5 rounded-lg px-2 sm:px-3 py-1.5 text-xs font-medium transition-all shrink-0"
          >
            <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
            <span className="hidden sm:inline">Dashboard</span>
          </button>

          <div className="hidden sm:block h-4 w-px bg-[var(--app-border)]" />

          {/* Logo dot + business name */}
          <div className="flex items-center gap-2 min-w-0">
            <div
              className="w-5 h-5 rounded-md flex items-center justify-center text-xs font-bold text-white shrink-0"
              style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)" }}
            >
              P
            </div>
            <span className="text-sm font-semibold text-[var(--app-text)] truncate max-w-[120px] sm:max-w-none">
              {businessName}
            </span>
          </div>

          {/* Autosave indicator — hidden on mobile */}
          <div className="hidden sm:flex ml-2 items-center gap-1.5">
            <AnimatePresence mode="wait">
              {isSaving ? (
                <motion.div key="saving" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  className="flex items-center gap-1.5">
                  <svg className="animate-spin h-3 w-3" fill="none" viewBox="0 0 24 24" style={{ color: "#6366f1" }}>
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  <span className="app-text-faint text-xs">Saving…</span>
                </motion.div>
              ) : savedLabel ? (
                <motion.div key="saved" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  className="flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full" style={{ background: "#10B981" }} />
                  <span className="app-text-faint text-xs">{savedLabel}</span>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        </div>

        {/* Right: actions */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <ThemeToggle size="sm" />

          {/* Preview button — hidden on mobile (handled by tab) */}
          <button
            onClick={() => window.open(`/preview/${pageId}`, "_blank")}
            className="hidden sm:flex app-btn-ghost items-center gap-2 rounded-lg px-4 py-1.5 text-xs font-semibold transition-all"
          >
            <svg width="13" height="13" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
            Preview
          </button>

          {/* PDF button — hidden on mobile */}
          <button
            onClick={handleDownloadPdf}
            className="hidden sm:flex app-btn-ghost items-center gap-2 rounded-lg px-4 py-1.5 text-xs font-semibold transition-all"
          >
            <svg width="13" height="13" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            PDF
          </button>

          <div className="hidden sm:block h-5 w-px bg-[var(--app-border)]" />

          {/* Publish button */}
          <motion.button
            onClick={handlePublish}
            disabled={publishing}
            whileHover={{ scale: publishing ? 1 : 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="flex items-center gap-2 px-3 sm:px-5 py-1.5 rounded-lg text-xs font-bold text-white transition-all"
            style={{
              background: publishSuccess
                ? "linear-gradient(135deg, #059669, #10B981)"
                : publishing
                ? "rgba(99,102,241,0.5)"
                : "linear-gradient(135deg, #6366f1, #8b5cf6)",
              boxShadow: publishing || publishSuccess ? "none" : "0 0 16px rgba(99,102,241,0.35)",
            }}
          >
            {publishing ? (
              <>
                <svg className="animate-spin h-3 w-3" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                <span className="hidden sm:inline">Publishing…</span>
              </>
            ) : publishSuccess ? (
              <>
                <svg width="13" height="13" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                <span className="hidden sm:inline">Published!</span>
              </>
            ) : (
              <>
                <svg width="13" height="13" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 10l7-7m0 0l7 7m-7-7v18" />
                </svg>
                Publish
              </>
            )}
          </motion.button>
        </div>
      </header>

      {/* Mobile tab bar */}
      <div className="flex sm:hidden border-b border-[var(--app-border-subtle)] bg-[var(--app-panel-bg)]">
        <button
          onClick={() => setMobileTab("edit")}
          className={`flex-1 py-2.5 text-xs font-semibold transition-colors ${
            mobileTab === "edit"
              ? "text-indigo-400 border-b-2 border-indigo-400"
              : "text-[var(--app-text-faint)]"
          }`}
        >
          ✏️ Edit
        </button>
        <button
          onClick={() => setMobileTab("preview")}
          className={`flex-1 py-2.5 text-xs font-semibold transition-colors ${
            mobileTab === "preview"
              ? "text-indigo-400 border-b-2 border-indigo-400"
              : "text-[var(--app-text-faint)]"
          }`}
        >
          👁️ Preview
        </button>
      </div>

      {/* Editor body */}
      <div className="flex-1 overflow-hidden">
        {/* Desktop: side-by-side */}
        <div
          className="hidden sm:grid h-full"
          style={{ gridTemplateColumns: "340px 1fr" }}
        >
          <div className="app-panel overflow-hidden border-r border-[var(--app-border-subtle)]">
            <LeftPanel />
          </div>
          <RightPanel />
        </div>
        {/* Mobile: one panel at a time */}
        <div className="flex sm:hidden h-full overflow-hidden">
          {mobileTab === "edit" ? (
            <div className="flex-1 overflow-hidden app-panel">
              <LeftPanel />
            </div>
          ) : (
            <div className="flex-1 overflow-hidden">
              <RightPanel />
            </div>
          )}
        </div>
      </div>

      {showShare && pageData && (
        <ShareSheet
          slug={pageData.slug}
          businessName={businessName}
          onClose={() => setShowShare(false)}
        />
      )}

      {showPdfPreview && pageData && (
        <PdfPreviewModal
          pageData={pageData}
          filename={pdfFilename}
          onFilenameChange={setPdfFilename}
          onClose={() => setShowPdfPreview(false)}
        />
      )}
    </div>
  );
}
