import { useState } from "react";
import { APP_STORE_URL } from "../config";
import { localize, useLanguage } from "../i18n";
import { Icon } from "./Icon";
import { LanguageSelect } from "./LanguageSelect";

export function Header() {
  const { t, language } = useLanguage();
  const [open, setOpen] = useState(false);
  const links = [
    { href: localize("/#how", language), label: t.nav.how },
    { href: localize("/#features", language), label: t.nav.features },
    { href: localize("/#pro", language), label: t.nav.pro },
    { href: localize("/#faq", language), label: t.nav.faq },
  ];
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-block/20 bg-night/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <a href={localize("/", language)} className="flex shrink-0 items-center gap-2.5" onClick={() => setOpen(false)}>
          <img src="/assets/icon.png" alt="" width={32} height={32} className="h-8 w-8" />
          <span className="display text-2xl">Crewquest</span>
        </a>
        <nav className="hidden items-center gap-6 text-sm font-medium text-muted lg:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="transition hover:text-white">{link.label}</a>
          ))}
        </nav>
        <div className="flex items-center gap-2 sm:gap-3">
          <LanguageSelect className="text-white" />
          {APP_STORE_URL && (
            <span className="hidden sm:block">
              <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary !py-2 text-sm">
                {t.nav.download}
              </a>
            </span>
          )}
          <button type="button" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen((v) => !v)}
            className="inline-flex h-9 w-9 items-center justify-center border border-block/40 lg:hidden">
            <span className="sr-only">{t.nav.menu}</span>
            <Icon name={open ? "close" : "menu"} className="h-4 w-4" />
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-menu" className="border-t border-block/20 bg-night px-4 py-3 lg:hidden">
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)} className="block py-2.5 font-medium text-muted hover:text-white">{link.label}</a>
          ))}
        </nav>
      )}
    </header>
  );
}
