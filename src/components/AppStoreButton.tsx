import { APP_STORE_URL } from "../config";
import { useLanguage } from "../i18n";

const APPLE_PATH =
  "M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z";

/** App Store badge. With no App Store ID yet it renders a disabled "Coming soon" state. */
export function AppStoreButton() {
  const { t } = useLanguage();
  const content = (
    <>
      <svg className="h-8 w-8" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={APPLE_PATH} /></svg>
      <span className="text-left leading-tight">
        <span className="block text-xs opacity-80">{APP_STORE_URL ? t.appStore.small : t.appStore.soonSmall}</span>
        <span className="block text-lg font-bold">{APP_STORE_URL ? t.appStore.large : t.appStore.soon}</span>
      </span>
    </>
  );
  if (!APP_STORE_URL) {
    return (
      <span role="button" aria-disabled="true" className="inline-flex cursor-not-allowed items-center gap-3 border border-block/40 bg-card px-5 py-3 text-muted">
        {content}
      </span>
    );
  }
  return (
    <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer"
      className="inline-flex items-center gap-3 bg-white px-5 py-3 text-night transition hover:-translate-y-0.5 hover:bg-accent-light">
      {content}
    </a>
  );
}
