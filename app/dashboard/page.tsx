"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import {
  FileText,
  Globe,
  Pencil,
  MessageCircle,
  Plus,
  ExternalLink,
  User,
  Tag,
  Settings,
  Link2,
  BookOpen,
  MapPin,
  Palette,
  CreditCard,
  LogOut,
  Rocket,
  Sparkles,
  ChevronRight,
  Zap,
} from "lucide-react";
import type { PageData } from "@/lib/types";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const PROFILE_STEPS: { step: number; Icon: LucideIcon; label: string }[] = [
  { step: 1, Icon: User, label: "Basic Info" },
  { step: 2, Icon: Tag, label: "Category" },
  { step: 3, Icon: Settings, label: "Services" },
  { step: 4, Icon: Link2, label: "Social" },
  { step: 5, Icon: BookOpen, label: "About" },
  { step: 6, Icon: MapPin, label: "Location" },
];

function PageMiniPreview({ primary = "#6366f1", secondary = "#8b5cf6" }: { primary?: string; secondary?: string }) {
  return (
    <div
      className="h-14 w-20 shrink-0 overflow-hidden rounded-xl border border-[var(--app-border)]"
      style={{ background: "var(--app-surface-muted)" }}
    >
      <div className="h-1.5" style={{ background: `linear-gradient(90deg, ${primary}, ${secondary})` }} />
      <div className="space-y-1 p-2">
        <div className="h-1.5 w-3/4 rounded-full" style={{ background: primary, opacity: 0.8 }} />
        <div className="h-1 w-1/2 rounded-full bg-[var(--app-border)]" />
        <div className="h-1 w-2/3 rounded-full bg-[var(--app-border-subtle)]" />
      </div>
    </div>
  );
}

function StatCard({
  Icon,
  label,
  value,
  color,
  delay,
}: {
  Icon: LucideIcon;
  label: string;
  value: number | string;
  color: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: EASE }}
      className="app-card rounded-2xl p-5"
    >
      <div className="mb-3 flex items-center justify-between">
        <div
          className="flex h-10 w-10 items-center justify-center rounded-xl"
          style={{ background: `${color}18`, border: `1px solid ${color}35` }}
        >
          <Icon className="h-5 w-5" style={{ color }} />
        </div>
        <div className="h-2 w-2 rounded-full" style={{ background: color }} />
      </div>
      <p className="mb-0.5 text-2xl font-black text-[var(--app-text)]">{value}</p>
      <p className="text-xs font-medium text-[var(--app-text-muted)]">{label}</p>
    </motion.div>
  );
}

function PageCard({ page, index }: { page: PageData; index: number }) {
  const isPublished = page.status === "published";
  const [shareHover, setShareHover] = useState(false);

  const shareOnWhatsApp = () => {
    const url = `${window.location.origin}/p/${page.slug}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(`Check out my business page! ${url}`)}`, "_blank");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: EASE }}
      className="app-card group overflow-hidden rounded-2xl"
    >
      <div className="p-5">
        <div className="flex items-start gap-4">
          <PageMiniPreview
            primary={page.settings?.primaryColor}
            secondary={page.settings?.secondaryColor}
          />
          <div className="min-w-0 flex-1">
            <div className="mb-1 flex flex-wrap items-center gap-2">
              <h3 className="truncate text-sm font-bold text-[var(--app-text)]">
                {page.seo?.title || page.slug}
              </h3>
              <span
                className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-bold ${
                  isPublished
                    ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                    : "bg-amber-500/10 text-amber-600 dark:text-amber-400"
                }`}
              >
                {isPublished ? "● Live" : "● Draft"}
              </span>
            </div>
            <p className="mb-1 truncate font-mono text-xs text-[var(--app-text-faint)]">/p/{page.slug}</p>
            {page.seo?.description && (
              <p className="line-clamp-2 text-xs leading-relaxed text-[var(--app-text-muted)]">
                {page.seo.description}
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="app-card-footer flex items-center gap-2 border-t border-[var(--app-border-subtle)] bg-[var(--app-surface-muted)] px-5 py-3">
        <Link href={`/editor/${page._id}`}>
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-500 px-4 py-2 text-xs font-bold text-white shadow-sm"
          >
            <Pencil className="h-3.5 w-3.5" />
            Edit Page
          </motion.button>
        </Link>

        {isPublished && (
          <Link href={`/p/${page.slug}`} target="_blank">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="app-btn-ghost flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-medium"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              View Live
            </motion.button>
          </Link>
        )}

        <motion.button
          onMouseEnter={() => setShareHover(true)}
          onMouseLeave={() => setShareHover(false)}
          onClick={shareOnWhatsApp}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="ml-auto flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition-all"
          style={{
            background: shareHover ? "#25d366" : "rgba(37,211,102,0.1)",
            color: shareHover ? "white" : "#16a34a",
            border: "1px solid rgba(37,211,102,0.25)",
          }}
        >
          <MessageCircle className="h-3.5 w-3.5" />
          WhatsApp
        </motion.button>
      </div>
    </motion.div>
  );
}

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [pages, setPages] = useState<PageData[]>([]);
  const [loadingPages, setLoadingPages] = useState(true);
  const [onboardingData, setOnboardingData] = useState<Record<string, unknown>>({});
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  useEffect(() => {
    if (status === "unauthenticated") router.replace("/auth/login");
  }, [status, router]);

  useEffect(() => {
    if (status !== "authenticated") return;

    fetch("/api/pages")
      .then((r) => r.json())
      .then((data) => {
        setPages(Array.isArray(data) ? data : []);
        setLoadingPages(false);
      })
      .catch(() => setLoadingPages(false));

    fetch("/api/onboarding")
      .then((r) => r.json())
      .then((res) => {
        if (!res.error && res.onboardingData) setOnboardingData(res.onboardingData);
      })
      .catch(() => {});
  }, [status]);

  if (status === "loading") {
    return (
      <div className="app-page flex min-h-screen items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }}>
            <svg className="h-8 w-8 text-indigo-500" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
          </motion.div>
          <p className="text-sm font-medium text-[var(--app-text-muted)]">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  const publishedCount = pages.filter((p) => p.status === "published").length;
  const draftCount = pages.filter((p) => p.status !== "published").length;
  const firstName = session?.user?.name?.split(" ")[0] || "there";
  const biz = onboardingData as { businessName?: string; category?: string; whatsapp?: string };

  return (
    <div className="app-page">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div
          className="absolute left-[-10%] top-[-20%] h-[500px] w-[500px] rounded-full opacity-[0.06] blur-[120px] dark:opacity-[0.07]"
          style={{ background: "radial-gradient(circle, #6366f1, transparent)" }}
        />
        <div
          className="absolute bottom-[-10%] right-[-5%] h-[400px] w-[400px] rounded-full opacity-[0.04] blur-[100px] dark:opacity-[0.05]"
          style={{ background: "radial-gradient(circle, #8b5cf6, transparent)" }}
        />
      </div>

      <header className="app-header sticky top-0 z-40">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3.5">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-500 text-sm font-black text-white">
              P
            </div>
            <span className="text-lg font-black tracking-tight text-[var(--app-text)]">PageCraft</span>
          </Link>

          <div className="flex items-center gap-3">
            <ThemeToggle size="sm" />

            <Link href="/templates">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="hidden items-center gap-1.5 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-500 px-4 py-2 text-xs font-bold text-white shadow-sm sm:flex"
              >
                <Plus className="h-3.5 w-3.5" />
                New Page
              </motion.button>
            </Link>

            {!session?.user?.isPaid && (
              <Link href="/pricing">
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  className="hidden items-center gap-1 rounded-xl border border-amber-500/25 bg-amber-500/10 px-3 py-2 text-xs font-bold text-amber-600 dark:text-amber-400 sm:flex"
                >
                  <Zap className="h-3.5 w-3.5" />
                  Upgrade — ₹1000
                </motion.button>
              </Link>
            )}

            <div className="relative">
              <button
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className={`flex items-center gap-2 rounded-xl px-3 py-2 transition-all ${
                  showProfileMenu ? "bg-[var(--app-hover)]" : ""
                }`}
              >
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-violet-500 text-xs font-black text-white">
                  {(session?.user?.name?.[0] || session?.user?.email?.[0] || "U").toUpperCase()}
                </div>
                <span className="hidden max-w-[120px] truncate text-xs font-medium text-[var(--app-text-muted)] sm:inline">
                  {session?.user?.email}
                </span>
                <svg
                  className="h-3.5 w-3.5 text-[var(--app-text-faint)]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              <AnimatePresence>
                {showProfileMenu && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    className="app-card absolute right-0 top-full z-50 mt-2 w-52 overflow-hidden rounded-2xl"
                  >
                    <Link href="/onboarding/step-1?edit=true" onClick={() => setShowProfileMenu(false)}>
                      <div className="flex items-center gap-2 px-4 py-3 text-sm text-[var(--app-text-muted)] transition-colors hover:bg-[var(--app-hover)]">
                        <Pencil className="h-4 w-4" />
                        Edit Business Profile
                      </div>
                    </Link>
                    <Link href="/pricing" onClick={() => setShowProfileMenu(false)}>
                      <div className="flex items-center gap-2 px-4 py-3 text-sm text-[var(--app-text-muted)] transition-colors hover:bg-[var(--app-hover)]">
                        <CreditCard className="h-4 w-4" />
                        Billing
                      </div>
                    </Link>
                    <div className="border-t border-[var(--app-border-subtle)]">
                      <button
                        onClick={() => signOut({ callbackUrl: "/auth/login" })}
                        className="flex w-full items-center gap-2 px-4 py-3 text-sm text-red-500 transition-colors hover:bg-red-500/5"
                      >
                        <LogOut className="h-4 w-4" />
                        Sign out
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </header>

      <main className="relative mx-auto max-w-6xl px-6 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="mb-8"
        >
          <h1 className="mb-1 text-2xl font-black text-[var(--app-text)] sm:text-3xl">
            Welcome back, {firstName}
          </h1>
          <p className="text-sm text-[var(--app-text-muted)]">
            Here&apos;s your workspace — manage pages and your business profile.
          </p>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              <StatCard Icon={FileText} label="Total Pages" value={pages.length} color="#6366f1" delay={0.05} />
              <StatCard Icon={Globe} label="Published" value={publishedCount} color="#10b981" delay={0.1} />
              <StatCard Icon={Pencil} label="Drafts" value={draftCount} color="#f59e0b" delay={0.15} />
              <StatCard Icon={MessageCircle} label="WhatsApp Ready" value={publishedCount} color="#25d366" delay={0.2} />
            </div>

            <div className="flex items-center justify-between">
              <h2 className="text-base font-black text-[var(--app-text)]">Your Pages</h2>
              <Link href="/templates">
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-500 px-4 py-2 text-xs font-bold text-white shadow-sm"
                >
                  <Plus className="h-3.5 w-3.5" />
                  New Page
                </motion.button>
              </Link>
            </div>

            {loadingPages ? (
              <div className="space-y-4">
                {[1, 2].map((i) => (
                  <div key={i} className="app-card animate-pulse rounded-2xl p-5">
                    <div className="flex gap-4">
                      <div className="h-14 w-20 rounded-xl bg-[var(--app-surface-muted)]" />
                      <div className="flex-1 space-y-2 py-1">
                        <div className="h-4 w-1/3 rounded bg-[var(--app-surface-muted)]" />
                        <div className="h-3 w-1/4 rounded bg-[var(--app-surface-muted)]" />
                        <div className="h-3 w-2/3 rounded bg-[var(--app-surface-muted)]" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : pages.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: EASE }}
                className="rounded-3xl border-2 border-dashed border-indigo-500/25 bg-[var(--app-accent-soft)] p-12 text-center"
              >
                <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-3xl bg-indigo-500/10">
                  <Rocket className="h-9 w-9 text-indigo-500" />
                </div>
                <h3 className="mb-2 text-lg font-black text-[var(--app-text)]">Create your first page</h3>
                <p className="mx-auto mb-7 max-w-xs text-sm leading-relaxed text-[var(--app-text-muted)]">
                  Pick a template and have your business page live in under 30 minutes.
                </p>
                <Link href="/templates">
                  <motion.button
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                    className="rounded-2xl bg-gradient-to-r from-indigo-500 to-violet-500 px-7 py-3 text-sm font-black text-white shadow-lg shadow-indigo-500/25"
                  >
                    Browse Templates →
                  </motion.button>
                </Link>
              </motion.div>
            ) : (
              <div className="space-y-4">
                {pages.map((page, i) => (
                  <PageCard key={page._id} page={page} index={i} />
                ))}
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
                  <Link href="/templates">
                    <motion.div
                      whileHover={{ scale: 1.01 }}
                      className="flex cursor-pointer items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-indigo-500/25 bg-[var(--app-accent-soft)] p-5 text-sm font-bold text-[var(--app-accent-text)] transition-all"
                    >
                      <Plus className="h-4 w-4" />
                      Create Another Page
                    </motion.div>
                  </Link>
                </motion.div>
              </div>
            )}
          </div>

          <div className="space-y-4 lg:sticky lg:top-[72px] lg:self-start lg:max-h-[calc(100vh-88px)] lg:overflow-y-auto lg:pb-2">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
              className="app-card overflow-hidden rounded-2xl"
            >
              <div className="border-b border-[var(--app-border-subtle)] p-5">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-black text-[var(--app-text)]">Business Profile</h3>
                  <Link href="/onboarding/step-1?edit=true">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      className="flex items-center gap-1 rounded-xl border border-[var(--app-accent-border)] bg-[var(--app-accent-soft)] px-3 py-1.5 text-xs font-bold text-[var(--app-accent-text)]"
                    >
                      <Pencil className="h-3 w-3" />
                      Edit
                    </motion.button>
                  </Link>
                </div>
              </div>

              <div className="space-y-3 p-5">
                {biz.businessName && (
                  <div>
                    <p className="app-label mb-0.5">Business</p>
                    <p className="text-sm font-bold text-[var(--app-text)]">{biz.businessName}</p>
                  </div>
                )}
                {biz.category && (
                  <div>
                    <p className="app-label mb-0.5">Category</p>
                    <p className="text-sm capitalize text-[var(--app-text-muted)]">
                      {String(biz.category).replace(/_/g, " ")}
                    </p>
                  </div>
                )}
                {biz.whatsapp && (
                  <div>
                    <p className="app-label mb-0.5">WhatsApp</p>
                    <p className="text-sm text-[var(--app-text-muted)]">{biz.whatsapp}</p>
                  </div>
                )}
                {!biz.businessName && (
                  <div className="py-3 text-center">
                    <p className="mb-2 text-xs text-[var(--app-text-faint)]">No profile info yet</p>
                    <Link href="/onboarding/step-1">
                      <button className="text-xs font-semibold text-[var(--app-accent-text)]">
                        Set up profile →
                      </button>
                    </Link>
                  </div>
                )}
              </div>

              <div className="px-5 pb-5">
                <p className="app-label mb-3">Update specific section</p>
                <div className="grid grid-cols-3 gap-2">
                  {PROFILE_STEPS.map((s) => (
                    <Link key={s.step} href={`/onboarding/step-${s.step}?edit=true`}>
                      <motion.div
                        whileHover={{ scale: 1.05, y: -1 }}
                        whileTap={{ scale: 0.97 }}
                        className="flex cursor-pointer flex-col items-center gap-1 rounded-xl border border-[var(--app-accent-border)] bg-[var(--app-accent-soft)] p-2 text-center transition-all"
                      >
                        <s.Icon className="h-4 w-4 text-[var(--app-accent-text)]" />
                        <span className="text-[9px] font-semibold leading-tight text-[var(--app-text-muted)]">
                          {s.label}
                        </span>
                      </motion.div>
                    </Link>
                  ))}
                </div>
              </div>
            </motion.div>

            {!session?.user?.isPaid && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2, ease: EASE }}
                className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 p-5"
              >
                <div
                  className="absolute right-0 top-0 h-32 w-32 rounded-full opacity-30 blur-2xl"
                  style={{ background: "#c084fc", transform: "translate(20%, -30%)" }}
                />
                <div className="relative">
                  <p className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-white/60">
                    <Sparkles className="h-3.5 w-3.5" />
                    Unlock Publishing
                  </p>
                  <p className="mb-1 text-lg font-black text-white">₹1000 one-time</p>
                  <p className="mb-4 text-xs leading-relaxed text-white/75">
                    Pay once, your page goes live forever. No monthly fees.
                  </p>
                  <Link href="/pricing">
                    <motion.button
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      className="w-full rounded-xl bg-white py-2.5 text-sm font-black text-indigo-700 transition-all hover:bg-indigo-50"
                    >
                      Upgrade Now →
                    </motion.button>
                  </Link>
                </div>
              </motion.div>
            )}

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3, ease: EASE }}
              className="app-card space-y-1 rounded-2xl p-5"
            >
              <h4 className="app-label mb-3">Quick Actions</h4>
              {[
                { Icon: Palette, label: "Choose a new template", href: "/templates" },
                { Icon: Pencil, label: "Update business info", href: "/onboarding/step-1?edit=true" },
                { Icon: CreditCard, label: "View pricing", href: "/pricing" },
              ].map((item) => (
                <Link key={item.label} href={item.href}>
                  <div className="group flex cursor-pointer items-center gap-2 rounded-xl p-2.5 text-[var(--app-text-muted)] transition-all hover:bg-[var(--app-accent-soft)] hover:text-[var(--app-text)]">
                    <item.Icon className="h-4 w-4 text-[var(--app-accent-text)]" />
                    <span className="text-xs font-semibold">{item.label}</span>
                    <ChevronRight className="ml-auto h-3 w-3 opacity-40" />
                  </div>
                </Link>
              ))}
            </motion.div>
          </div>
        </div>
      </main>
    </div>
  );
}
