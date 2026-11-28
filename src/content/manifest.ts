import { LANGS, localePathFor, type SiteTarget } from "../lib/locales"
import { cases, posts, products, services } from "./index"

const STATIC_ROUTES = [
  "/",
  "/services",
  "/products",
  "/work",
  "/blog",
  "/about",
  "/contact",
  "/legal/privacy",
  "/legal/terms",
] as const

/**
 * Every route to prerender for a target, both locales included.
 *
 * Dynamic slugs come from the content snapshot, so a new case study or post
 * published in Directus is picked up by the next `content:pull` + build.
 */
export function getPrerenderPaths(target: SiteTarget): string[] {
  const paths = new Set<string>()

  for (const lang of LANGS) {
    for (const path of STATIC_ROUTES) paths.add(localePathFor(target, lang, path))
    for (const service of services) {
      paths.add(localePathFor(target, lang, `/services/${service.slug}`))
    }
    for (const product of products) {
      paths.add(localePathFor(target, lang, `/products/${product.slug}`))
    }
    for (const item of cases) {
      paths.add(localePathFor(target, lang, `/work/${item.slug}`))
    }
    for (const post of posts) {
      paths.add(localePathFor(target, lang, `/blog/${post.slug}`))
    }
  }

  return [...paths]
}
