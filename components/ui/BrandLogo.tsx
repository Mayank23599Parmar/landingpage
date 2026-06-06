import Link from "next/link";

interface BrandLogoProps {
  href?: string;
  size?: "sm" | "md" | "lg";
  variant?: "light" | "dark";
  className?: string;
}

export function BrandLogo({
  href = "/",
  size = "md",
  variant = "dark",
  className = "",
}: BrandLogoProps) {
  const sizes = {
    sm: { box: "h-7 w-7 text-xs", text: "text-base" },
    md: { box: "h-8 w-8 text-sm", text: "text-xl" },
    lg: { box: "h-10 w-10 text-base", text: "text-2xl" },
  };
  const colors =
    variant === "light"
      ? { text: "text-white", sub: "text-white/80" }
      : { text: "text-indigo-600", sub: "text-gray-900" };

  const content = (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <span
        className={`${sizes[size].box} inline-flex items-center justify-center rounded-lg bg-gradient-to-br from-indigo-600 to-violet-600 font-bold text-white shadow-sm`}
      >
        P
      </span>
      <span className={`font-bold tracking-tight ${sizes[size].text} ${colors.sub}`}>
        PageCraft
      </span>
    </span>
  );

  if (href) {
    return (
      <Link href={href} className="transition-opacity hover:opacity-90">
        {content}
      </Link>
    );
  }

  return content;
}
