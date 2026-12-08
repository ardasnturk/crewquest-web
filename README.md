# Crewquest web

Site and invite links for the Crewquest iOS app (https://crewquest.ardasnturk.com; repo and bundle IDs keep the old
`heartquest` name). The old host `heartquest.ardasnturk.com` is served by the separate `heartquest-redirect` site, which
sends every path to the same path here and serves the same AASA. Vite + React 19 + Tailwind 4, in the app's 11 languages.

```
npm install
npm run dev       # http://localhost:5173
npm run build     # type-check + build into dist/
npm run preview   # serves dist/
```

Pages: `/`, `/privacy/`, `/terms/`, `/support/`, `/join/<CODE>` (one HTML entry per page, no router).

## Languages

English (root), Turkish, German, French, Spanish, Italian, Brazilian Portuguese, Dutch, Japanese, Korean and Simplified
Chinese: `src/i18n/<language>.ts`, all typed by `src/i18n/types.ts`. Home, privacy, terms and support exist once per
language at `/<slug>/...` (`/de/privacy/`, `/pt-br/terms/`, `/zh-hans/support/`; English stays at `/privacy/` etc.).
After `vite build`, the `localizedPages` plugin in `vite.config.ts` copies each built page into every language folder with
that language's `<html lang>`, title, description, canonical and `hreflang` links, and writes `dist/sitemap.xml` and
`dist/robots.txt`. The page text is rendered by React from the URL's language folder (unprefixed pages, such as `/join/<CODE>`,
use the saved choice, then the browser language). The picker navigates to the other language's URL. `{email}` and `{eula}` in
the texts are filled from `src/config.ts`. en-GB is served by English.

## Config (`src/config.ts`)

- `APP_STORE_ID` is `null` until App Store Connect has created the app. While null, every App Store button is a disabled
  "Yakında / Coming soon" state, the `apple-itunes-app` smart-banner meta is not emitted, and the invite page does not
  redirect to the App Store (it shows the code and a coming-soon note). Set the ID and rebuild to turn all of that on;
  `APP_STORE_URL` is derived from it.
- `SITE_URL`, `SUPPORT_EMAIL`, `APP_SCHEME` (`heartquest`, the app's unchanged URL scheme, used by "Open in app").

## Invite deep links

Invite URL: `https://crewquest.ardasnturk.com/join/XXXX-XXX` (the app also accepts the old host). Lowercase and a missing hyphen are accepted and normalized.

- `public/.well-known/apple-app-site-association` (Universal Links, app ID `5JMD3VSD7N.com.ardasnturk.heartquest`,
  path `/join/*`) and `public/.nojekyll` (so GitHub Pages serves `.well-known`). With the app installed iOS opens the app
  directly and this page never loads; the page is the fallback (app missing, desktop, in-app browser).
- GitHub Pages has no rewrites. `/join/ABCD-123` is not a real file, so Pages answers with `404.html`. `404.html` is a
  full copy of the site entry (same script, absolute asset URLs), and `src/main.tsx` renders the join page whenever the
  path starts with `/join`; any other unknown path gets a "page not found" card. `join/index.html` serves `/join/?c=ABCD-123`.
  Browsers show the page correctly even though Pages sends status 404 (it is `noindex`).
- Join page: crew-invite mission card, big code, copy button, "Open in app" (`heartquest://join/<CODE>`), App Store button.
  iOS/iPadOS (iPadOS detected via `maxTouchPoints`) with `APP_STORE_ID` set: 2.5 s countdown with a cancel link, then the
  App Store. Elsewhere: a QR code of the invite URL (client-side, `qrcode`, loaded lazily). Invalid code: friendly error card.
- In `vite dev` / `vite preview` a small plugin serves `404.html` for `/join/*` so the same URL works locally.

## Assets

`scripts/make-assets.sh` renders `public/assets/icon.png` and `og.png` from `scripts/icon.svg` and `scripts/og.svg`
(macOS `qlmanage` + `sips`). The mark matches the app icon: a mint pin with a quest "!" and a gold flag on night.

## Deploy

Push to `main`; `.github/workflows/deploy.yml` builds and publishes `dist/` to GitHub Pages. `public/CNAME` holds the domain.
