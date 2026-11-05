/**
 * Site-wide constants shared by theme components.
 *
 * Kept here rather than in `rspress.config.ts` so the client bundle can import
 * them without pulling in the Node-side config.
 */

/**
 * Which deployment a build targets.
 *
 * Declared here rather than in `rspress.config.ts` so the client bundle can
 * name the type without importing the Node-side config, even for a type.
 */
export type SiteTarget = "com" | "cn"

/**
 * The target of the running build.
 *
 * Injected through Rsbuild's `source.define` in `createConfig`. Anything other
 * than `"cn"` — an unset variable included — is treated as `.com`, which is
 * what `pnpm dev` builds.
 */
export const SITE_TARGET: SiteTarget = process.env.ONIXBYTE_TARGET === "cn" ? "cn" : "com"

/**
 * Mainland China ICP filing number, as issued.
 *
 * Only the `.cn` build shows it: filing applies to the domain hosted in the
 * mainland, and the `.com` site is not filed under this number.
 */
export const ICP_NUMBER = "湘ICP备2026042635号-1"

/** Ministry of Industry and Information Technology filing portal. */
export const MIIT_URL = "https://beian.miit.gov.cn/"

/** Public Security filing number, as issued. Shown on the `.cn` build only. */
export const MPS_NUMBER = "苏公网安备32011502014354号"

/** Public Security filing lookup for this number. */
export const MPS_URL = "https://beian.mps.gov.cn/#/query/webSearch?code=32011502014354"

/** Public Security emblem, supplied by the filing authority. */
export const MPS_BADGE_SRC = "/mps-badge.png"

/** Locale-relative paths. Prefix with the active language before use. */
export const PRIVACY_PATH = "/legal/privacy"
export const TERMS_PATH = "/legal/terms"
