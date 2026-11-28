import { useLang } from "@/lib/use-lang"
import { localizedHref } from "@/lib/site"

/**
 * Rewrites root-relative links in CMS HTML to the active locale, so a
 * `/legal/privacy` link in a Chinese page stays in Chinese.
 */
function localizeLinks(html: string, lang: "en-gb" | "zh-hans"): string {
  return html.replace(/href="(\/[^"]*)"/g, (_match, href: string) => {
    if (href.startsWith("//")) return `href="${href}"`
    if (href.startsWith("/en-gb") || href.startsWith("/zh-hans")) return `href="${href}"`
    return `href="${localizedHref(lang, href)}"`
  })
}

export default function Prose({ html, className }: { html: string; className?: string }) {
  const lang = useLang()
  if (!html) return null
  return (
    <div
      className={`prose${className ? ` ${className}` : ""}`}
      dangerouslySetInnerHTML={{ __html: localizeLinks(html, lang) }}
    />
  )
}
