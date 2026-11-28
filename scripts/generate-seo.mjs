#!/usr/bin/env node
/**
 * Writes sitemap.xml and robots.txt into the client build.
 *
 * Prerender paths are derived from the content snapshot the same way
 * `src/content/manifest.ts` does. Keep the two in step when routes change.
 *
 * Usage: node scripts/generate-seo.mjs [com|cn]
 */

import { readFileSync, writeFileSync } from "node:fs"
import { resolve } from "node:path"

const target = (process.argv[2] ?? process.env.SITE_TARGET) === "cn" ? "cn" : "com"
const origin = target === "cn" ? "https://onixbyte.cn" : "https://onixbyte.com"
const defaultLang = target === "cn" ? "zh-hans" : "en-gb"
const otherLang = defaultLang === "en-gb" ? "zh-hans" : "en-gb"

const snapshot = JSON.parse(readFileSync(resolve("src/content/snapshot.json"), "utf8"))

const staticRoutes = [
  "/",
  "/services",
  "/products",
  "/work",
  "/blog",
  "/about",
  "/contact",
  "/legal/privacy",
  "/legal/terms",
]

const dynamicRoutes = [
  ...snapshot.services.map((item) => `/services/${item.slug}`),
  ...snapshot.products.map((item) => `/products/${item.slug}`),
  ...snapshot.cases.map((item) => `/work/${item.slug}`),
  ...snapshot.posts.map((item) => `/blog/${item.slug}`),
]

function localePath(lang, path) {
  if (lang === defaultLang) return path
  return path === "/" ? `/${lang}` : `/${lang}${path}`
}

function priority(path) {
  if (path === "/") return "1.0"
  if (path === "/services" || path === "/products") return "0.9"
  if (path.startsWith("/legal")) return "0.3"
  if (path.split("/").length > 2) return "0.6"
  return "0.7"
}

const paths = [...new Set([...staticRoutes, ...dynamicRoutes])]

const urls = paths
  .flatMap((path) => [localePath(defaultLang, path), localePath(otherLang, path)])
  .map(
    (path) =>
      `  <url>\n    <loc>${origin}${path}</loc>\n    <changefreq>weekly</changefreq>\n    <priority>${priority(path.replace(/^\/(zh-hans|en-gb)(?=\/|$)/, "") || "/")}</priority>\n  </url>`
  )
  .join("\n")

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
const robots = `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`

writeFileSync(resolve("dist/sitemap.xml"), sitemap, "utf8")
writeFileSync(resolve("dist/robots.txt"), robots, "utf8")

console.log(`Wrote sitemap.xml and robots.txt for ${target} (${paths.length * 2} URLs)`)
