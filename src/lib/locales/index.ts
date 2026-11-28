/**
 * Build-target and locale helpers that are safe to import from Node config
 * files (`react-router.config.ts`, `app/routes.ts`) as well as the app bundle.
 *
 * Nothing here reads `import.meta.env`; the target is always passed in. That
 * keeps the same functions usable while the route manifest is computed at
 * build time.
 */

export const LANGS = ["en-gb", "zh-hans"] as const

export type Lang = (typeof LANGS)[number]

export type SiteTarget = "com" | "cn"

/** Locale served from unprefixed routes, per target. */
export const DEFAULT_LANG_BY_TARGET: Record<SiteTarget, Lang> = {
  com: "en-gb",
  cn: "zh-hans",
}

export const HREFLANG: Record<Lang, string> = {
  "en-gb": "en-GB",
  "zh-hans": "zh-Hans",
}

export const OG_LOCALE: Record<Lang, string> = {
  "en-gb": "en_GB",
  "zh-hans": "zh_CN",
}

export function isLang(value: string | undefined): value is Lang {
  return value === "en-gb" || value === "zh-hans"
}

export function otherLang(lang: Lang): Lang {
  return lang === "en-gb" ? "zh-hans" : "en-gb"
}

/** Normalises a site path to a leading slash and no trailing slash. */
export function normalizePath(path: string): string {
  let result = path.startsWith("/") ? path : `/${path}`
  if (result.length > 1 && result.endsWith("/")) result = result.slice(0, -1)
  return result || "/"
}

/** Adds the locale prefix unless the language is the target's default. */
export function localePathFor(target: SiteTarget, lang: Lang, path: string): string {
  const normalized = normalizePath(path)
  if (lang === DEFAULT_LANG_BY_TARGET[target]) return normalized
  return normalized === "/" ? `/${lang}` : `/${lang}${normalized}`
}

/** Resolves the active language from a pathname. */
export function langForPath(target: SiteTarget, pathname: string): Lang {
  const first = pathname.split("/")[1]
  if (isLang(first)) return first
  return DEFAULT_LANG_BY_TARGET[target]
}

/** Rewrites the current pathname to the same page in another language. */
export function switchLocalePath(target: SiteTarget, pathname: string, lang: Lang): string {
  const current = langForPath(target, pathname)
  let bare = normalizePath(pathname)
  if (current !== DEFAULT_LANG_BY_TARGET[target]) {
    bare = bare.slice(`/${current}`.length) || "/"
    bare = normalizePath(bare)
  }
  return localePathFor(target, lang, bare)
}
