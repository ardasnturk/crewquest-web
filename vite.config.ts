import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { resolve } from "node:path";
import { defineConfig, type Plugin } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";
import { APP_STORE_ID } from "./src/config";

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

// One HTML file per page so /privacy/, /terms/ and /support/ work on GitHub Pages without a router.
// 404.html is the invite entry: GitHub Pages serves it for any unknown path, such as /join/ABCD-123.
export default defineConfig({
  base: "/",
  plugins: [react(), tailwindcss(), tsconfigPaths(), appleSmartBanner(), joinFallback()],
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
