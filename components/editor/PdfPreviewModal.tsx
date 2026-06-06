"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PageTemplate } from "@/templates";
import type { PageData } from "@/lib/types";
import { FileText, Download, X, Loader2 } from "lucide-react";
import { downloadLandingPagePdf } from "@/lib/generatePdf";

interface PdfPreviewModalProps {
  pageData: PageData;
  filename: string;
  onClose: () => void;
  onFilenameChange: (name: string) => void;
}

export function PdfPreviewModal({
  pageData,
  filename,
  onClose,
  onFilenameChange,
}: PdfPreviewModalProps) {
  const [downloading, setDownloading] = useState(false);
  const [status, setStatus] = useState("");

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  const handleDownload = async () => {
    const root = document.getElementById("pdf-print-root");
    if (!root) return;

    setDownloading(true);
    setStatus("Starting…");
    try {
      await downloadLandingPagePdf(root, filename, setStatus);
    } catch (err) {
      console.error("PDF export failed:", err);
      setStatus("Export failed — try again");
    } finally {
      setDownloading(false);
      setTimeout(() => setStatus(""), 2000);
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="pdf-preview-overlay fixed inset-0 z-[60] flex flex-col bg-[var(--app-bg)]/95 backdrop-blur-md"
      >
        <div className="pdf-preview-toolbar app-header flex shrink-0 items-center justify-between gap-4 border-b px-6 py-4">
          <div className="flex items-center gap-3">
            <div
              className="flex h-10 w-10 items-center justify-center rounded-xl"
              style={{ background: "rgba(99,102,241,0.12)", border: "1px solid rgba(99,102,241,0.2)" }}
            >
              <FileText className="h-5 w-5 text-indigo-400" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-[var(--app-text)]">PDF Preview</h3>
              <p className="text-xs text-[var(--app-text-muted)]">
                {status || "Matches your landing page — colors, sections & layout"}
              </p>
            </div>
          </div>

          <div className="flex max-w-md flex-1 items-center gap-2">
            <input
              value={filename}
              onChange={(e) => onFilenameChange(e.target.value)}
              className="app-input flex-1 rounded-lg px-3 py-2 text-sm outline-none"
              placeholder="Filename"
            />
            <span className="text-xs text-[var(--app-text-faint)]">.pdf</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              disabled={downloading}
              className="app-btn-ghost inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition disabled:opacity-50"
            >
              <X className="h-4 w-4" />
              Close
            </button>
            <button
              onClick={handleDownload}
              disabled={downloading}
              className="inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-bold text-white disabled:opacity-70"
              style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)" }}
            >
              {downloading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Generating…
                </>
              ) : (
                <>
                  <Download className="h-4 w-4" />
                  Download PDF
                </>
              )}
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6 md:p-10">
          <div className="mx-auto max-w-4xl">
            <div
              id="pdf-print-root"
              className="pdf-capture-root overflow-hidden rounded-lg bg-white shadow-2xl"
              style={{ width: "100%", maxWidth: 896 }}
            >
              <PageTemplate pageData={pageData} pdfMode />
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
