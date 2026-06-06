"use client";

import type { PageSection } from "@/lib/types";
import type { TemplateTheme } from "@/lib/templateThemes";
import { Share2, Globe, PlayCircle } from "lucide-react";

interface Props {
  section: PageSection;
  theme?: TemplateTheme;
}

export function SocialSection({ section, theme }: Props) {
  const data = section.data as {
    instagram?: string | null;
    facebook?: string | null;
    youtube?: string | null;
  };

  const links = [
    { label: "Instagram", url: data.instagram, Icon: Share2 },
    { label: "Facebook", url: data.facebook, Icon: Globe },
    { label: "YouTube", url: data.youtube, Icon: PlayCircle },
  ].filter((l) => l.url);

  if (!links.length) return null;

  const dark = theme?.dark ?? false;
  const btnStyle = dark
    ? "border border-white/20 text-white hover:bg-white/10"
    : "border border-gray-200 text-gray-700 hover:bg-gray-50";

  return (
    <section className="px-6 py-12">
      <div className="mx-auto flex max-w-6xl flex-wrap justify-center gap-3">
        {links.map((link) => (
          <a
            key={link.label}
            href={link.url!}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-medium transition ${btnStyle}`}
          >
            <link.Icon className="h-4 w-4" />
            {link.label}
          </a>
        ))}
      </div>
    </section>
  );
}
