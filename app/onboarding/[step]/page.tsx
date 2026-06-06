"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter, useParams, useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { OnboardingLayout } from "@/components/onboarding/OnboardingLayout";
import { IndustryIcon } from "@/components/icons";
import { Share2, Globe, PlayCircle } from "lucide-react";
import type { BusinessCategory, OnboardingData } from "@/lib/types";

const CATEGORIES: { value: BusinessCategory; label: string }[] = [
  { value: "restaurant", label: "Restaurant / Cafe" },
  { value: "clinic", label: "Clinic / Hospital / Dental" },
  { value: "salon", label: "Salon / Spa / Beauty" },
  { value: "retail", label: "Retail / Shop" },
  { value: "gym", label: "Gym / Sports" },
  { value: "tech", label: "IT / Tech / Agency" },
  { value: "real_estate", label: "Real Estate" },
  { value: "education", label: "Education / Coaching" },
  { value: "creative", label: "Creative / Freelancer" },
  { value: "professional", label: "Professional Services" },
  { value: "other", label: "Other" },
];

// ─── helpers ──────────────────────────────────────────────────────────────────

function parseStepNumber(param: string | undefined): number {
  if (!param) return NaN;
  const match = param.match(/^step-(\d+)$/);
  if (match) return parseInt(match[1], 10);
  return parseInt(param, 10);
}

// ─── shared input + textarea styles ──────────────────────────────────────────

const inputCls =
  "app-input w-full rounded-xl px-4 py-3 text-sm outline-none transition placeholder:text-[var(--app-text-faint)] focus:border-[var(--app-accent-border)] focus:ring-2 focus:ring-indigo-100 dark:focus:ring-indigo-900/30";

const labelCls = "mb-1.5 block text-sm font-medium text-[var(--app-text)]";

function Field({
  label,
  required,
  icon,
  children,
}: {
  label: string;
  required?: boolean;
  icon?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className={`${labelCls} inline-flex items-center gap-2`}>
        {icon}
        {label}
        {required && <span className="ml-0.5 text-red-400">*</span>}
      </label>
      {children}
    </div>
  );
}

// ─── main component ───────────────────────────────────────────────────────────

export default function OnboardingStepPage() {
  const router = useRouter();
  const params = useParams();
  const searchParams = useSearchParams();
  const isEditMode = searchParams.get("edit") === "true";
  const step = parseStepNumber(params.step as string);

  const [data, setData] = useState<OnboardingData>({ services: [] });
  const [initialLoading, setInitialLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [validationError, setValidationError] = useState("");

  // ── load saved data + smart resume ─────────────────────────────────────────
  useEffect(() => {
    if (Number.isNaN(step) || step < 1 || step > 6) {
      router.replace("/onboarding/step-1");
      return;
    }

    fetch("/api/onboarding")
      .then((r) => r.json())
      .then((res) => {
        if (res.error === "Unauthorized") {
          router.replace("/auth/login");
          return;
        }
        if (res.error) {
          setInitialLoading(false);
          return;
        }

        // Populate form fields with saved data
        if (res.onboardingData) {
          setData({ services: [], ...res.onboardingData });
        }

        const savedStep: number = res.onboardingStep ?? 1;
        const isComplete: boolean = res.onboardingComplete === true;

        // In edit mode: never redirect, just load the data
        if (isEditMode) {
          setInitialLoading(false);
          return;
        }

        // If already fully complete, send to templates
        if (isComplete) {
          router.replace("/templates");
          return;
        }

        // If user is trying to jump ahead of where they saved, send them back
        if (step > savedStep + 1) {
          router.replace(`/onboarding/step-${savedStep + 1}`);
          return;
        }

        setInitialLoading(false);
      })
      .catch(() => {
        setInitialLoading(false);
      });
  }, [router, step, isEditMode]);

  // ── save current step to API ────────────────────────────────────────────────
  const saveStep = useCallback(
    async (stepData: Partial<OnboardingData>, complete = false): Promise<boolean> => {
      setSaving(true);
      try {
        const res = await fetch("/api/onboarding", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ step, data: stepData, complete }),
        });
        const json = await res.json();
        if (!res.ok || json.error) {
          console.error("Save failed:", json.error);
          return false;
        }
        return true;
      } catch (err) {
        console.error("Save error:", err);
        return false;
      } finally {
        setSaving(false);
      }
    },
    [step]
  );

  // ── navigate forward ────────────────────────────────────────────────────────
  const goNext = useCallback(
    async (stepData: Partial<OnboardingData>, complete = false) => {
      setValidationError("");
      setData((prev) => ({ ...prev, ...stepData }));

      const ok = await saveStep(stepData, complete);
      if (!ok) {
        setValidationError("Failed to save. Please check your connection and try again.");
        return;
      }

      if (isEditMode) {
        // In edit mode: save and return to dashboard
        router.push("/dashboard");
        return;
      }

      if (step < 6) {
        router.push(`/onboarding/step-${step + 1}`);
      } else {
        // Step 6 done → go to templates
        router.push("/templates");
      }
    },
    [step, saveStep, router, isEditMode]
  );

  const goBack = useCallback(() => {
    if (isEditMode) {
      router.push("/dashboard");
      return;
    }
    if (step > 1) router.push(`/onboarding/step-${step - 1}`);
  }, [step, router, isEditMode]);

  // ── loading splash ──────────────────────────────────────────────────────────
  if (initialLoading) {
    return (
      <div
        className="flex min-h-screen items-center justify-center"
        style={{ background: "linear-gradient(135deg, #f8faff 0%, #f3f4ff 100%)" }}
      >
        <div className="flex flex-col items-center gap-3">
          <svg className="h-8 w-8 animate-spin text-indigo-500" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
          <p className="text-sm text-[var(--app-text-muted)]">Loading your progress...</p>
        </div>
      </div>
    );
  }

  // ── validation error banner ─────────────────────────────────────────────────
  const ErrorBanner = () => (
    <AnimatePresence>
      {validationError && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          className="mb-4 flex items-center gap-2 rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-600"
        >
          <svg className="h-4 w-4 shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
              clipRule="evenodd"
            />
          </svg>
          {validationError}
        </motion.div>
      )}
    </AnimatePresence>
  );

  // ────────────────────────────────────────────────────────────────────────────
  // STEP 1 — Basic Information
  // ────────────────────────────────────────────────────────────────────────────
  if (step === 1) {
    const validate = () => {
      if (!data.fullName?.trim()) return "Full name is required.";
      if (!data.businessName?.trim()) return "Business name is required.";
      if (!data.whatsapp?.trim()) return "WhatsApp number is required.";
      return "";
    };

    return (
      <OnboardingLayout
        step={1}
        loading={saving}
        onNext={() => {
          const err = validate();
          if (err) { setValidationError(err); return; }
          goNext({
            fullName: data.fullName,
            businessName: data.businessName,
            email: data.email,
            whatsapp: data.whatsapp,
          });
        }}
      >
        <h2 className="mb-1 text-2xl font-bold text-[var(--app-text)]">Basic Information</h2>
        <p className="mb-6 text-sm text-[var(--app-text-muted)]">Tell us about yourself and your business.</p>
        <ErrorBanner />
        <div className="space-y-4">
          <Field label="Your Full Name" required>
            <input
              className={inputCls}
              placeholder="Raj Sharma"
              value={data.fullName || ""}
              onChange={(e) => { setValidationError(""); setData({ ...data, fullName: e.target.value }); }}
            />
          </Field>
          <Field label="Business Name" required>
            <input
              className={inputCls}
              placeholder="Raj's Restaurant"
              value={data.businessName || ""}
              onChange={(e) => { setValidationError(""); setData({ ...data, businessName: e.target.value }); }}
            />
          </Field>
          <Field label="Email Address">
            <input
              className={inputCls}
              type="email"
              placeholder="raj@business.com"
              value={data.email || ""}
              onChange={(e) => setData({ ...data, email: e.target.value })}
            />
          </Field>
          <Field label="WhatsApp Number" required>
            <input
              className={inputCls}
              placeholder="+91 98765 43210"
              value={data.whatsapp || ""}
              onChange={(e) => { setValidationError(""); setData({ ...data, whatsapp: e.target.value }); }}
            />
            <p className="mt-1 text-xs text-[var(--app-text-faint)]">Customers will contact you on this number.</p>
          </Field>
        </div>
      </OnboardingLayout>
    );
  }

  // ────────────────────────────────────────────────────────────────────────────
  // STEP 2 — Business Category
  // ────────────────────────────────────────────────────────────────────────────
  if (step === 2) {
    return (
      <OnboardingLayout
        step={2}
        onBack={goBack}
        loading={saving}
        onNext={() => {
          if (!data.category) { setValidationError("Please select a business category."); return; }
          goNext({ category: data.category });
        }}
      >
        <h2 className="mb-1 text-2xl font-bold text-[var(--app-text)]">Business Category</h2>
        <p className="mb-6 text-sm text-[var(--app-text-muted)]">We&apos;ll recommend the best template for your type of business.</p>
        <ErrorBanner />
        <div className="grid gap-3 sm:grid-cols-2">
          {CATEGORIES.map((cat) => {
            const selected = data.category === cat.value;
            return (
              <button
                key={cat.value}
                type="button"
                onClick={() => { setValidationError(""); setData({ ...data, category: cat.value }); }}
                className="flex items-center gap-3 rounded-xl border p-4 text-left text-sm transition-all"
                style={{
                  borderColor: selected ? "#6366f1" : "#e5e7eb",
                  background: selected ? "rgba(99,102,241,0.06)" : "white",
                  boxShadow: selected ? "0 0 0 2px rgba(99,102,241,0.2)" : "none",
                }}
              >
                <IndustryIcon id={cat.value} className="h-5 w-5 text-indigo-600" />
                <span className={`font-medium ${selected ? "text-indigo-700" : "text-[var(--app-text-muted)]"}`}>
                  {cat.label}
                </span>
                {selected && (
                  <span className="ml-auto text-indigo-600">
                    <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </OnboardingLayout>
    );
  }

  // ────────────────────────────────────────────────────────────────────────────
  // STEP 3 — Services
  // ────────────────────────────────────────────────────────────────────────────
  if (step === 3) {
    const services = data.services || [];

    const updateService = (i: number, field: "name" | "description", val: string) => {
      const updated = [...services];
      updated[i] = { ...updated[i], [field]: val };
      setData({ ...data, services: updated });
    };

    const addService = () =>
      setData({ ...data, services: [...services, { name: "", description: "" }] });

    const removeService = (i: number) =>
      setData({ ...data, services: services.filter((_, idx) => idx !== i) });

    return (
      <OnboardingLayout
        step={3}
        onBack={goBack}
        loading={saving}
        onNext={() => {
          const nonEmpty = services.filter((s) => s.name.trim());
          goNext({ services: nonEmpty });
        }}
      >
        <h2 className="mb-1 text-2xl font-bold text-[var(--app-text)]">Services Offered</h2>
        <p className="mb-6 text-sm text-[var(--app-text-muted)]">
          Add the main services or products you offer. You can skip this and add later.
        </p>
        <ErrorBanner />

        <div className="space-y-3">
          <AnimatePresence>
            {services.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                transition={{ duration: 0.2 }}
                className="app-editor-block rounded-xl p-4"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold text-indigo-600 uppercase tracking-wide">
                    Service {i + 1}
                  </span>
                  <button
                    type="button"
                    onClick={() => removeService(i)}
                    className="text-[var(--app-text-faint)] hover:text-red-500 transition-colors"
                  >
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
                <div className="grid sm:grid-cols-2 gap-3">
                  <div>
                    <label className={labelCls}>Service Name</label>
                    <input
                      className={inputCls}
                      placeholder="e.g. Haircut"
                      value={s.name}
                      onChange={(e) => updateService(i, "name", e.target.value)}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Short Description</label>
                    <input
                      className={inputCls}
                      placeholder="e.g. All hair types, 30 min"
                      value={s.description}
                      onChange={(e) => updateService(i, "description", e.target.value)}
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {services.length < 8 && (
            <button
              type="button"
              onClick={addService}
              className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-dashed border-indigo-200 py-3 text-sm font-semibold text-indigo-600 transition-all hover:border-indigo-400 hover:bg-indigo-50"
            >
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Add a Service
            </button>
          )}

          {services.length === 0 && (
            <p className="text-center text-xs text-[var(--app-text-faint)] py-2">
              You can skip this step — add services later from the editor.
            </p>
          )}
        </div>
      </OnboardingLayout>
    );
  }

  // ────────────────────────────────────────────────────────────────────────────
  // STEP 4 — Social Links
  // ────────────────────────────────────────────────────────────────────────────
  if (step === 4) {
    return (
      <OnboardingLayout
        step={4}
        onBack={goBack}
        loading={saving}
        onNext={() => goNext({ social: data.social })}
      >
        <h2 className="mb-1 text-2xl font-bold text-[var(--app-text)]">Social Media Links</h2>
        <p className="mb-6 text-sm text-[var(--app-text-muted)]">All optional — paste your profile URLs if you have them.</p>
        <ErrorBanner />
        <div className="space-y-4">
          {[
            { key: "instagram" as const, label: "Instagram", Icon: Share2, placeholder: "https://instagram.com/yourbusiness" },
            { key: "facebook" as const, label: "Facebook", Icon: Globe, placeholder: "https://facebook.com/yourbusiness" },
            { key: "youtube" as const, label: "YouTube", Icon: PlayCircle, placeholder: "https://youtube.com/@yourbusiness" },
          ].map(({ key, label, Icon, placeholder }) => (
            <Field key={key} label={label} icon={<Icon className="h-4 w-4" />}>
              <input
                className={inputCls}
                placeholder={placeholder}
                value={data.social?.[key] || ""}
                onChange={(e) =>
                  setData({ ...data, social: { ...data.social, [key]: e.target.value } })
                }
              />
            </Field>
          ))}
        </div>
      </OnboardingLayout>
    );
  }

  // ────────────────────────────────────────────────────────────────────────────
  // STEP 5 — About
  // ────────────────────────────────────────────────────────────────────────────
  if (step === 5) {
    return (
      <OnboardingLayout
        step={5}
        onBack={goBack}
        loading={saving}
        onNext={() => goNext({ about: data.about })}
      >
        <h2 className="mb-1 text-2xl font-bold text-[var(--app-text)]">About Your Business</h2>
        <p className="mb-6 text-sm text-[var(--app-text-muted)]">All optional — adds a personal touch to your page.</p>
        <ErrorBanner />
        <div className="space-y-4">
          <Field label="About Us">
            <textarea
              className={`${inputCls} resize-none`}
              rows={4}
              placeholder="Tell customers what makes your business special..."
              value={data.about?.text || ""}
              onChange={(e) =>
                setData({ ...data, about: { ...data.about, text: e.target.value } })
              }
            />
          </Field>
          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Founding Year">
              <input
                className={inputCls}
                type="number"
                placeholder="e.g. 2015"
                min={1900}
                max={new Date().getFullYear()}
                value={data.about?.foundingYear || ""}
                onChange={(e) =>
                  setData({
                    ...data,
                    about: { ...data.about, foundingYear: parseInt(e.target.value) || undefined },
                  })
                }
              />
            </Field>
            <Field label="Team Size">
              <input
                className={inputCls}
                placeholder="e.g. 5 people"
                value={data.about?.teamSize || ""}
                onChange={(e) =>
                  setData({ ...data, about: { ...data.about, teamSize: e.target.value } })
                }
              />
            </Field>
          </div>
          <Field label="Mission / Tagline">
            <input
              className={inputCls}
              placeholder="e.g. Serving fresh food with love since 2010"
              value={data.about?.mission || ""}
              onChange={(e) =>
                setData({ ...data, about: { ...data.about, mission: e.target.value } })
              }
            />
          </Field>
        </div>
      </OnboardingLayout>
    );
  }

  // ────────────────────────────────────────────────────────────────────────────
  // STEP 6 — Location & Hours (final step)
  // ────────────────────────────────────────────────────────────────────────────
  if (step === 6) {
    return (
      <OnboardingLayout
        step={6}
        onBack={goBack}
        loading={saving}
        nextLabel="Choose Template →"
        onNext={() =>
          goNext({ location: data.location }, true /* mark complete */)
        }
      >
        <h2 className="mb-1 text-2xl font-bold text-[var(--app-text)]">Location &amp; Hours</h2>
        <p className="mb-6 text-sm text-[var(--app-text-muted)]">Optional — helps customers find and visit you.</p>
        <ErrorBanner />
        <div className="space-y-4">
          <Field label="Business Address">
            <input
              className={inputCls}
              placeholder="123 Main St, Mumbai, Maharashtra"
              value={data.location?.address || ""}
              onChange={(e) =>
                setData({ ...data, location: { ...data.location, address: e.target.value } })
              }
            />
          </Field>
          <Field label="Working Hours">
            <input
              className={inputCls}
              placeholder="Mon–Sat: 9am–8pm, Sun: 10am–6pm"
              value={data.location?.workingHours || ""}
              onChange={(e) =>
                setData({
                  ...data,
                  location: { ...data.location, workingHours: e.target.value },
                })
              }
            />
          </Field>
          <Field label="Google Maps Embed URL">
            <input
              className={inputCls}
              placeholder="https://maps.google.com/maps?q=..."
              value={data.location?.googleMapsEmbed || ""}
              onChange={(e) =>
                setData({
                  ...data,
                  location: { ...data.location, googleMapsEmbed: e.target.value },
                })
              }
            />
            <p className="mt-1 text-xs text-[var(--app-text-faint)]">
              In Google Maps → Share → Embed a map → copy the src URL.
            </p>
          </Field>
        </div>

        {/* Summary card */}
        <div
          className="mt-6 rounded-2xl p-5"
          style={{ background: "linear-gradient(135deg, rgba(99,102,241,0.06), rgba(139,92,246,0.06))", border: "1px solid rgba(99,102,241,0.15)" }}
        >
          <p className="mb-3 text-xs font-bold uppercase tracking-widest text-indigo-500">
            Your Summary
          </p>
          <div className="space-y-2 text-sm">
            <div className="flex gap-2">
              <span className="text-[var(--app-text-faint)] w-28 shrink-0">Business</span>
              <span className="font-semibold text-[var(--app-text)]">{data.businessName || "—"}</span>
            </div>
            <div className="flex gap-2">
              <span className="text-[var(--app-text-faint)] w-28 shrink-0">Category</span>
              <span className="font-semibold text-[var(--app-text)] capitalize">
                {CATEGORIES.find((c) => c.value === data.category)?.label || "—"}
              </span>
            </div>
            <div className="flex gap-2">
              <span className="text-[var(--app-text-faint)] w-28 shrink-0">Services</span>
              <span className="font-semibold text-[var(--app-text)]">
                {data.services?.filter((s) => s.name).length || 0} added
              </span>
            </div>
            <div className="flex gap-2">
              <span className="text-[var(--app-text-faint)] w-28 shrink-0">WhatsApp</span>
              <span className="font-semibold text-[var(--app-text)]">{data.whatsapp || "—"}</span>
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-indigo-100">
            <p className="text-xs text-indigo-600 font-medium">
              Almost there. Click &quot;Choose Template&quot; to pick your design.
            </p>
          </div>
        </div>
      </OnboardingLayout>
    );
  }

  // fallback
  return (
    <div className="flex min-h-screen items-center justify-center">
      <p className="text-[var(--app-text-muted)]">Redirecting...</p>
    </div>
  );
}
