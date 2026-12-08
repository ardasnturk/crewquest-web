import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { defineConfig, type Plugin } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";
import { APP_STORE_ID, SITE_URL } from "./src/config";
import { DICTIONARIES } from "./src/i18n/dictionaries";
import { LANGUAGES, LOCALIZED_PAGES, pagePath, type Language, type LocalizedPage } from "./src/i18n/types";

// Emits <meta name="apple-itunes-app"> only once the App Store ID is known.
function appleSmartBanner(): Plugin {
  return {
    name: "apple-smart-banner",
    transformIndexHtml: (html) =>
      html.replace("<!--APPLE_ITUNES_APP-->", APP_STORE_ID ? `<meta name="apple-itunes-app" content="app-id=${APP_STORE_ID}" />` : ""),
  };
}

// /join/<CODE> has no real file: in dev and preview, serve the same entry GitHub Pages serves (404.html).
function joinFallback(): Plugin {
  const rewrite = (server: { middlewares: { use: (fn: (req: any, res: any, next: () => void) => void) => unknown } }): void => {
    server.middlewares.use((req, _res, next) => {
      if (/^\/join\/[^?]+/.test(req.url ?? "")) req.url = "/404.html";
      next();
    });
  };
  return { name: "join-fallback", configureServer: rewrite, configurePreviewServer: rewrite };
}

const escapeHtml = (text: string): string => text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const urlFor = (page: LocalizedPage, language: Language): string => `${SITE_URL}${pagePath(page, language)}`;

/** The managed <head> tags of one page in one language: title, description, canonical, hreflang for every language, Open Graph. */
function seoTags(page: LocalizedPage, language: Language): string {
  const t = DICTIONARIES[language];
  const titles: Record<LocalizedPage, string> = {
    home: t.meta.title,
    privacy: `${t.legal.privacyTitle} – Crewquest`,
    terms: `${t.legal.termsTitle} – Crewquest`,
    support: `${t.support.title} – Crewquest`,
  };
  const title = escapeHtml(titles[page]);
  const description = escapeHtml(t.meta.description);
  const alternates = LANGUAGES.map((code) => `    <link rel="alternate" hreflang="${code}" href="${urlFor(page, code)}" />`);
  alternates.push(`    <link rel="alternate" hreflang="x-default" href="${urlFor(page, "en")}" />`);
  return [
    `<title>${title}</title>`,
    `    <meta name="description" content="${description}" />`,
    `    <link rel="canonical" href="${urlFor(page, language)}" />`,
    ...alternates,
    `    <meta property="og:title" content="${title}" />`,
    `    <meta property="og:description" content="${description}" />`,
    `    <meta property="og:url" content="${urlFor(page, language)}" />`,
    `    <meta property="og:locale" content="${OG_LOCALES[language]}" />`,
  ].join("\n");
}

const OG_LOCALES: Record<Language, string> = {
  en: "en_US", tr: "tr_TR", de: "de_DE", fr: "fr_FR", es: "es_ES", it: "it_IT", "pt-BR": "pt_BR", nl: "nl_NL", ja: "ja_JP", ko: "ko_KR", "zh-Hans": "zh_CN",
};

const SEO_BLOCK = /<!--seo-->[\s\S]*?<!--\/seo-->/;

// English head tags for the five HTML entries (dev server and the English pages).
function seoHead(): Plugin {
  return {
    name: "seo-head",
    transformIndexHtml: (html) => {
      const page = /data-page="(home|privacy|terms|support)"/.exec(html)?.[1] as LocalizedPage | undefined;
      return page ? html.replace(SEO_BLOCK, `<!--seo-->\n    ${seoTags(page, "en")}\n    <!--/seo-->`) : html;
    },
  };
}

// After the build: one copy of each page per language (/de/privacy/index.html ...) with that language's <html lang>
// and head tags (the same script and styles; the page renders its language from the URL), plus sitemap.xml and robots.txt.
function localizedPages(): Plugin {
  return {
    name: "localized-pages",
    apply: "build",
    closeBundle() {
      const dist = resolve(__dirname, "dist");
      for (const page of LOCALIZED_PAGES) {
        const source = readFileSync(resolve(dist, page === "home" ? "index.html" : `${page}/index.html`), "utf8");
        for (const language of LANGUAGES) {
          if (language === "en") continue;
          const html = source
            .replace('<html lang="en">', `<html lang="${language}">`)
            .replace(SEO_BLOCK, () => `<!--seo-->\n    ${seoTags(page, language)}\n    <!--/seo-->`);
          const target = resolve(dist, `.${pagePath(page, language)}index.html`);
          mkdirSync(dirname(target), { recursive: true });
          writeFileSync(target, html);
        }
      }
      const urls = LOCALIZED_PAGES.flatMap((page) =>
        LANGUAGES.map((language) => {
          const links = [...LANGUAGES.map((code) => [code, urlFor(page, code)]), ["x-default", urlFor(page, "en")]]
            .map(([code, href]) => `    <xhtml:link rel="alternate" hreflang="${code}" href="${href}" />`)
            .join("\n");
          return `  <url>\n    <loc>${urlFor(page, language)}</loc>\n${links}\n  </url>`;
        }),
      );
      writeFileSync(
        resolve(dist, "sitemap.xml"),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join("\n")}\n</urlset>\n`,
      );
      writeFileSync(resolve(dist, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);
    },
  };
}

// One HTML file per page so /privacy/, /terms/ and /support/ work on GitHub Pages without a router.
// 404.html is the invite entry: GitHub Pages serves it for any unknown path, such as /join/ABCD-123.
export default defineConfig({
  base: "/",
  plugins: [react(), tailwindcss(), tsconfigPaths(), appleSmartBanner(), joinFallback(), seoHead(), localizedPages()],
  build: {
    outDir: "dist",
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
        privacy: resolve(__dirname, "privacy/index.html"),
        terms: resolve(__dirname, "terms/index.html"),
        support: resolve(__dirname, "support/index.html"),
        join: resolve(__dirname, "join/index.html"),
        notFound: resolve(__dirname, "404.html"),
      },
    },
  },
});
