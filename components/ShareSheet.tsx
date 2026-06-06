"use client";

import { QRCodeSVG } from "qrcode.react";
import { CheckCircle2, MessageCircle } from "@/components/icons";

interface ShareSheetProps {
  slug: string;
  businessName: string;
  onClose: () => void;
}

export function ShareSheet({ slug, businessName, onClose }: ShareSheetProps) {
  const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
  const pageUrl = `${appUrl}/p/${slug}`;
  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(
    `Check out ${businessName}'s page: ${pageUrl}`
  )}`;

  const copyLink = () => navigator.clipboard.writeText(pageUrl);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="flex items-center gap-2 text-xl font-bold text-gray-900">
            <CheckCircle2 className="h-6 w-6 text-green-600" />
            Page Published
          </h2>
          <button onClick={onClose} className="text-sm text-gray-400 hover:text-gray-600">
            Close
          </button>
        </div>
        <p className="mb-4 text-sm text-gray-600">Share your landing page:</p>
        <div className="mb-4 break-all rounded-lg bg-gray-50 p-3 text-sm">{pageUrl}</div>
        <div className="mb-4 flex justify-center">
          <QRCodeSVG value={pageUrl} size={160} />
        </div>
        <div className="flex flex-col gap-2">
          <button
            onClick={copyLink}
            className="rounded-lg bg-indigo-600 py-2.5 text-sm font-semibold text-white"
          >
            Copy Link
          </button>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#25D366] py-2.5 text-sm font-semibold text-white"
          >
            <MessageCircle className="h-4 w-4" />
            Share on WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
