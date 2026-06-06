"use client";

import { useState } from "react";
import { useEditorStore } from "@/lib/store/editorStore";

/* ── Shared dark-themed form primitives ──────────────────────────────────── */
function Label({ children }: { children: React.ReactNode }) {
  return (
    <p className="app-text-faint mb-1.5 text-xs font-semibold uppercase tracking-wider">
      {children}
    </p>
  );
}

function DarkInput({
  value, onChange, placeholder,
}: {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
}) {
  return (
    <input
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="app-input w-full rounded-lg px-3 py-2 text-sm outline-none transition-all focus:border-[var(--app-accent-border)]"
    />
  );
}

function DarkTextarea({
  value, onChange, placeholder, rows = 3,
}: {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  placeholder?: string;
  rows?: number;
}) {
  return (
    <textarea
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      rows={rows}
      className="app-input w-full resize-none rounded-lg px-3 py-2 text-sm outline-none transition-all focus:border-[var(--app-accent-border)]"
    />
  );
}

/* ── Section accordion card ─────────────────────────────────────────────── */
function SectionCard({
  title, icon, defaultOpen = false, children,
}: {
  title: string; icon: string; defaultOpen?: boolean; children: React.ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="app-editor-block rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between px-4 py-3 text-left"
      >
        <span className="flex items-center gap-2 text-sm font-semibold text-[var(--app-text)]">
          <span>{icon}</span> {title}
        </span>
        <span
          className="text-xs text-[var(--app-text-faint)] transition-transform"
          style={{ transform: open ? "rotate(180deg)" : "rotate(0deg)" }}
        >
          ▾
        </span>
      </button>
      {open && (
        <div className="space-y-4 border-t border-[var(--app-border-subtle)] px-4 pb-4">
          <div className="pt-3 space-y-4">{children}</div>
        </div>
      )}
    </div>
  );
}

/* ── Services editor ─────────────────────────────────────────────────────── */
type ServiceItem = { icon?: string; title: string; description: string };

function ServicesEditor({
  items, onChange,
}: {
  items: ServiceItem[];
  onChange: (items: ServiceItem[]) => void;
}) {
  const update = (idx: number, field: keyof ServiceItem, val: string) => {
    const next = items.map((item, i) => i === idx ? { ...item, [field]: val } : item);
    onChange(next);
  };
  const remove = (idx: number) => onChange(items.filter((_, i) => i !== idx));
  const add = () => onChange([...items, { title: "New Service", description: "Service description" }]);

  return (
    <div className="space-y-3">
      {items.map((svc, i) => (
        <div
          key={i}
          className="app-editor-block space-y-2 rounded-lg p-3"
        >
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-semibold text-[var(--app-text-faint)]">
              Service {i + 1}
            </span>
            <button
              onClick={() => remove(i)}
              className="text-xs px-2 py-0.5 rounded"
              style={{ color: "rgba(248,113,113,0.7)", background: "rgba(248,113,113,0.08)" }}
            >
              Remove
            </button>
          </div>
          <DarkInput
            value={svc.title}
            onChange={(e) => update(i, "title", e.target.value)}
            placeholder="Service name"
          />
          <DarkTextarea
            value={svc.description}
            onChange={(e) => update(i, "description", e.target.value)}
            placeholder="Brief description"
            rows={2}
          />
        </div>
      ))}
      <button
        onClick={add}
        className="w-full py-2.5 rounded-lg text-sm font-semibold transition-all"
        style={{
          border: "1px dashed rgba(99,102,241,0.4)",
          color: "#818cf8",
          background: "rgba(99,102,241,0.06)",
        }}
      >
        + Add Service
      </button>
    </div>
  );
}

/* ── Main ContentTab ─────────────────────────────────────────────────────── */
export function ContentTab() {
  const pageData = useEditorStore((s) => s.pageData);
  const updateSection = useEditorStore((s) => s.updateSection);

  if (!pageData) return null;

  const getSection = (type: string) => pageData.sections.find((s) => s.type === type);

  const header = getSection("header");
  const hero = getSection("hero");
  const about = getSection("about");
  const services = getSection("services");
  const contact = getSection("contact");
  const social = getSection("social");
  const testimonials = getSection("testimonials");

  return (
    <div className="space-y-3">
      {/* ── Business Info ── */}
      {header && (
        <SectionCard title="Business Info" icon="🏢" defaultOpen>
          <div>
            <Label>Business Name</Label>
            <DarkInput
              value={(header.data.businessName as string) || ""}
              onChange={(e) => updateSection(header.id, { businessName: e.target.value })}
              placeholder="My Business Name"
            />
          </div>
          <div>
            <Label>Tagline / Subtitle</Label>
            <DarkInput
              value={(header.data.tagline as string) || ""}
              onChange={(e) => updateSection(header.id, { tagline: e.target.value })}
              placeholder="Short tagline shown under your name"
            />
          </div>
          <div>
            <Label>Header CTA Button Text</Label>
            <DarkInput
              value={(header.data.ctaText as string) || ""}
              onChange={(e) => updateSection(header.id, { ctaText: e.target.value })}
              placeholder="Contact Us"
            />
          </div>
          <div>
            <Label>CTA Phone Number</Label>
            <DarkInput
              value={(header.data.ctaPhone as string) || ""}
              onChange={(e) => updateSection(header.id, { ctaPhone: e.target.value })}
              placeholder="+91 90000 00000"
            />
          </div>
        </SectionCard>
      )}

      {/* ── Hero Section ── */}
      {hero && (
        <SectionCard title="Hero Section" icon="🌟" defaultOpen>
          <div>
            <Label>Main Headline</Label>
            <DarkInput
              value={(hero.data.headline as string) || ""}
              onChange={(e) => updateSection(hero.id, { headline: e.target.value })}
              placeholder="Welcome to My Business"
            />
          </div>
          <div>
            <Label>Subheadline</Label>
            <DarkTextarea
              value={(hero.data.subheadline as string) || ""}
              onChange={(e) => updateSection(hero.id, { subheadline: e.target.value })}
              placeholder="One line that explains what you do"
              rows={2}
            />
          </div>
          <div>
            <Label>CTA Button Text</Label>
            <DarkInput
              value={(hero.data.ctaText as string) || ""}
              onChange={(e) => updateSection(hero.id, { ctaText: e.target.value })}
              placeholder="Get in Touch"
            />
          </div>
          <div>
            <Label>CTA Button Link</Label>
            <DarkInput
              value={(hero.data.ctaLink as string) || ""}
              onChange={(e) => updateSection(hero.id, { ctaLink: e.target.value })}
              placeholder="#contact"
            />
          </div>
        </SectionCard>
      )}

      {/* ── Services ── */}
      {services && (
        <SectionCard title="Services" icon="⚙️">
          <div>
            <Label>Section Heading</Label>
            <DarkInput
              value={(services.data.heading as string) || ""}
              onChange={(e) => updateSection(services.id, { heading: e.target.value })}
              placeholder="Our Services"
            />
          </div>
          <div>
            <Label>Service Items</Label>
            <ServicesEditor
              items={(services.data.items as ServiceItem[]) || []}
              onChange={(items) => updateSection(services.id, { items })}
            />
          </div>
        </SectionCard>
      )}

      {/* ── About ── */}
      {about && (
        <SectionCard title="About Us" icon="📖">
          <div>
            <Label>Section Heading</Label>
            <DarkInput
              value={(about.data.heading as string) || ""}
              onChange={(e) => updateSection(about.id, { heading: e.target.value })}
              placeholder="About Us"
            />
          </div>
          <div>
            <Label>About Text</Label>
            <DarkTextarea
              value={(about.data.body as string) || ""}
              onChange={(e) => updateSection(about.id, { body: e.target.value })}
              placeholder="Tell your story — who you are, what you do, and why customers choose you."
              rows={5}
            />
          </div>
        </SectionCard>
      )}

      {/* ── Contact ── */}
      {contact && (
        <SectionCard title="Contact Details" icon="📞">
          <div>
            <Label>Phone Number</Label>
            <DarkInput
              value={(contact.data.phone as string) || ""}
              onChange={(e) => updateSection(contact.id, { phone: e.target.value })}
              placeholder="+91 90000 00000"
            />
          </div>
          <div>
            <Label>Email Address</Label>
            <DarkInput
              value={(contact.data.email as string) || ""}
              onChange={(e) => updateSection(contact.id, { email: e.target.value })}
              placeholder="hello@mybusiness.com"
            />
          </div>
          <div>
            <Label>Address / Location</Label>
            <DarkTextarea
              value={(contact.data.address as string) || ""}
              onChange={(e) => updateSection(contact.id, { address: e.target.value })}
              placeholder="123 Main Street, City, State"
              rows={2}
            />
          </div>
        </SectionCard>
      )}

      {/* ── Social Links ── */}
      {social && (
        <SectionCard title="Social Media" icon="🔗">
          <div>
            <Label>Instagram URL</Label>
            <DarkInput
              value={((social.data.links as Record<string, string>)?.instagram) || (social.data.instagram as string) || ""}
              onChange={(e) => {
                const current = (social.data.links as Record<string, string>) || {};
                updateSection(social.id, { links: { ...current, instagram: e.target.value }, instagram: e.target.value });
              }}
              placeholder="https://instagram.com/yourbusiness"
            />
          </div>
          <div>
            <Label>Facebook URL</Label>
            <DarkInput
              value={((social.data.links as Record<string, string>)?.facebook) || (social.data.facebook as string) || ""}
              onChange={(e) => {
                const current = (social.data.links as Record<string, string>) || {};
                updateSection(social.id, { links: { ...current, facebook: e.target.value }, facebook: e.target.value });
              }}
              placeholder="https://facebook.com/yourbusiness"
            />
          </div>
          <div>
            <Label>YouTube URL</Label>
            <DarkInput
              value={((social.data.links as Record<string, string>)?.youtube) || (social.data.youtube as string) || ""}
              onChange={(e) => {
                const current = (social.data.links as Record<string, string>) || {};
                updateSection(social.id, { links: { ...current, youtube: e.target.value }, youtube: e.target.value });
              }}
              placeholder="https://youtube.com/@yourbusiness"
            />
          </div>
        </SectionCard>
      )}

      {/* ── Testimonials ── */}
      {testimonials && (
        <SectionCard title="Testimonials" icon="⭐">
          <div>
            <Label>Section Heading</Label>
            <DarkInput
              value={(testimonials.data.heading as string) || ""}
              onChange={(e) => updateSection(testimonials.id, { heading: e.target.value })}
              placeholder="What Our Customers Say"
            />
          </div>
          <p className="text-xs text-[var(--app-text-faint)]">
            Testimonial items can be edited directly in the preview on the right.
          </p>
        </SectionCard>
      )}
    </div>
  );
}
