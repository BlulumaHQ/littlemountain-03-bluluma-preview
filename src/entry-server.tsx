// Build-time server rendering, used by scripts/prerender.mjs.
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import type { HelmetServerState } from "react-helmet-async";
import { AppShell } from "./App";
import { articles } from "@/lib/insights";
import { ZH_PREFIX, localePath } from "@/lib/locale";
import { isTranslated } from "@/lib/localeHead";

export const paths = [
  "/",
  "/services",
  "/services/dental-implants",
  "/faq",
  "/insights",
  ...articles.map((a) => `/insights/${a.slug}`),
];

export function render(path: string, lang: "en" | "zh") {
  const zh = lang === "zh";
  const helmetContext: { helmet?: HelmetServerState } = {};
  const body = renderToString(
    <AppShell
      serverLang={lang}
      helmetContext={helmetContext}
      router={(children) => (
        <StaticRouter basename={zh ? ZH_PREFIX : "/"} location={zh ? `${ZH_PREFIX}${path}` : path}>
          {children}
        </StaticRouter>
      )}
    />,
  );
  return { body, helmet: helmetContext.helmet!, url: localePath(zh, path), translated: isTranslated(path) };
}
