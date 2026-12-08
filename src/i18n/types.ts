export const LANGUAGES = ["tr", "en"] as const;
export type Language = (typeof LANGUAGES)[number];
export const LANGUAGE_NAMES: Record<Language, string> = { tr: "Türkçe", en: "English" };

export interface LegalSection {
  title: string;
  paragraphs: string[];
}

export interface Dictionary {
  meta: { title: string; description: string };
  nav: { how: string; features: string; pro: string; faq: string; download: string; language: string; menu: string; skip: string };
  appStore: { small: string; large: string; soon: string; soonSmall: string };
  hero: { tag: string; sub: string; badge: string; mockTitle: string; mockPlace: string; mockFrom: string; mockDistance: string; stamp: string };
  how: { title: string; steps: { title: string; text: string }[] };
  features: { title: string; items: { icon: "map" | "character" | "lock" | "star" | "palette" | "gift"; title: string; text: string }[] };
  pro: { title: string; text: string; points: string[] };
  faq: { title: string; items: { q: string; a: string }[] };
  footer: { privacy: string; terms: string; support: string; rights: string };
  join: {
    kicker: string;
    heading: string;
    lead: string;
    code: string;
    copy: string;
    copied: string;
    openInApp: string;
    redirecting: (seconds: number) => string;
    cancel: string;
    afterInstall: string;
    scanTitle: string;
    scanText: string;
    soon: string;
    invalidTitle: string;
    invalidText: string;
    home: string;
    notFoundTitle: string;
    notFoundText: string;
  };
  legal: {
    back: string;
    updated: string;
    privacyTitle: string;
    termsTitle: string;
    privacyIntro: string;
    termsIntro: string;
    privacySections: LegalSection[];
    termsSections: LegalSection[];
  };
  support: { title: string; intro: string; emailLabel: string; faqTitle: string; faq: { q: string; a: string }[] };
}
