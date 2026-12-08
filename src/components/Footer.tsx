import { localize, useLanguage } from "../i18n";

export function Footer() {
  const { t, language } = useLanguage();
  return (
    <footer className="border-t border-block/20 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-sm text-muted sm:flex-row sm:px-6">
        <p>© 2026 Crewquest. {t.footer.rights}</p>
        <nav className="flex gap-6">
          <a href={localize("/privacy/", language)} className="hover:text-white">{t.footer.privacy}</a>
          <a href={localize("/terms/", language)} className="hover:text-white">{t.footer.terms}</a>
          <a href={localize("/support/", language)} className="hover:text-white">{t.footer.support}</a>
        </nav>
      </div>
    </footer>
  );
}
