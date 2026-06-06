export type BusinessCategory =
  | "restaurant"
  | "clinic"
  | "salon"
  | "retail"
  | "gym"
  | "tech"
  | "real_estate"
  | "education"
  | "creative"
  | "professional"
  | "other";

export interface OnboardingData {
  fullName?: string;
  businessName?: string;
  email?: string;
  whatsapp?: string;
  category?: BusinessCategory;
  services?: { name: string; description: string }[];
  social?: { instagram?: string; facebook?: string; youtube?: string };
  about?: {
    text?: string;
    foundingYear?: number;
    teamSize?: string;
    mission?: string;
  };
  location?: {
    address?: string;
    googleMapsEmbed?: string;
    workingHours?: string;
  };
  heroImage?: string;
}

export interface PageSection {
  id: string;
  type: string;
  visible: boolean;
  order: number;
  data: Record<string, unknown>;
}

export interface PageSEO {
  title: string;
  description: string;
  keywords: string[];
  ogImage?: string;
  canonicalUrl?: string;
}

export interface PageSettings {
  primaryColor: string;
  secondaryColor: string;
  backgroundColor: string;
  textColor?: string;
  fontPairing: string;
  favicon?: string;
}

export interface PageData {
  _id?: string;
  userId?: string;
  slug: string;
  status: "draft" | "published";
  templateId: string;
  seo: PageSEO;
  settings: PageSettings;
  sections: PageSection[];
  createdAt?: string;
  updatedAt?: string;
}

export interface TemplateMeta {
  id: string;
  name: string;
  style: "animated" | "simple" | "professional" | "bold";
  industries: string[];
  recommendedFor: BusinessCategory[];
  colors: { primary: string; secondary: string };
  description: string;
}
