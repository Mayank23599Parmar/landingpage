import {
  Star,
  Heart,
  Sparkles,
  Shield,
  Zap,
  Award,
  Check,
  Gift,
  Smile,
  Scissors,
  Dumbbell,
  Code,
  Home,
  BookOpen,
  Globe,
  Camera,
  Coffee,
  Briefcase,
  Leaf,
  Stethoscope,
  UtensilsCrossed,
  Sparkle,
  Monitor,
  ShoppingBag,
  Palette,
  GraduationCap,
  LayoutGrid,
  Wand2,
  Gem,
  Hexagon,
  Circle,
  Phone,
  Mail,
  MessageCircle,
  Share2,
  PlayCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  FileText,
  CreditCard,
  LogOut,
  Pencil,
  Send,
  Target,
  Rocket,
  User,
  Tag,
  Settings,
  Link2,
  MapPin,
  Upload,
  type LucideIcon,
} from "lucide-react";

export const SERVICE_ICONS: Record<string, LucideIcon> = {
  star: Star,
  heart: Heart,
  sparkles: Sparkles,
  shield: Shield,
  zap: Zap,
  award: Award,
  check: Check,
  gift: Gift,
  tooth: Smile,
  braces: Smile,
  cut: Scissors,
  spa: Sparkle,
  dumbbell: Dumbbell,
  code: Code,
  home: Home,
  book: BookOpen,
  camera: Camera,
  coffee: Coffee,
  briefcase: Briefcase,
  leaf: Leaf,
};

export function ServiceIcon({
  name,
  className = "h-5 w-5",
}: {
  name?: string;
  className?: string;
}) {
  const Icon = (name && SERVICE_ICONS[name]) || Star;
  return <Icon className={className} aria-hidden />;
}

export const INDUSTRY_ICONS: Record<string, LucideIcon> = {
  all: LayoutGrid,
  clinic: Stethoscope,
  restaurant: UtensilsCrossed,
  salon: Sparkle,
  gym: Dumbbell,
  tech: Monitor,
  real_estate: Home,
  retail: ShoppingBag,
  creative: Palette,
  education: GraduationCap,
  professional: Briefcase,
  other: Globe,
};

export const STYLE_ICONS: Record<string, LucideIcon> = {
  all: LayoutGrid,
  animated: Wand2,
  professional: Gem,
  bold: Hexagon,
  simple: Circle,
};

export function IndustryIcon({
  id,
  className = "h-4 w-4",
}: {
  id: string;
  className?: string;
}) {
  const Icon = INDUSTRY_ICONS[id] || LayoutGrid;
  return <Icon className={className} aria-hidden />;
}

export function StyleIcon({
  id,
  className = "h-4 w-4",
}: {
  id: string;
  className?: string;
}) {
  const Icon = STYLE_ICONS[id] || LayoutGrid;
  return <Icon className={className} aria-hidden />;
}

export function StarRating({ rating, className = "" }: { rating: number; className?: string }) {
  return (
    <span className={`inline-flex gap-0.5 ${className}`} aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`h-3.5 w-3.5 ${i < rating ? "fill-amber-400 text-amber-400" : "text-gray-300"}`}
        />
      ))}
    </span>
  );
}

export {
  Star,
  Heart,
  Phone,
  Mail,
  MessageCircle,
  Share2,
  PlayCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  FileText,
  CreditCard,
  LogOut,
  Pencil,
  Send,
  Target,
  Rocket,
  User,
  Tag,
  Settings,
  Link2,
  MapPin,
  Upload,
  LayoutGrid,
  Stethoscope,
  Briefcase,
  BookOpen,
  Globe,
  Shield,
  Zap,
  Check,
};
