/**
 * Client-side site constants for the running build.
 *
 * The build target is injected by `vite.config.ts` so the other target's
 * filing numbers and social links never reach the bundle.
 */

import {
  DEFAULT_LANG_BY_TARGET,
  localePathFor,
  otherLang,
  type Lang,
  type SiteTarget,
} from "@/lib/locales"

export type { Lang, SiteTarget }

export const SITE_TARGET: SiteTarget = import.meta.env.SITE_TARGET === "cn" ? "cn" : "com"

export const DEFAULT_LANG: Lang = DEFAULT_LANG_BY_TARGET[SITE_TARGET]

export const OTHER_LANG: Lang = otherLang(DEFAULT_LANG)

export const ORIGINS: Record<SiteTarget, string> = {
  com: "https://onixbyte.com",
  cn: "https://onixbyte.cn",
}

export const ORIGIN = ORIGINS[SITE_TARGET]

/** Mainland China ICP filing number. `.cn` build only. */
export const ICP_NUMBER = "湘ICP备2026042635号-1"

export const MIIT_URL = "https://beian.miit.gov.cn/"

/** Public Security filing number. `.cn` build only. */
export const MPS_NUMBER = "苏公网安备32011502014354号"

export const MPS_URL = "https://beian.mps.gov.cn/#/query/webSearch?code=32011502014354"

export const MPS_BADGE_SRC = "/mps-badge.png"

export function localePath(lang: Lang, path: string): string {
  return localePathFor(SITE_TARGET, lang, path)
}

export function absoluteUrl(lang: Lang, path: string): string {
  return `${ORIGIN}${localePath(lang, path)}`
}

/** Locales links from CMS content, leaving external links untouched. */
export function localizedHref(lang: Lang, link: string): string {
  if (!link.startsWith("/") || link.startsWith("//")) return link
  const match = link.match(/^([^?#]*)([?#].*)?$/)
  const pathname = match?.[1] ?? link
  const suffix = match?.[2] ?? ""
  if (pathname.startsWith("/en-gb") || pathname.startsWith("/zh-hans")) return link
  return `${localePath(lang, pathname)}${suffix}`
}
