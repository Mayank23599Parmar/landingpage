"use client";

import Link from "next/link";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";

// ─── types ────────────────────────────────────────────────────────────────────
const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

// ─── scroll-triggered fade-up ─────────────────────────────────────────────────
function FadeUp({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 36 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ─── data ─────────────────────────────────────────────────────────────────────
const FEATURES = [
  {
    icon: "🎨",
    gradient: "from-violet-500 to-purple-600",
    title: "10 Industry Templates",
    desc: "Restaurant, Clinic, Salon, Gym, Tech & more — each with scroll animations built in.",
  },
  {
    icon: "✏️",
    gradient: "from-blue-500 to-cyan-500",
    title: "Drag & Drop Editor",
    desc: "Click any text to edit inline. Reorder sections with a simple drag. No design skills needed.",
  },
  {
    icon: "📲",
    gradient: "from-green-500 to-emerald-500",
    title: "WhatsApp & QR Ready",
    desc: "One tap to share your page on WhatsApp. Print a QR code for your shop or business card.",
  },
  {
    icon: "🔍",
    gradient: "from-orange-500 to-amber-500",
    title: "Google SEO Built-in",
    desc: "Auto meta tags, Open Graph, structured data — so your business shows up when customers search.",
  },
  {
    icon: "📄",
    gradient: "from-pink-500 to-rose-500",
    title: "PDF Export",
    desc: "Download your entire landing page as a high-quality PDF to print or email to clients.",
  },
  {
    icon: "⚡",
    gradient: "from-yellow-500 to-orange-500",
    title: "Goes Live Instantly",
    desc: "Hit Publish and your page is live at a custom URL — shareable in seconds.",
  },
];

const STEPS = [
  {
    num: "01",
    icon: "📋",
    title: "Register & Fill Details",
    desc: "Tell us your business name, category, services, WhatsApp number, and location in 6 quick steps.",
    color: "#6366f1",
  },
  {
    num: "02",
    icon: "🎨",
    title: "Pick Your Template",
    desc: "Choose from 10 stunning, industry-specific templates — each one designed to convert visitors.",
    color: "#8b5cf6",
  },
  {
    num: "03",
    icon: "✏️",
    title: "Customize Everything",
    desc: "Edit text, colors, and photos right on the page. What you see is what your customers see.",
    color: "#ec4899",
  },
  {
    num: "04",
    icon: "🚀",
    title: "Publish & Go Viral",
    desc: "Hit Publish — get your link, QR code, and WhatsApp button. Start getting customers today.",
    color: "#f59e0b",
  },
];

const TEMPLATE_PREVIEWS = [
  { name: "Classic Professional", dark: true, bg: "#1a1f3a", primary: "#c9a227", secondary: "#e8c96e", tag: "Law · CA · Finance", icon: "⚖️" },
  { name: "Bold Modern", dark: true, bg: "#0f0f0f", primary: "#ffe500", secondary: "#ffd000", tag: "Gym · Sports · Events", icon: "🏋️" },
  { name: "Soft Medical", dark: false, bg: "#f0f9ff", primary: "#2563eb", secondary: "#10b981", tag: "Clinics · Dental · Pharma", icon: "🏥" },
  { name: "Warm Restaurant", dark: true, bg: "#1c1209", primary: "#f59e0b", secondary: "#ef4444", tag: "Restaurants · Cafes", icon: "🍽️" },
  { name: "Glamour Beauty", dark: true, bg: "#1a0a14", primary: "#f9a8d4", secondary: "#ec4899", tag: "Salons · Spas · Bridal", icon: "💇" },
  { name: "Tech Startup", dark: true, bg: "#0d0f1a", primary: "#06b6d4", secondary: "#7c3aed", tag: "IT · App Dev · Agency", icon: "💻" },
];

const TESTIMONIALS = [
  {
    name: "Priya Mehta",
    role: "Beauty Salon Owner",
    location: "Surat, Gujarat",
    avatar: "PM",
    color: "#ec4899",
    quote: "Got my salon page live in 20 minutes! Customers now WhatsApp me directly from the page. Bookings doubled in the first week.",
  },
  {
    name: "Dr. Raj Patel",
    role: "Dental Clinic",
    location: "Ahmedabad, Gujarat",
    avatar: "RP",
    color: "#2563eb",
    quote: "Professional-looking page that actually shows up on Google search. New patients find me every week. Worth every rupee.",
  },
  {
    name: "Kiran Shah",
    role: "Real Estate Agent",
    location: "Mumbai, Maharashtra",
    avatar: "KS",
    color: "#10b981",
    quote: "The real estate template is exactly what I needed. Clean, premium, shareable on WhatsApp. My clients love it.",
  },
];

// ─── mini template card ───────────────────────────────────────────────────────
function TemplateMiniPreview({ t }: { t: typeof TEMPLATE_PREVIEWS[0] }) {
  const [hovered, setHovered] = useState(false);
  return (
    <motion.div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative overflow-hidden rounded-2xl cursor-pointer"
      style={{ boxShadow: hovered ? `0 20px 60px ${t.primary}30` : "0 4px 24px rgba(0,0,0,0.12)" }}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3, ease: EASE }}
    >
      {/* Browser chrome */}
      <div className="px-3 py-2 flex items-center gap-1.5" style={{ background: t.dark ? "#1e1e2e" : "#f5f5f5" }}>
        <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
        <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
        <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
        <div className="flex-1 mx-2 h-4 rounded" style={{ background: t.dark ? "#2a2a3e" : "#e5e5e5" }} />
      </div>

      {/* Page body */}
      <div style={{ background: t.bg, minHeight: 200 }} className="p-4">
        {/* Fake nav */}
        <div className="flex justify-between items-center mb-5">
          <div className="flex items-center gap-1.5">
            <div className="w-5 h-5 rounded" style={{ background: t.primary }} />
            <div className="w-14 h-1.5 rounded-full opacity-60" style={{ background: t.dark ? "white" : "#333" }} />
          </div>
          <div className="w-12 h-5 rounded-full" style={{ background: t.primary }} />
        </div>

        {/* Hero content */}
        <div className="mb-4">
          <div className="h-3 rounded-full w-3/4 mb-1.5" style={{ background: t.primary, opacity: 0.9 }} />
          <div className="h-2 rounded-full w-1/2 opacity-40 mb-1" style={{ background: t.dark ? "white" : "#333" }} />
          <div className="h-2 rounded-full w-2/3 opacity-25 mb-4" style={{ background: t.dark ? "white" : "#333" }} />
          <div className="inline-block px-3 py-1 rounded-full text-xs font-bold" style={{ background: t.primary, color: t.dark ? "#000" : "#fff", fontSize: 9 }}>
            {t.tag}
          </div>
        </div>

        {/* Services row */}
        <div className="flex gap-1.5">
          {[0, 1, 2].map((j) => (
            <div key={j} className="flex-1 rounded-lg p-1.5" style={{ background: `${t.primary}18`, border: `1px solid ${t.primary}30` }}>
              <div className="w-4 h-4 rounded mb-1" style={{ background: t.primary, opacity: 0.7 }} />
              <div className="h-1 rounded-full opacity-30 mb-0.5 w-full" style={{ background: t.dark ? "white" : "#333" }} />
              <div className="h-1 rounded-full opacity-20 w-2/3" style={{ background: t.dark ? "white" : "#333" }} />
            </div>
          ))}
        </div>
      </div>

      {/* Hover overlay */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center"
        style={{ background: "rgba(0,0,0,0.55)" }}
        initial={{ opacity: 0 }}
        animate={{ opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.2 }}
      >
        <div className="text-center">
          <span className="text-3xl">{t.icon}</span>
          <p className="text-white text-xs font-bold mt-1">Use This Template</p>
        </div>
      </motion.div>

      {/* Label */}
      <div className="px-4 py-2.5 flex items-center justify-between" style={{ background: t.dark ? "#12121e" : "#fafafa", borderTop: `1px solid ${t.dark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.06)"}` }}>
        <span className="text-xs font-semibold" style={{ color: t.dark ? "rgba(255,255,255,0.9)" : "#1f2937" }}>{t.name}</span>
        <div className="w-3 h-3 rounded-full" style={{ background: t.primary }} />
      </div>
    </motion.div>
  );
}

// ─── main page ────────────────────────────────────────────────────────────────
export default function HomePage() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <div className="min-h-screen text-gray-900 overflow-x-hidden" style={{ background: "#06070f" }}>

      {/* ── NAV ──────────────────────────────────────────────────────────── */}
      <nav className="fixed top-0 inset-x-0 z-50 border-b"
        style={{ background: "rgba(6,7,15,0.85)", backdropFilter: "blur(16px)", borderColor: "rgba(255,255,255,0.06)" }}>
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold text-white"
              style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)" }}>P</div>
            <span className="text-lg font-bold text-white tracking-tight">PageCraft</span>
          </div>
          <div className="hidden sm:flex items-center gap-8 text-sm font-medium" style={{ color: "rgba(255,255,255,0.55)" }}>
            <a href="#how" className="hover:text-white transition">How it works</a>
            <a href="#templates" className="hover:text-white transition">Templates</a>
            <a href="#pricing" className="hover:text-white transition">Pricing</a>
          </div>
          <div className="flex items-center gap-2">
            <Link href="/auth/login">
              <button className="px-4 py-2 text-sm font-medium transition hover:text-white" style={{ color: "rgba(255,255,255,0.6)" }}>
                Login
              </button>
            </Link>
            <Link href="/auth/register">
              <button className="px-5 py-2 text-sm font-bold text-white rounded-full transition hover:opacity-90"
                style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)" }}>
                Get Started Free
              </button>
            </Link>
          </div>
        </div>
      </nav>

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center px-6 pt-24 pb-16 overflow-hidden">
        {/* Grid texture */}
        <div className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }} />

        {/* Animated orbs */}
        <motion.div style={{ y: heroY, opacity: heroOpacity }} className="absolute inset-0 pointer-events-none">
          <motion.div
            animate={{ x: [0, 40, 0], y: [0, -30, 0] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full blur-[120px]"
            style={{ background: "rgba(99,102,241,0.18)" }}
          />
          <motion.div
            animate={{ x: [0, -30, 0], y: [0, 40, 0] }}
            transition={{ duration: 14, repeat: Infinity, ease: "easeInOut", delay: 3 }}
            className="absolute top-1/3 right-1/4 w-[400px] h-[400px] rounded-full blur-[100px]"
            style={{ background: "rgba(168,85,247,0.15)" }}
          />
          <motion.div
            animate={{ x: [0, 20, 0], y: [0, -20, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 6 }}
            className="absolute bottom-1/4 left-1/3 w-[300px] h-[300px] rounded-full blur-[80px]"
            style={{ background: "rgba(236,72,153,0.1)" }}
          />
        </motion.div>

        <div className="relative z-10 mx-auto max-w-5xl text-center">
          {/* Badge */}
          <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-8"
              style={{ background: "rgba(99,102,241,0.15)", border: "1px solid rgba(99,102,241,0.3)", color: "#a5b4fc" }}>
              <span>🇮🇳</span>
              Built for Indian Businesses · ₹1000 One-time Lifetime Plan
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: EASE }}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight text-white leading-[1.05] mb-6"
          >
            Your Business
            <br />
            <span className="text-transparent bg-clip-text"
              style={{ backgroundImage: "linear-gradient(135deg, #818cf8 0%, #c084fc 40%, #f472b6 100%)" }}>
              Online in 30 Min
            </span>
          </motion.h1>

          {/* Sub */}
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25, ease: EASE }}
            className="text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
            style={{ color: "rgba(255,255,255,0.55)" }}
          >
            Stunning animated landing pages for restaurants, clinics, salons, shops & more.
            WhatsApp sharing, Google SEO, QR code — no coding, no designer.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35, ease: EASE }}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
          >
            <Link href="/auth/register">
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.98 }}
                className="px-8 py-4 text-base font-bold text-white rounded-full"
                style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)", boxShadow: "0 0 40px rgba(99,102,241,0.4)" }}
              >
                Create My Page — Free ✨
              </motion.button>
            </Link>
            <a href="#templates">
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.98 }}
                className="px-8 py-4 text-base font-semibold rounded-full transition"
                style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.15)", color: "rgba(255,255,255,0.85)" }}
              >
                Browse Templates →
              </motion.button>
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5, ease: EASE }}
            className="flex flex-wrap justify-center gap-6 sm:gap-10"
          >
            {[
              { val: "10+", label: "Templates", icon: "🎨" },
              { val: "₹1000", label: "Lifetime, one-time", icon: "💰" },
              { val: "30 Min", label: "To go live", icon: "⚡" },
              { val: "500+", label: "Businesses", icon: "🏢" },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-2xl sm:text-3xl font-black text-white mb-0.5">{s.val}</div>
                <div className="text-xs sm:text-sm" style={{ color: "rgba(255,255,255,0.4)" }}>{s.label}</div>
              </div>
            ))}
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="mt-16 flex justify-center"
          >
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="flex flex-col items-center gap-1"
              style={{ color: "rgba(255,255,255,0.2)" }}
            >
              <span className="text-xs tracking-widest uppercase">Scroll</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── FEATURES ─────────────────────────────────────────────────────── */}
      <section className="py-24 px-6" style={{ background: "#0b0c18" }}>
        <div className="mx-auto max-w-6xl">
          <FadeUp className="text-center mb-16">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-4"
              style={{ background: "rgba(99,102,241,0.15)", color: "#a5b4fc" }}>
              Features
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-4">
              Everything You Need
            </h2>
            <p className="text-lg max-w-lg mx-auto" style={{ color: "rgba(255,255,255,0.45)" }}>
              Built specifically for Indian small businesses to get online fast and get customers.
            </p>
          </FadeUp>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f, i) => (
              <FadeUp key={f.title} delay={i * 0.07}>
                <motion.div
                  whileHover={{ y: -6, scale: 1.02 }}
                  transition={{ duration: 0.3, ease: EASE }}
                  className="p-6 rounded-2xl h-full"
                  style={{
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(255,255,255,0.07)",
                    backdropFilter: "blur(8px)",
                  }}
                >
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl mb-5 bg-gradient-to-br ${f.gradient}`}>
                    {f.icon}
                  </div>
                  <h3 className="font-bold text-white text-base mb-2">{f.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.45)" }}>{f.desc}</p>
                </motion.div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ─────────────────────────────────────────────────── */}
      <section id="how" className="py-24 px-6 relative" style={{ background: "#06070f" }}>
        <div className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,1) 1px, transparent 0)`,
            backgroundSize: "40px 40px",
          }} />

        <div className="relative mx-auto max-w-5xl">
          <FadeUp className="text-center mb-16">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-4"
              style={{ background: "rgba(139,92,246,0.15)", color: "#c084fc" }}>
              How it works
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-4">
              4 Steps to Go Live
            </h2>
            <p className="text-lg" style={{ color: "rgba(255,255,255,0.4)" }}>Anyone can do it — no tech skills required</p>
          </FadeUp>

          <div className="grid sm:grid-cols-2 gap-5">
            {STEPS.map((step, i) => (
              <FadeUp key={step.num} delay={i * 0.1}>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.25 }}
                  className="relative p-7 rounded-2xl overflow-hidden"
                  style={{
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(255,255,255,0.08)",
                  }}
                >
                  {/* Big number watermark */}
                  <span className="absolute right-5 top-3 text-7xl font-black select-none pointer-events-none"
                    style={{ color: "rgba(255,255,255,0.04)", lineHeight: 1 }}>
                    {step.num}
                  </span>

                  <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-5"
                    style={{ background: `${step.color}22`, border: `1px solid ${step.color}44` }}>
                    {step.icon}
                  </div>
                  <h3 className="font-bold text-white text-lg mb-2">{step.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.45)" }}>{step.desc}</p>

                  {/* Colored line at bottom */}
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 rounded-b-2xl"
                    style={{ background: `linear-gradient(90deg, ${step.color}88, transparent)` }} />
                </motion.div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── TEMPLATES ────────────────────────────────────────────────────── */}
      <section id="templates" className="py-24 px-6" style={{ background: "#0b0c18" }}>
        <div className="mx-auto max-w-6xl">
          <FadeUp className="text-center mb-16">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-4"
              style={{ background: "rgba(236,72,153,0.15)", color: "#f9a8d4" }}>
              Templates
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-4">
              10 Industry Templates
            </h2>
            <p className="text-lg" style={{ color: "rgba(255,255,255,0.4)" }}>
              Each with unique animations, fonts, and layouts — designed for your industry
            </p>
          </FadeUp>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 mb-10">
            {TEMPLATE_PREVIEWS.map((t, i) => (
              <FadeUp key={t.name} delay={i * 0.07}>
                <Link href="/auth/register">
                  <TemplateMiniPreview t={t} />
                </Link>
              </FadeUp>
            ))}
          </div>

          <FadeUp className="text-center">
            <Link href="/auth/register">
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="px-8 py-4 text-sm font-bold text-white rounded-full"
                style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.15)" }}
              >
                See All 10 Templates + Choose Yours →
              </motion.button>
            </Link>
          </FadeUp>
        </div>
      </section>

      {/* ── SOCIAL PROOF STRIP ───────────────────────────────────────────── */}
      <section className="py-10 px-6 border-y" style={{ background: "#06070f", borderColor: "rgba(255,255,255,0.06)" }}>
        <div className="mx-auto max-w-5xl flex flex-wrap items-center justify-center gap-8">
          {[
            "🏥 Clinics & Hospitals",
            "🍽️ Restaurants & Cafes",
            "💇 Salons & Spas",
            "🏋️ Gyms & Fitness",
            "💻 IT & Agencies",
            "🏠 Real Estate",
            "📚 Coaching & Education",
          ].map((cat) => (
            <span key={cat} className="text-sm font-medium" style={{ color: "rgba(255,255,255,0.35)" }}>
              {cat}
            </span>
          ))}
        </div>
      </section>

      {/* ── PRICING ──────────────────────────────────────────────────────── */}
      <section id="pricing" className="py-24 px-6" style={{ background: "#06070f" }}>
        <div className="mx-auto max-w-xl">
          <FadeUp className="text-center mb-12">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-4"
              style={{ background: "rgba(245,158,11,0.15)", color: "#fcd34d" }}>
              Pricing
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-4">
              Simple, Honest Pricing
            </h2>
            <p className="text-base" style={{ color: "rgba(255,255,255,0.45)" }}>
              No subscriptions. No hidden fees. Pay once, live forever.
            </p>
          </FadeUp>

          <FadeUp>
            <div className="relative rounded-3xl overflow-hidden"
              style={{
                background: "linear-gradient(135deg, rgba(99,102,241,0.12) 0%, rgba(139,92,246,0.08) 100%)",
                border: "1px solid rgba(99,102,241,0.3)",
                boxShadow: "0 0 80px rgba(99,102,241,0.2)",
              }}>
              {/* Top glow line */}
              <div className="h-1" style={{ background: "linear-gradient(90deg, #6366f1, #8b5cf6, #ec4899)" }} />

              <div className="p-8">
                {/* Badge */}
                <div className="flex justify-center mb-6">
                  <span className="px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-white"
                    style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)" }}>
                    ⚡ Lifetime Deal — Limited Time
                  </span>
                </div>

                {/* Price */}
                <div className="text-center mb-8">
                  <div className="flex items-end justify-center gap-2 mb-1">
                    <span className="text-6xl sm:text-7xl font-black text-white">₹1000</span>
                  </div>
                  <p className="text-sm" style={{ color: "rgba(255,255,255,0.4)" }}>one-time · no renewal · forever</p>
                </div>

                {/* Features */}
                <ul className="space-y-3 mb-8">
                  {[
                    { icon: "🌐", text: "1 professional landing page with custom URL" },
                    { icon: "📲", text: "WhatsApp sharing + QR code included" },
                    { icon: "🔍", text: "Full Google SEO — meta, Open Graph, schema" },
                    { icon: "✏️", text: "Drag-and-drop editor — edit anytime" },
                    { icon: "📄", text: "PDF export of your page" },
                    { icon: "🎨", text: "All 10 templates with animations" },
                    { icon: "♾️", text: "Lifetime hosting — no monthly fee ever" },
                  ].map((item) => (
                    <li key={item.text} className="flex items-center gap-3 text-sm text-white">
                      <span className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                        style={{ background: "rgba(99,102,241,0.2)", border: "1px solid rgba(99,102,241,0.3)" }}>
                        {item.icon}
                      </span>
                      <span style={{ color: "rgba(255,255,255,0.8)" }}>{item.text}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <Link href="/auth/register">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full py-4 text-base font-black text-white rounded-2xl transition-all"
                    style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)", boxShadow: "0 0 30px rgba(99,102,241,0.4)" }}
                  >
                    Get Started — ₹1000 →
                  </motion.button>
                </Link>
                <p className="text-center mt-3 text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>
                  Pay via GPay · PhonePe · Paytm · UPI
                </p>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ── TESTIMONIALS ─────────────────────────────────────────────────── */}
      <section className="py-24 px-6" style={{ background: "#0b0c18" }}>
        <div className="mx-auto max-w-5xl">
          <FadeUp className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-4">
              Real Businesses, Real Results
            </h2>
            <p className="text-lg" style={{ color: "rgba(255,255,255,0.4)" }}>
              Join 500+ Indian business owners already online with PageCraft
            </p>
          </FadeUp>

          <div className="grid sm:grid-cols-3 gap-5">
            {TESTIMONIALS.map((t, i) => (
              <FadeUp key={t.name} delay={i * 0.1}>
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.3 }}
                  className="p-6 rounded-2xl h-full flex flex-col"
                  style={{
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(255,255,255,0.07)",
                  }}
                >
                  {/* Stars */}
                  <div className="flex gap-0.5 mb-4">
                    {"★★★★★".split("").map((s, j) => (
                      <span key={j} className="text-yellow-400 text-base">{s}</span>
                    ))}
                  </div>

                  <p className="text-sm leading-relaxed mb-6 flex-1" style={{ color: "rgba(255,255,255,0.65)" }}>
                    &ldquo;{t.quote}&rdquo;
                  </p>

                  {/* Author */}
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white shrink-0"
                      style={{ background: `${t.color}33`, border: `1px solid ${t.color}55`, color: t.color }}>
                      {t.avatar}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-white">{t.name}</p>
                      <p className="text-xs" style={{ color: "rgba(255,255,255,0.35)" }}>{t.role} · {t.location}</p>
                    </div>
                  </div>
                </motion.div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ────────────────────────────────────────────────────── */}
      <section className="py-28 px-6 relative overflow-hidden" style={{ background: "#06070f" }}>
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full blur-[120px] opacity-20"
            style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)" }} />
        </div>
        <FadeUp className="relative text-center">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-white mb-5 leading-tight">
            Your Business Deserves
            <br />
            <span className="text-transparent bg-clip-text"
              style={{ backgroundImage: "linear-gradient(135deg, #818cf8, #c084fc, #f472b6)" }}>
              to Be Online
            </span>
          </h2>
          <p className="text-lg max-w-lg mx-auto mb-10" style={{ color: "rgba(255,255,255,0.45)" }}>
            Join hundreds of Indian businesses. Start free — no credit card required for registration.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/auth/register">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                className="px-10 py-4 text-base font-black text-white rounded-full"
                style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)", boxShadow: "0 0 50px rgba(99,102,241,0.4)" }}
              >
                Create Your Page Now →
              </motion.button>
            </Link>
            <Link href="/auth/login">
              <motion.button
                whileHover={{ scale: 1.04 }}
                className="px-10 py-4 text-base font-semibold rounded-full"
                style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)", color: "rgba(255,255,255,0.7)" }}
              >
                Already have an account?
              </motion.button>
            </Link>
          </div>
        </FadeUp>
      </section>

      {/* ── FOOTER ───────────────────────────────────────────────────────── */}
      <footer className="py-12 px-6 border-t" style={{ background: "#06070f", borderColor: "rgba(255,255,255,0.06)" }}>
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold text-white"
                style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)" }}>P</div>
              <span className="font-bold text-white">PageCraft</span>
              <span className="text-xs ml-2" style={{ color: "rgba(255,255,255,0.25)" }}>
                Built for Indian businesses · Made with ❤️
              </span>
            </div>
            <div className="flex items-center gap-6 text-sm" style={{ color: "rgba(255,255,255,0.35)" }}>
              <Link href="/auth/login" className="hover:text-white transition">Login</Link>
              <Link href="/auth/register" className="hover:text-white transition">Register</Link>
              <Link href="/pricing" className="hover:text-white transition">Pricing</Link>
              <a href="#templates" className="hover:text-white transition">Templates</a>
            </div>
          </div>
          <div className="mt-6 pt-6 border-t text-center text-xs" style={{ borderColor: "rgba(255,255,255,0.05)", color: "rgba(255,255,255,0.2)" }}>
            © {new Date().getFullYear()} PageCraft. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
