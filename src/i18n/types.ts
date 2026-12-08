export const LANGUAGES = ["en", "tr", "de", "fr", "es", "it", "pt-BR", "nl", "ja", "ko", "zh-Hans"] as const;
export type Language = (typeof LANGUAGES)[number];
export const LANGUAGE_NAMES: Record<Language, string> = {
  en: "English",
  tr: "Türkçe",
  de: "Deutsch",
  fr: "Français",
  es: "Español",
  it: "Italiano",
  "pt-BR": "Português (Brasil)",
  nl: "Nederlands",
  ja: "日本語",
  ko: "한국어",
  "zh-Hans": "简体中文",
};

/** URL folder per language: English lives at the root, the others under /<slug>/ (e.g. /de/privacy/, /pt-br/terms/). */
export const LANGUAGE_SLUGS: Record<Language, string> = {
  en: "",
  tr: "tr",
  de: "de",
  fr: "fr",
  es: "es",
  it: "it",
  "pt-BR": "pt-br",
  nl: "nl",
  ja: "ja",
  ko: "ko",
  "zh-Hans": "zh-hans",
};

/** Pages that exist once per language. */
export const LOCALIZED_PAGES = ["home", "privacy", "terms", "support"] as const;
export type LocalizedPage = (typeof LOCALIZED_PAGES)[number];

/** Path of a localized page: pagePath("privacy", "de") is "/de/privacy/", pagePath("home", "en") is "/". */
export function pagePath(page: LocalizedPage, language: Language): string {
  const slug = LANGUAGE_SLUGS[language];
  const folder = page === "home" ? "" : `${page}/`;
  return slug ? `/${slug}/${folder}` : `/${folder}`;
}

/** The language named by a leading /<slug>/ folder, if any. */
export function languageFromPath(pathname: string): Language | null {
  const first = pathname.split("/")[1]?.toLowerCase();
  if (!first) return null;
  return LANGUAGES.find((code) => LANGUAGE_SLUGS[code] === first && first !== "") ?? null;
}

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
  features: { title: string; items: { icon: "map" | "character" | "lock" | "star" | "palette" | "pin"; title: string; text: string }[] };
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
