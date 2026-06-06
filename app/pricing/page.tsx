"use client";

import { useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { QRCodeSVG } from "qrcode.react";
import { compressImage } from "@/lib/utils/imageCompress";
import { PAYMENT_CONFIG, buildUpiPaymentUrl } from "@/lib/paymentConfig";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const FEATURES = [
  { icon: "🌐", text: "1 professional landing page with custom URL" },
  { icon: "📲", text: "WhatsApp sharing + QR code included" },
  { icon: "🔍", text: "Full Google SEO optimization" },
  { icon: "✏️", text: "Drag-and-drop editor — edit anytime" },
  { icon: "📄", text: "PDF export of your page" },
  { icon: "🗺️", text: "Google Maps embed + business hours" },
  { icon: "♾️", text: "Lifetime hosting — pay once, live forever" },
  { icon: "📱", text: "Mobile-first responsive design" },
];

const STEPS = [
  { icon: "📱", title: "Open any UPI app", sub: "PhonePe, GPay, Paytm" },
  { icon: "📷", title: "Scan QR code", sub: `Pay exactly ₹${PAYMENT_CONFIG.amount}` },
  { icon: "🖼️", title: "Screenshot success", sub: "Capture payment confirmation" },
  { icon: "✅", title: "Upload & activate", sub: "Instant plan activation" },
];

export default function PricingPage() {
  const { data: session, update } = useSession();
  const router = useRouter();
  const [screenshot, setScreenshot] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const upiUrl = buildUpiPaymentUrl();
  const isPaid = session?.user?.isPaid || success;

  const handleScreenshotUpload = async (file: File) => {
    setError("");
    const compressed = await compressImage(file);
    setScreenshot(compressed);
  };

  const handleSubmit = async () => {
    if (!session) {
      router.push("/auth/login");
      return;
    }
    if (!screenshot) {
      setError("Please upload your payment screenshot first");
      return;
    }
    setLoading(true);
    setError("");

    const res = await fetch("/api/payment/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ screenshot }),
    });

    const data = await res.json();
    setLoading(false);

    if (!res.ok) {
      setError(data.error || "Verification failed. Please try again.");
      return;
    }

    setSuccess(true);
    await update();
    setTimeout(() => router.push("/dashboard"), 2500);
  };

  if (isPaid && !loading) {
    return (
      <div className="flex min-h-screen items-center justify-center px-6"
        style={{ background: "linear-gradient(135deg, #f0fdf4, #dcfce7)" }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="max-w-md w-full rounded-3xl bg-white p-10 text-center shadow-xl"
        >
          <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center text-4xl mx-auto mb-5">
            ✅
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">You&apos;re all set!</h1>
          <p className="text-gray-500 mb-7">Your lifetime plan is active. Build and publish unlimited times.</p>
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 px-8 py-3 rounded-xl text-sm font-bold text-white"
            style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)" }}
          >
            Go to Dashboard →
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ background: "linear-gradient(135deg, #f8faff 0%, #f3f4ff 100%)" }}>
      {/* Header */}
      <header className="sticky top-0 z-10 border-b border-white/80 backdrop-blur-md"
        style={{ background: "rgba(255,255,255,0.9)" }}>
        <div className="mx-auto max-w-5xl px-6 py-3.5 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-indigo-600 flex items-center justify-center">
              <span className="text-white font-bold text-xs">P</span>
            </div>
            <span className="font-bold text-gray-900">PageCraft</span>
          </Link>
          <Link href="/dashboard" className="flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Dashboard
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 sm:px-6 py-12">
        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold text-indigo-700 mb-4"
            style={{ background: "rgba(99, 102, 241, 0.1)" }}>
            ⚡ One-time payment · No monthly fees
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Launch your page for{" "}
            <span className="text-transparent bg-clip-text"
              style={{ backgroundImage: "linear-gradient(135deg, #6366f1, #8b5cf6)" }}>
              ₹{PAYMENT_CONFIG.amount.toLocaleString("en-IN")}
            </span>
          </h1>
          <p className="text-gray-500 text-lg max-w-lg mx-auto">
            Pay once via UPI, upload the screenshot, and your page goes live. Forever.
          </p>
        </motion.div>

        {success ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-md mx-auto rounded-3xl bg-white p-10 text-center shadow-xl"
          >
            <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center text-4xl mx-auto mb-5 animate-bounce">
              🎉
            </div>
            <h2 className="text-2xl font-bold text-green-700 mb-2">Payment Verified!</h2>
            <p className="text-gray-500">Redirecting you to your dashboard...</p>
            <div className="mt-4 flex justify-center">
              <svg className="animate-spin h-5 w-5 text-indigo-500" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
            </div>
          </motion.div>
        ) : (
          <div className="grid lg:grid-cols-2 gap-8 items-start">
            {/* Left: Plan details + QR */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: EASE }}
              className="space-y-5"
            >
              {/* Price card */}
              <div className="rounded-3xl overflow-hidden shadow-lg"
                style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)" }}>
                <div className="px-8 py-6">
                  <div className="flex items-end gap-2 mb-1">
                    <span className="text-5xl font-bold text-white">₹{PAYMENT_CONFIG.amount.toLocaleString("en-IN")}</span>
                    <span className="text-indigo-200 mb-2 text-base">one-time</span>
                  </div>
                  <p className="text-indigo-200 text-sm mb-5">Everything included. Live forever.</p>

                  <div className="grid grid-cols-2 gap-2">
                    {FEATURES.map((f, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <span className="text-base">{f.icon}</span>
                        <span className="text-xs text-white/90">{f.text}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Steps */}
                <div className="px-8 py-5 border-t border-white/20" style={{ background: "rgba(0,0,0,0.15)" }}>
                  <p className="text-xs font-bold text-white/60 uppercase tracking-widest mb-4">How to pay</p>
                  <div className="grid grid-cols-2 gap-3">
                    {STEPS.map((s, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-xs font-bold text-white shrink-0">
                          {i + 1}
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-white">{s.icon} {s.title}</p>
                          <p className="text-xs text-white/60">{s.sub}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* QR code */}
              <div className="rounded-3xl bg-white border border-gray-100 p-6 shadow-sm text-center">
                <p className="text-sm font-semibold text-gray-700 mb-1">Scan to pay</p>
                <p className="text-base font-bold text-indigo-700 mb-4">{PAYMENT_CONFIG.receiverName}</p>
                <div className="inline-block p-4 rounded-2xl bg-white shadow-md border border-gray-100">
                  <QRCodeSVG value={upiUrl} size={180} level="M" />
                </div>
                <p className="mt-4 text-xs text-gray-400">UPI ID: <span className="font-mono text-gray-600">{PAYMENT_CONFIG.upiId}</span></p>
              </div>
            </motion.div>

            {/* Right: Screenshot upload */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
              className="rounded-3xl bg-white border border-gray-100 p-7 shadow-sm"
            >
              <h3 className="text-lg font-bold text-gray-900 mb-1">Upload Payment Screenshot</h3>
              <p className="text-sm text-gray-500 mb-6">After payment, upload your confirmation screenshot to activate your plan instantly.</p>

              {screenshot ? (
                <div className="mb-5">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={screenshot}
                    alt="Payment screenshot"
                    className="w-full max-h-72 rounded-2xl border border-gray-100 object-contain bg-gray-50"
                  />
                  <button
                    onClick={() => setScreenshot(null)}
                    className="mt-3 flex items-center gap-1 text-sm text-red-500 hover:text-red-600"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                    Remove and re-upload
                  </button>
                </div>
              ) : (
                <label className="flex cursor-pointer flex-col items-center rounded-2xl border-2 border-dashed border-indigo-200 bg-indigo-50/50 p-10 mb-5 transition hover:border-indigo-400 hover:bg-indigo-50 group">
                  <span className="text-4xl mb-3 group-hover:scale-110 transition-transform">📸</span>
                  <span className="text-sm font-semibold text-gray-700 mb-1">Click to upload screenshot</span>
                  <span className="text-xs text-gray-400">PNG or JPG · Max 5MB</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) handleScreenshotUpload(file);
                    }}
                  />
                </label>
              )}

              <AnimatePresence>
                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="flex items-center gap-2 px-4 py-3 rounded-xl bg-red-50 border border-red-100 text-sm text-red-600 mb-4"
                  >
                    <svg className="w-4 h-4 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                    {error}
                  </motion.div>
                )}
              </AnimatePresence>

              <button
                onClick={handleSubmit}
                disabled={loading || !screenshot}
                className="w-full py-3.5 rounded-xl text-sm font-bold text-white transition-all disabled:opacity-50"
                style={{ background: screenshot ? "linear-gradient(135deg, #6366f1, #8b5cf6)" : "#d1d5db" }}
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Verifying payment...
                  </span>
                ) : (
                  "Submit & Activate Plan →"
                )}
              </button>

              {/* Trust note */}
              <div className="mt-5 pt-5 border-t border-gray-100">
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <span className="text-green-500">✓</span> Verified manually within a few hours if instant fails
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <span className="text-green-500">✓</span> Your payment is safe — direct UPI to {PAYMENT_CONFIG.receiverName}
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <span className="text-green-500">✓</span> Lifetime access — no recurring charges ever
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}

        {/* Testimonials strip */}
        {!success && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6, ease: EASE }}
            className="mt-12 grid sm:grid-cols-3 gap-4"
          >
            {[
              { name: "Arjun Mehta", biz: "Auto Repair, Pune", quote: "My workshop bookings doubled in a week!" },
              { name: "Priya Sharma", biz: "Beauty Salon, Mumbai", quote: "Customers find me on Google now. Worth every rupee." },
              { name: "Dr. Rajan K.", biz: "Clinic, Bengaluru", quote: "Professional page in 20 minutes. Incredible." },
            ].map((t, i) => (
              <div key={i} className="rounded-2xl bg-white border border-gray-100 p-5 shadow-sm">
                <div className="flex mb-2">
                  {"★★★★★".split("").map((s, j) => (
                    <span key={j} className="text-yellow-400 text-sm">{s}</span>
                  ))}
                </div>
                <p className="text-sm text-gray-700 mb-3 italic">&ldquo;{t.quote}&rdquo;</p>
                <div>
                  <p className="text-xs font-bold text-gray-900">{t.name}</p>
                  <p className="text-xs text-gray-400">{t.biz}</p>
                </div>
              </div>
            ))}
          </motion.div>
        )}
      </main>
    </div>
  );
}
