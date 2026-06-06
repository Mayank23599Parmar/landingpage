"use client";

import { motion } from "framer-motion";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { User, Tag, Settings, Link2, BookOpen, MapPin, ArrowLeft, ArrowRight } from "@/components/icons";

interface OnboardingLayoutProps {
  step: number;
  totalSteps?: number;
  children: React.ReactNode;
  onNext?: () => void;
  onBack?: () => void;
  nextLabel?: string;
  loading?: boolean;
}

const STEP_CONFIG = [
  { Icon: User, label: "Basic Info" },
  { Icon: Tag, label: "Category" },
  { Icon: Settings, label: "Services" },
  { Icon: Link2, label: "Social" },
  { Icon: BookOpen, label: "About" },
  { Icon: MapPin, label: "Location" },
];

export function OnboardingLayout({
  step,
  totalSteps = 6,
  children,
  onNext,
  onBack,
  nextLabel = "Continue",
  loading,
}: OnboardingLayoutProps) {
  const progress = Math.round((step / totalSteps) * 100);

  return (
    <div className="app-page min-h-screen">
      <header className="app-header sticky top-0 z-10">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <BrandLogo href="/" size="sm" />
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-[var(--app-text-muted)]">
              Step {step} of {totalSteps}
            </span>
            <ThemeToggle size="sm" />
          </div>
        </div>
      </header>

      <div className="mx-auto flex max-w-5xl gap-8 px-6 py-10">
        <aside className="hidden w-56 shrink-0 lg:block">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[var(--app-text-faint)]">Progress</p>
          <div className="mb-4 h-2 rounded-full bg-[var(--app-surface-muted)]">
            <div
              className="h-2 rounded-full bg-indigo-600 transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="mb-6 text-sm text-[var(--app-text-muted)]">{progress}% complete</p>
          <ul className="space-y-3">
            {STEP_CONFIG.map((s, i) => {
              const stepNum = i + 1;
              const active = step === stepNum;
              const done = step > stepNum;
              return (
                <li
                  key={s.label}
                  className={`flex items-center gap-2 text-sm ${
                    active ? "font-semibold text-[var(--app-accent-text)]" : done ? "text-[var(--app-text-muted)]" : "text-[var(--app-text-faint)]"
                  }`}
                >
                  <s.Icon className="h-4 w-4" />
                  {s.label}
                </li>
              );
            })}
          </ul>
        </aside>

        <main className="flex-1">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="app-card rounded-2xl p-8"
          >
            {children}
            <div className="mt-8 flex justify-between">
              {onBack ? (
                <button
                  onClick={onBack}
                  className="app-btn-ghost inline-flex items-center gap-2 rounded-lg px-5 py-2 text-sm font-medium"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Back
                </button>
              ) : (
                <div />
              )}
              {onNext && (
                <button
                  onClick={onNext}
                  disabled={loading}
                  className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-6 py-2 text-sm font-semibold text-white disabled:opacity-50"
                >
                  {loading ? "Saving..." : nextLabel}
                  {!loading && <ArrowRight className="h-4 w-4" />}
                </button>
              )}
            </div>
          </motion.div>
        </main>
      </div>
    </div>
  );
}
