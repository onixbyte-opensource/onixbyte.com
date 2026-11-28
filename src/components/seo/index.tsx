import { HREFLANG, OG_LOCALE, otherLang, type Lang } from "@/lib/locales"
import { DEFAULT_LANG, ORIGIN, localePath } from "@/lib/site"

interface SeoProps {
  title: string
  description?: string | null
  /** Locale-relative path, e.g. `/services/custom-software`. */
  path: string
  lang: Lang
  type?: "website" | "article"
  noIndex?: boolean
}

/**
 * Injects title, description, canonical and hreflang tags. React 19 hoists the
 * <title>, <meta> and <link> elements into <head> during prerendering.
 */
export default function Seo({
  title,
  description,
  path,
  lang,
  type = "website",
  noIndex,
}: SeoProps) {
  const canonical = `${ORIGIN}${localePath(lang, path)}`
  const alternate = `${ORIGIN}${localePath(otherLang(lang), path)}`
  const xDefault = `${ORIGIN}${localePath(DEFAULT_LANG, path)}`

  return (
    <>
      <title>{title}</title>
      {description ? <meta name="description" content={description} /> : null}
      <link rel="canonical" href={canonical} />
      <link rel="alternate" hrefLang={HREFLANG[lang]} href={canonical} />
      <link rel="alternate" hrefLang={HREFLANG[otherLang(lang)]} href={alternate} />
      <link rel="alternate" hrefLang="x-default" href={xDefault} />
      <meta property="og:type" content={type} />
      <meta property="og:title" content={title} />
      {description ? <meta property="og:description" content={description} /> : null}
      <meta property="og:url" content={canonical} />
      <meta property="og:site_name" content="OnixByte" />
      <meta property="og:locale" content={OG_LOCALE[lang]} />
      <meta name="twitter:card" content="summary_large_image" />
      {noIndex ? <meta name="robots" content="noindex" /> : null}
    </>
  )
}
