const U = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=900&h=600&q=80`;

/** Default About Us skeleton images per industry */
export const ABOUT_PLACEHOLDER_IMAGES: Record<string, string> = {
  clinic: U("1576091160550-2173dba999ef"),
  restaurant: U("1517248135467-4c7edcad34c4"),
  salon: U("1560066984-138dadb4c035"),
  gym: U("1534438327276-14e5300c3a48"),
  tech: U("1498050108023-c5249f4df085"),
  real_estate: U("1560518883-ce09059eeffa"),
  retail: U("1441986300917-64674bd600d8"),
  creative: U("1452587925148-ce544e77e70d"),
  education: U("1523240795612-9a054b0db644"),
  professional: U("1497366216548-37526070297c"),
  other: U("1497366216548-37526070297c"),
};

export function getAboutPlaceholderImage(industry?: string): string {
  if (!industry) return ABOUT_PLACEHOLDER_IMAGES.clinic;
  return ABOUT_PLACEHOLDER_IMAGES[industry] ?? ABOUT_PLACEHOLDER_IMAGES.clinic;
}
