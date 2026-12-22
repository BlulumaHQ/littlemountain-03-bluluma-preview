// After `vite build`: write server-rendered HTML for every page in both languages, plus sitemap.xml.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Modules such as the Supabase client expect browser storage when imported.
const memory = new Map();
globalThis.localStorage = {
  getItem: (k) => memory.get(k) ?? null,
  setItem: (k, v) => memory.set(k, String(v)),
  removeItem: (k) => memory.delete(k),
};

const { paths, render } = await import("../dist-ssr/entry-server.js");
const SITE = "https://littlemountaindental.ca";
const today = new Date().toISOString().slice(0, 10);
const template = readFileSync("dist/index.html", "utf8");
// Tags that each page replaces with its own.
const stripped = template
  .replace(/<title>[\s\S]*?<\/title>\s*/, "")
  .replace(/<meta\s+(?:name|property)="(?:description|og:title|og:description|og:url|twitter:title|twitter:description)"[^>]*>\s*/g, "")
  .replace(/<link\s+rel="canonical"[^>]*>\s*/g, "");

// Fallback for unknown URLs (see public/_redirects): the empty app shell.
writeFileSync("dist/app.html", stripped.replace("</head>", "  <title>Little Mountain Dental Centre</title>\n</head>"));

const urls = [];
let count = 0;
for (const path of paths) {
  for (const lang of ["en", "zh"]) {
    const { body, helmet, url, translated } = render(path, lang);
    const tags = [helmet.title, helmet.meta, helmet.link, helmet.script].map((t) => t.toString()).filter(Boolean);
    const attrs = helmet.htmlAttributes.toString();
    const html = stripped
      .replace(/<html lang="[^"]*">/, () => `<html ${attrs}>`)
      .replace("</head>", () => `  ${tags.join("\n  ")}\n</head>`)
      .replace('<div id="root"></div>', () => `<div id="root">${body}</div>`);
    const file = url.endsWith("/") ? `dist${url}index.html` : `dist${url}.html`;
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, html);
    count++;
    // Only real translations go in the sitemap.
    if (lang === "en" || translated) {
      const canonical = html.match(/rel="canonical" href="([^"]+)"/)[1];
      const alternates = [...html.matchAll(/rel="alternate" hrefLang="([^"]+)" href="([^"]+)"/gi)].map((m) => ({
        hreflang: m[1],
        href: m[2],
      }));
      urls.push({ canonical, alternates });
    }
  }
}

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls
  .map(
    (h) => `  <url>
    <loc>${h.canonical}</loc>
    <lastmod>${today}</lastmod>
${h.alternates.map((a) => `    <xhtml:link rel="alternate" hreflang="${a.hreflang}" href="${a.href}"/>`).join("\n")}
  </url>`,
  )
  .join("\n")}
</urlset>
`;
writeFileSync("dist/sitemap.xml", sitemap);
rmSync("dist-ssr", { recursive: true, force: true });
console.log(`prerendered ${count} pages (${urls.length} in sitemap) for ${SITE}`);
