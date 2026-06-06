"use client";

import { useEffect, useState } from "react";
import { useParams, useSearchParams } from "next/navigation";
import { PageTemplate } from "@/templates";
import type { PageData } from "@/lib/types";
import { Download, Loader2 } from "lucide-react";
import { downloadLandingPagePdf } from "@/lib/generatePdf";

export default function PreviewPage() {
  const { pageId } = useParams<{ pageId: string }>();
  const searchParams = useSearchParams();
  const isPdfMode = searchParams.get("pdf") === "true";
  const pdfFilename = searchParams.get("filename") || "landing-page";

  const [pageData, setPageData] = useState<PageData | null>(null);
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    fetch(`/api/pages/${pageId}`)
      .then((r) => r.json())
      .then(setPageData);
  }, [pageId]);

  const handleDownload = async () => {
    const root = document.getElementById("pdf-print-root");
    if (!root) return;
    setDownloading(true);
    try {
      await downloadLandingPagePdf(root, pdfFilename);
    } finally {
      setDownloading(false);
    }
  };

  if (!pageData) {
    return (
      <div className="app-page flex min-h-screen items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <svg className="h-7 w-7 animate-spin text-indigo-500" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
          <p className="text-sm text-[var(--app-text-muted)]">Loading preview...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      {isPdfMode && (
        <div
          className="pdf-toolbar fixed left-0 right-0 top-0 z-50 flex items-center justify-between px-6 py-3 text-sm text-white"
          style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)" }}
        >
          <span className="font-semibold">PDF Preview — matches your live landing page</span>
          <button
            onClick={handleDownload}
            disabled={downloading}
            className="inline-flex items-center gap-2 rounded-lg bg-white/20 px-4 py-2 text-sm font-bold hover:bg-white/30 disabled:opacity-70"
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
      )}

      <div
        id="pdf-print-root"
        className={isPdfMode ? "pdf-export-mode mx-auto bg-white" : undefined}
        style={isPdfMode ? { paddingTop: 52, maxWidth: 896 } : {}}
      >
        <PageTemplate pageData={pageData} pdfMode={isPdfMode} />
      </div>
    </>
  );
}
