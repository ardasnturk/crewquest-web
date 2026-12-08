import { SUPPORT_EMAIL } from "../config";
import { useLanguage } from "../i18n";

export function Support() {
  const { t } = useLanguage();
  return (
    <article className="mx-auto max-w-3xl px-4 pb-24 pt-28 sm:px-6">
      <h1 className="display text-5xl">{t.support.title}</h1>
      <p className="mt-6 text-lg text-white/85">{t.support.intro}</p>
      <div className="mission-card mt-8 p-6">
        <p className="text-sm text-muted">{t.support.emailLabel}</p>
        <a href={`mailto:${SUPPORT_EMAIL}`} className="display mt-1 inline-block break-all text-3xl text-accent-light hover:underline">{SUPPORT_EMAIL}</a>
      </div>
      <h2 className="display mt-12 text-3xl">{t.support.faqTitle}</h2>
      <div className="mt-4 space-y-3">
        {t.support.faq.map((item) => (
          <details key={item.q} className="mission-card group p-5">
            <summary className="cursor-pointer font-semibold">{item.q}</summary>
            <p className="mt-3 text-white/75">{item.a}</p>
          </details>
        ))}
      </div>
    </article>
  );
}
