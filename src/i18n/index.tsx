import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { DICTIONARIES } from "./dictionaries";
import { LANGUAGES, languageFromPath, pagePath, type Dictionary, type Language, type LocalizedPage } from "./types";

export * from "./types";

const STORAGE_KEY = "heartquest-language";

function isLanguage(value: string | null | undefined): value is Language {
  return !!value && (LANGUAGES as readonly string[]).includes(value);
}

/** Maps a browser language tag (pt-PT, zh-CN, de-AT ...) to one of ours. Traditional Chinese falls back to English. */
function fromBrowserTag(tag: string): Language | null {
  const lower = tag.toLowerCase();
  const base = lower.split("-")[0];
  if (base === "pt") return "pt-BR";
  if (base === "zh") return /hant|-tw|-hk|-mo/.test(lower) ? null : "zh-Hans";
  return isLanguage(base) ? base : null;
}

/** The /<language>/ folder of the URL, then ?lang=, then the saved choice, then the browser languages, then English. */
function detect(): Language {
  const fromPath = languageFromPath(window.location.pathname);
  if (fromPath) return fromPath;
  const query = new URLSearchParams(window.location.search).get("lang");
  if (isLanguage(query)) return query;
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (isLanguage(saved)) return saved;
  } catch {
    // Storage can be unavailable (private mode); fall through.
  }
  for (const preferred of navigator.languages ?? [navigator.language]) {
    const match = fromBrowserTag(preferred);
    if (match) return match;
  }
  return "en";
}

interface LanguageContextValue {
  language: Language;
  t: Dictionary;
  setLanguage: (language: Language) => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(detect);
  const t = DICTIONARIES[language];

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const setLanguage = (next: Language) => {
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore: the choice just won't be remembered.
    }
    // Home, privacy, terms and support have one URL per language: go there. The invite and 404 pages just switch text.
    const page = document.body.dataset.page as LocalizedPage | "join" | undefined;
    if (page && page !== "join" && !window.location.pathname.startsWith("/join")) {
      const target = pagePath(page, next);
      if (window.location.pathname !== target) {
        window.location.assign(target);
        return;
      }
    }
    setLanguageState(next);
  };

  return <LanguageContext.Provider value={{ language, t, setLanguage }}>{children}</LanguageContext.Provider>;
}

/** Prefixes a site path (/privacy/, /#faq, /) with the current language folder. */
export function localize(path: string, language: Language): string {
  const slug = language === "en" ? "" : pagePath("home", language);
  return slug ? `${slug}${path.replace(/^\//, "")}` : path;
}

export function useLanguage(): LanguageContextValue {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used inside LanguageProvider");
  return context;
}
