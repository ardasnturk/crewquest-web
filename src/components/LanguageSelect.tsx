import { LANGUAGES, LANGUAGE_NAMES, useLanguage, type Language } from "../i18n";
import { Icon } from "./Icon";

export function LanguageSelect({ className = "" }: { className?: string }) {
  const { language, setLanguage, t } = useLanguage();
  return (
    <label className={`relative inline-flex items-center ${className}`}>
      <span className="sr-only">{t.nav.language}</span>
      <Icon name="globe" className="pointer-events-none absolute left-2.5 h-4 w-4 opacity-70" />
      <select value={language} onChange={(event) => setLanguage(event.target.value as Language)}
        className="h-9 w-9 appearance-none truncate border border-block/40 bg-transparent py-1.5 pl-8 pr-0 text-sm font-medium text-transparent hover:border-accent sm:h-auto sm:w-auto sm:pr-8 sm:text-inherit">
        {LANGUAGES.map((code) => (
          <option key={code} value={code} className="bg-night text-white">{LANGUAGE_NAMES[code]}</option>
        ))}
      </select>
      <Icon name="chevron" className="pointer-events-none absolute right-2.5 hidden h-4 w-4 opacity-70 sm:block" />
    </label>
  );
}
