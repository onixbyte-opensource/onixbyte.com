import type { Lang } from "@/lib/locales"
import snapshot from "./snapshot.json"
import type {
  CaseStudy,
  ContentPage,
  CtaBlock,
  Localized,
  Post,
  Product,
  Service,
  Snapshot,
} from "./types"

/**
 * Build-time content snapshot, refreshed with `pnpm content:pull`.
 *
 * The JSON import is bundled for both the prerender pass and the browser, so
 * client-side navigation needs no API request.
 */
export const content = snapshot as unknown as Snapshot

export const {
  site,
  home,
  capabilities,
  advantages,
  services,
  products,
  cases,
  posts,
  pages,
  ctas,
  languages,
} = content

/** Picks a translation, falling back to the default language. */
export function tr<T>(value: Localized<T>, lang: Lang): T {
  return value[lang] ?? value["en-gb"]
}

export function getPage(slug: string): ContentPage | undefined {
  return pages.find((page) => page.slug === slug)
}

export function getService(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug)
}

export function getProduct(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug)
}

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return cases.find((item) => item.slug === slug)
}

export function getPost(slug: string): Post | undefined {
  return posts.find((post) => post.slug === slug)
}

export function getCta(key = "default"): CtaBlock | undefined {
  return ctas.find((cta) => cta.key === key)
}

export const featuredCases = cases.filter((item) => item.featured)

export const latestPosts = posts.slice(0, 3)

/** Page copy with a sensible, non-crashing fallback when a page is missing. */
export function pageOrDefault(slug: string): ContentPage {
  return (
    getPage(slug) ?? {
      slug,
      translations: {
        "en-gb": {
          title: slug,
          description: null,
          bodyHtml: "",
          seoTitle: null,
          seoDescription: null,
        },
        "zh-hans": {
          title: slug,
          description: null,
          bodyHtml: "",
          seoTitle: null,
          seoDescription: null,
        },
      },
    }
  )
}
