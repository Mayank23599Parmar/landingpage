"use client";

import { useState } from "react";
import Link from "next/link";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Shield, Zap, Check, IndustryIcon } from "@/components/icons";

const TEMPLATE_COLORS = [
  { primary: "#6366f1", secondary: "#8b5cf6" },
  { primary: "#0ea5e9", secondary: "#06b6d4" },
  { primary: "#f59e0b", secondary: "#ef4444" },
  { primary: "#10b981", secondary: "#059669" },
  { primary: "#ec4899", secondary: "#f43f5e" },
  { primary: "#8b5cf6", secondary: "#a855f7" },
];

function MiniCard({ colors, delay }: { colors: { primary: string; secondary: string }; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-xl overflow-hidden shadow-lg"
      style={{ background: "#1a1a2e" }}
    >
      <div className="h-1.5" style={{ background: `linear-gradient(90deg, ${colors.primary}, ${colors.secondary})` }} />
      <div className="p-3">
        <div className="flex items-center gap-1.5 mb-2">
          <div className="w-4 h-4 rounded-full" style={{ background: colors.primary }} />
          <div className="h-1.5 rounded-full flex-1" style={{ background: "rgba(255,255,255,0.15)" }} />
        </div>
        <div className="h-2 rounded-full w-3/4 mb-1.5" style={{ background: "rgba(255,255,255,0.2)" }} />
        <div className="h-1.5 rounded-full w-1/2 mb-3" style={{ background: "rgba(255,255,255,0.1)" }} />
        <div className="h-5 rounded-full w-2/3" style={{ background: `linear-gradient(90deg, ${colors.primary}88, ${colors.secondary}88)` }} />
      </div>
    </motion.div>
  );
}

function LeftPanel() {
  return (
    <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden flex-col justify-between p-12"
      style={{ background: "linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)" }}>

      {/* Animated blobs */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 left-1/4 w-72 h-72 rounded-full blur-3xl"
          style={{ background: "rgba(99, 102, 241, 0.25)" }}
        />
        <motion.div
          animate={{ x: [0, -20, 0], y: [0, 30, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute bottom-1/3 right-1/4 w-56 h-56 rounded-full blur-3xl"
          style={{ background: "rgba(168, 85, 247, 0.2)" }}
        />
      </div>

      <div className="relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-2 mb-12"
        >
          <BrandLogo href="/" variant="light" size="md" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-4xl font-bold text-white leading-tight mb-4"
        >
          Your business deserves<br />
          <span className="text-transparent bg-clip-text"
            style={{ backgroundImage: "linear-gradient(90deg, #818cf8, #c084fc)" }}>
            a stunning page
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-indigo-200 text-base mb-10 leading-relaxed"
        >
          Join 500+ Indian businesses who launched their professional landing page in under 30 minutes.
        </motion.p>

        {/* Template mini-previews */}
        <div className="grid grid-cols-3 gap-3 mb-10">
          {TEMPLATE_COLORS.map((colors, i) => (
            <MiniCard key={i} colors={colors} delay={0.3 + i * 0.07} />
          ))}
        </div>
      </div>

      {/* Trust badges */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.6 }}
        className="relative z-10"
      >
        <div className="flex items-center gap-3 mb-4">
          <div className="flex -space-x-2">
            {["restaurant", "salon", "gym", "professional", "clinic"].map((id, i) => (
              <div key={i} className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-indigo-900 bg-indigo-700 text-white">
                <IndustryIcon id={id} className="h-3.5 w-3.5" />
              </div>
            ))}
          </div>
          <span className="text-indigo-200 text-sm font-medium">500+ businesses trust us</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {["WhatsApp Ready", "Google SEO", "Mobile First", "Rs 1000 one-time"].map((badge) => (
            <span key={badge} className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium text-indigo-100"
              style={{ background: "rgba(99, 102, 241, 0.25)", border: "1px solid rgba(99, 102, 241, 0.4)" }}>
              <Check className="h-3 w-3" />
              {badge}
            </span>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const result = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    setLoading(false);

    if (result?.error) {
      setError("Invalid email or password. Please try again.");
      return;
    }

    router.push("/dashboard");
    router.refresh();
  };

  return (
    <div className="flex min-h-screen">
      <LeftPanel />

      {/* Right panel */}
      <div className="flex w-full lg:w-1/2 items-center justify-center p-6 sm:p-10 bg-white">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="w-full max-w-md"
        >
          {/* Mobile logo */}
          <div className="flex items-center gap-2 mb-8 lg:hidden">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
              <span className="text-white font-bold text-sm">P</span>
            </div>
            <span className="font-bold text-lg text-gray-900">PageCraft</span>
          </div>

          <h2 className="text-3xl font-bold text-gray-900 mb-1">Welcome back</h2>
          <p className="text-gray-500 mb-8">Sign in to manage your landing pages</p>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Email address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="you@business.com"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 text-gray-900 placeholder-gray-400 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              />
            </div>

            {/* Password */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-sm font-medium text-gray-700">Password</label>
                <button type="button" className="text-xs text-indigo-600 hover:underline">Forgot password?</button>
              </div>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="••••••••"
                  className="w-full px-4 py-3 pr-11 rounded-xl border border-gray-200 text-gray-900 placeholder-gray-400 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                    </svg>
                  ) : (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            {/* Error */}
            <AnimatePresence>
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="flex items-center gap-2 px-4 py-3 rounded-xl bg-red-50 border border-red-100 text-sm text-red-600"
                >
                  <svg className="w-4 h-4 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                  {error}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl text-sm font-semibold text-white transition-all relative overflow-hidden disabled:opacity-70"
              style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)" }}
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Signing in...
                </span>
              ) : (
                "Sign In →"
              )}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-gray-500">
            Don&apos;t have an account?{" "}
            <Link href="/auth/register" className="font-semibold text-indigo-600 hover:underline">
              Create one free
            </Link>
          </p>

          {/* Social proof */}
          <div className="mt-8 pt-6 border-t border-gray-100 flex items-center justify-center gap-6 text-xs text-gray-400">
            <span className="inline-flex items-center gap-1"><Shield className="h-3.5 w-3.5" /> Secure login</span>
            <span>Made for India</span>
            <span className="inline-flex items-center gap-1"><Zap className="h-3.5 w-3.5" /> Instant access</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
