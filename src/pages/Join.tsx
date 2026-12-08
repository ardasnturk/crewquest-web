import { useEffect, useRef, useState } from "react";
import { AppStoreButton } from "../components/AppStoreButton";
import { Icon, StarGlyph } from "../components/Icon";
import { APP_SCHEME, APP_STORE_URL, SITE_URL } from "../config";
import { localize, useLanguage } from "../i18n";
import { codeFromLocation, isIOS, normalizeCode } from "../lib/invite";

const REDIRECT_MS = 2500;

function copyText(text: string): Promise<boolean> {
  if (navigator.clipboard?.writeText) {
    return navigator.clipboard.writeText(text).then(() => true, () => false);
  }
  const area = document.createElement("textarea");
  area.value = text;
  document.body.appendChild(area);
  area.select();
  const ok = document.execCommand("copy");
  area.remove();
  return Promise.resolve(ok);
}

/** iOS with a known App Store ID: show the code, then go to the App Store after a short countdown. */
function useRedirectCountdown(enabled: boolean) {
  const [remaining, setRemaining] = useState<number | null>(enabled ? REDIRECT_MS : null);
  useEffect(() => {
    if (remaining === null) return;
    if (remaining <= 0) {
      if (APP_STORE_URL) window.location.href = APP_STORE_URL;
      return;
    }
    const timer = window.setTimeout(() => setRemaining((value) => (value === null ? null : value - 100)), 100);
    return () => window.clearTimeout(timer);
  }, [remaining]);
  return { remaining, cancel: () => setRemaining(null) };
}

function InviteQR({ url }: { url: string }) {
  const { t } = useLanguage();
  const [svg, setSvg] = useState("");
  useEffect(() => {
    let live = true;
    import("qrcode").then(({ default: QRCode }) =>
      QRCode.toString(url, { type: "svg", margin: 1, color: { dark: "#12152B", light: "#FFFFFF" } }).then((out) => live && setSvg(out)),
    );
    return () => {
      live = false;
    };
  }, [url]);
  return (
    <div className="mt-6 flex items-center gap-5 border-t border-block/20 pt-6">
      <div className="h-36 w-36 shrink-0 bg-white p-1 [&>svg]:h-full [&>svg]:w-full" aria-hidden="true" dangerouslySetInnerHTML={{ __html: svg }} />
      <div>
        <p className="display text-2xl">{t.join.scanTitle}</p>
        <p className="mt-1 text-sm text-muted">{t.join.scanText}</p>
      </div>
    </div>
  );
}

export function Join() {
  const { t, language } = useLanguage();
  const code = normalizeCode(codeFromLocation(window.location));
  const ios = useRef(isIOS()).current;
  const { remaining, cancel } = useRedirectCountdown(!!code && ios && !!APP_STORE_URL);
  const [copied, setCopied] = useState(false);
  const isJoinPath = window.location.pathname.startsWith("/join");

  if (!isJoinPath) {
    return (
      <section className="mx-auto flex min-h-[70vh] max-w-xl flex-col justify-center px-4 pb-16 pt-28 sm:px-6">
        <div className="mission-card p-8">
          <h1 className="display text-4xl">{t.join.notFoundTitle}</h1>
          <p className="mt-3 text-muted">{t.join.notFoundText}</p>
          <a href={localize("/", language)} className="btn btn-primary mt-6">{t.join.home}</a>
        </div>
      </section>
    );
  }

  if (!code) {
    return (
      <section className="mx-auto flex min-h-[70vh] max-w-xl flex-col justify-center px-4 pb-16 pt-28 sm:px-6">
        <div className="mission-card pop-in p-8" role="alert">
          <p className="chip">!</p>
          <h1 className="display mt-4 text-4xl">{t.join.invalidTitle}</h1>
          <p className="mt-3 text-muted">{t.join.invalidText}</p>
          <a href={localize("/", language)} className="btn btn-primary mt-6">{t.join.home}</a>
        </div>
      </section>
    );
  }

  const inviteUrl = `${SITE_URL}/join/${code}`;
  const seconds = remaining === null ? 0 : Math.max(1, Math.ceil(remaining / 1000));

  return (
    <section className="mx-auto flex min-h-[80vh] max-w-xl flex-col justify-center px-4 pb-16 pt-28 sm:px-6">
      <p className="text-center text-muted">{t.join.lead}</p>
      <div className="mission-card pop-in relative mt-4 overflow-hidden p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <p className="display text-2xl text-accent-light">{t.join.kicker}</p>
          <span className="chip gap-1 !bg-gold">+1 <StarGlyph className="h-3.5 w-3.5" /></span>
        </div>
        <h1 className="display mt-2 text-5xl">{t.join.heading}</h1>
        <p className="mt-6 text-sm text-muted">{t.join.code}</p>
        <p className="display mt-1 select-all text-6xl tracking-[0.08em] text-gold sm:text-7xl" data-testid="invite-code">{code}</p>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <button type="button" className="btn btn-primary"
            onClick={() => copyText(code).then((ok) => { setCopied(ok); if (ok) window.setTimeout(() => setCopied(false), 2000); })}>
            <Icon name={copied ? "check" : "copy"} className="h-4 w-4" />
            {copied ? t.join.copied : t.join.copy}
          </button>
          <a href={`${APP_SCHEME}://join/${code}`} className="btn btn-ghost">{t.join.openInApp}</a>
        </div>

        {remaining !== null && (
          <p className="mt-5 text-sm text-mint" role="status" aria-live="polite">
            {t.join.redirecting(seconds)}{" "}
            <button type="button" className="underline hover:text-white" onClick={cancel}>{t.join.cancel}</button>
          </p>
        )}

        {ios && <p className="mt-5 text-sm text-muted">{t.join.afterInstall}</p>}
        {!APP_STORE_URL && <p className="mt-5 text-sm text-muted">{t.join.soon}</p>}
        {!ios && <InviteQR url={inviteUrl} />}
      </div>
      <div className="mt-6 flex justify-center">
        <AppStoreButton />
      </div>
    </section>
  );
}
