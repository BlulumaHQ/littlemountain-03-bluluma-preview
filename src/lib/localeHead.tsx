// Canonical, hreflang and <html lang> rules shared by every page.
import { SITE_URL, ZH_LANG, localePath } from "@/lib/locale";

/** The Insights articles exist in English only, so they have no Chinese alternate. */
export const isTranslated = (path: string) => !path.startsWith("/insights");

export const htmlLang = (lang: string) => (lang === "zh" ? ZH_LANG : lang);

export const canonicalUrl = (lang: string, path: string) =>
  SITE_URL + localePath(lang === "zh" && isTranslated(path), path);

/** <link rel="alternate"> elements for use inside <Helmet>. */
export const alternateLinks = (path: string) =>
  [
    ["en", SITE_URL + path],
    ...(isTranslated(path) ? [[ZH_LANG, SITE_URL + localePath(true, path)]] : []),
    ["x-default", SITE_URL + path],
  ].map(([hreflang, href]) => <link key={hreflang} rel="alternate" hrefLang={hreflang} href={href} />);
