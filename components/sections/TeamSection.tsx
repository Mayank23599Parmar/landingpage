"use client";

import { motion } from "framer-motion";
import type { PageSection } from "@/lib/types";
import { useSectionVisible } from "@/lib/useSectionVisible";
import type { TemplateTheme } from "@/lib/templateThemes";
import { EditableText } from "./EditableText";

interface TeamMember {
  name: string;
  title: string;
  credentials?: string; // e.g. "MD, FACC" or "PhD"
  bio?: string;
  photo?: string | null;
  specialty?: string;
}

interface Props {
  section: PageSection;
  theme?: TemplateTheme;
  editable?: boolean;
  pdfMode?: boolean;
  onFieldUpdate?: (sectionId: string, field: string, value: string) => void;
}

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const DEFAULT_MEMBERS: TeamMember[] = [
  {
    name: "Dr. Sarah Mitchell",
    title: "Medical Director",
    credentials: "MD, FACP",
    specialty: "Internal Medicine",
    bio: "Board-certified with 15+ years of experience in preventive care and chronic disease management.",
  },
  {
    name: "Dr. James Ortega",
    title: "Senior Physician",
    credentials: "MD, MBA",
    specialty: "Sports Medicine",
    bio: "Dedicated to helping patients achieve peak performance through evidence-based sports medicine.",
  },
  {
    name: "Dr. Priya Nair",
    title: "Specialist",
    credentials: "MD, DM",
    specialty: "Cardiology",
    bio: "Renowned for her expertise in non-invasive cardiac diagnostics and heart health education.",
  },
  {
    name: "Emma Clarke",
    title: "Head of Patient Care",
    credentials: "RN, BSN",
    specialty: "Patient Relations",
    bio: "Ensuring every patient receives compassionate, world-class care from the moment they walk in.",
  },
];

function AvatarPlaceholder({ name, size = "large" }: { name: string; size?: "large" | "small" }) {
  const initials = name.split(" ").map((n) => n[0]).slice(0, 2).join("").toUpperCase();
  const dim = size === "large" ? "w-20 h-20 text-xl" : "w-14 h-14 text-sm";
  return (
    <div
      className={`${dim} rounded-full flex items-center justify-center font-bold text-white shrink-0`}
      style={{ background: "linear-gradient(135deg, var(--color-primary), var(--color-secondary))" }}
    >
      {initials}
    </div>
  );
}

export function TeamSection({ section, theme, editable, pdfMode, onFieldUpdate }: Props) {
  const { ref, visible: inView } = useSectionVisible(pdfMode);

  const data = section.data as {
    heading?: string;
    subheading?: string;
    members?: TeamMember[];
  };

  const dark = theme?.dark ?? false;
  const textColor = dark ? "text-gray-100" : "text-gray-900";
  const subColor = dark ? "text-gray-400" : "text-gray-600";
  const hFont = theme?.headingFont;
  const hStyle: React.CSSProperties = hFont ? { fontFamily: hFont } : {};
  const headingExtra = theme?.headingClass ?? "";
  const cardClass = theme?.cardClass ?? "rounded-2xl border border-gray-100 bg-white shadow-sm";
  const speed = theme?.animSpeed;
  const baseDur = speed === "slow" ? 0.7 : speed === "fast" ? 0.35 : 0.55;

  const members: TeamMember[] = (data.members && data.members.length > 0)
    ? data.members
    : DEFAULT_MEMBERS;

  const container = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12 } },
  };
  const cardAnim = {
    hidden: { opacity: 0, y: 28 },
    visible: { opacity: 1, y: 0, transition: { duration: baseDur, ease: EASE } },
  };

  return (
    <section id="team" className="px-4 sm:px-6 py-12 sm:py-20" ref={ref}>
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <EditableText
            value={data.heading || "Meet Our Team"}
            field="heading"
            sectionId={section.id}
            editable={editable}
            onFieldUpdate={onFieldUpdate}
            className={`text-3xl md:text-4xl font-bold ${textColor} ${headingExtra}`}
            as="h2"
            style={hStyle}
          />
          {data.subheading && (
            <EditableText
              value={data.subheading}
              field="subheading"
              sectionId={section.id}
              editable={editable}
              onFieldUpdate={onFieldUpdate}
              className={`mt-3 text-base max-w-xl mx-auto ${subColor}`}
              as="p"
            />
          )}
          <div className="mt-4 mx-auto h-1 w-12 rounded-full" style={{ background: "var(--color-primary)" }} />
        </motion.div>

        {/* Team Grid */}
        <motion.div
          className="grid gap-4 sm:gap-6 grid-cols-2 sm:grid-cols-2 lg:grid-cols-4"
          variants={container}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {members.map((member, i) => (
            <motion.div
              key={i}
              variants={cardAnim}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className={`p-6 text-center group ${cardClass}`}
            >
              {/* Photo or avatar */}
              <div className="mb-4 flex justify-center">
                {member.photo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={member.photo}
                    alt={member.name}
                    className="w-20 h-20 rounded-full object-cover ring-2 ring-offset-2 transition-all group-hover:ring-4"
                    style={{ ringColor: "var(--color-primary)" } as React.CSSProperties}
                  />
                ) : (
                  <div className="relative">
                    <AvatarPlaceholder name={member.name} size="large" />
                    <div
                      className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full border-2 border-white flex items-center justify-center text-[8px] font-bold text-white"
                      style={{ background: "var(--color-secondary)" }}
                    >
                      ✓
                    </div>
                  </div>
                )}
              </div>

              {/* Name */}
              <h3 className={`font-bold text-base ${textColor}`} style={hStyle}>
                {member.name}
              </h3>

              {/* Credentials badge */}
              {member.credentials && (
                <span
                  className="inline-block mt-1 text-[10px] font-bold tracking-wider px-2 py-0.5 rounded-full"
                  style={{
                    background: dark ? "rgba(255,255,255,0.06)" : "var(--color-primary)10",
                    color: "var(--color-primary)",
                  }}
                >
                  {member.credentials}
                </span>
              )}

              {/* Title */}
              <p className={`mt-2 text-sm font-medium ${subColor}`}>{member.title}</p>

              {/* Specialty tag */}
              {member.specialty && (
                <p
                  className="mt-1 text-xs font-semibold"
                  style={{ color: "var(--color-secondary)" }}
                >
                  {member.specialty}
                </p>
              )}

              {/* Bio */}
              {member.bio && (
                <p className={`mt-3 text-xs leading-relaxed ${subColor}`}>{member.bio}</p>
              )}

              {/* Bottom accent line */}
              <div
                className="mt-4 mx-auto h-0.5 w-8 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: "var(--color-primary)" }}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
