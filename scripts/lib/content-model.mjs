/**
 * Normalises content from Directus (snake_case rows) or from the repository
 * seed (camelCase objects) into the single snapshot shape the front end reads.
 *
 * Markdown bodies are rendered to HTML here, at snapshot time, so the browser
 * never ships a Markdown parser. Content is first-party and treated as trusted.
 */

import { marked } from "marked"

marked.setOptions({ gfm: true, breaks: false })

const DEFAULT_LANGUAGES = [
  { code: "en-gb", name: "English (Great Britain)", direction: "ltr", default: true },
  { code: "zh-hans", name: "简体中文", direction: "ltr", default: false },
]

function md(value) {
  if (!value) return ""
  return marked.parse(value)
}

function asArray(value) {
  if (Array.isArray(value)) return value
  if (typeof value === "string" && value.trim()) {
    try {
      const parsed = JSON.parse(value)
      return Array.isArray(parsed) ? parsed : []
    } catch {
      return []
    }
  }
  return []
}

function str(value) {
  return typeof value === "string" && value.trim() ? value : null
}

/** Sorts by `order`; items without one keep their incoming position. */
function byOrder(items) {
  return [...items].sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
}

/** Fills missing languages with the default language translation. */
function completeTranslations(map, defaultLang) {
  const fallback = map[defaultLang] ?? Object.values(map)[0]
  const result = {}
  for (const lang of DEFAULT_LANGUAGES.map((l) => l.code)) {
    result[lang] = map[lang] ?? fallback
  }
  return result
}

export function languagesFromSeed(seed) {
  return seed.languages ?? DEFAULT_LANGUAGES
}

export function languagesFromRows(rows) {
  if (!rows?.length) return DEFAULT_LANGUAGES
  return rows.map((row) => ({
    code: row.code,
    name: row.name,
    direction: row.direction ?? "ltr",
    default: Boolean(row.default),
  }))
}

/* -------------------------------------------------------------------------- */
/* Seed → snapshot                                                            */
/* -------------------------------------------------------------------------- */

export function snapshotFromSeed(seed) {
  const defaultLang = (seed.languages ?? DEFAULT_LANGUAGES).find((l) => l.default)?.code ?? "en-gb"

  const siteTranslations = {}
  for (const [lang, t] of Object.entries(seed.site.translations)) {
    siteTranslations[lang] = {
      tagline: t.tagline,
      description: t.description,
      copyright: t.copyright,
      address: t.address,
      seoTitle: t.seoTitle,
      seoDescription: t.seoDescription,
    }
  }

  const homeTranslations = {}
  for (const [lang, t] of Object.entries(seed.home.translations)) {
    homeTranslations[lang] = {
      heroName: t.heroName,
      heroTagline: t.heroTagline,
      heroActions: t.heroActions ?? [],
      capabilitiesTitle: t.capabilitiesTitle,
      capabilitiesSubtitle: t.capabilitiesSubtitle,
      advantagesTitle: t.advantagesTitle,
      advantagesSubtitle: t.advantagesSubtitle,
      casesTitle: t.casesTitle,
      casesSubtitle: t.casesSubtitle,
      postsTitle: t.postsTitle,
      postsSubtitle: t.postsSubtitle,
      seoTitle: t.seoTitle,
      seoDescription: t.seoDescription,
    }
  }

  return {
    generatedAt: new Date().toISOString(),
    source: "seed",
    languages: languagesFromSeed(seed),
    site: {
      brandName: seed.site.brandName,
      contactEmail: seed.site.contactEmail,
      contactPhone: seed.site.contactPhone ?? null,
      wechatQr: seed.site.wechatQr ?? null,
      socials: seed.site.socials ?? [],
      translations: completeTranslations(siteTranslations, defaultLang),
    },
    home: { translations: completeTranslations(homeTranslations, defaultLang) },
    capabilities: byOrder(
      seed.capabilities.map((item) => ({
        icon: item.icon ?? null,
        order: item.order ?? 0,
        translations: completeTranslations(
          Object.fromEntries(
            Object.entries(item.translations).map(([lang, t]) => [
              lang,
              { title: t.title, description: t.description ?? null, bullets: t.bullets ?? [] },
            ])
          ),
          defaultLang
        ),
      }))
    ),
    advantages: byOrder(
      seed.advantages.map((item) => ({
        icon: item.icon ?? null,
        span: item.span ?? 6,
        order: item.order ?? 0,
        translations: completeTranslations(
          Object.fromEntries(
            Object.entries(item.translations).map(([lang, t]) => [
              lang,
              { title: t.title, description: t.description ?? null },
            ])
          ),
          defaultLang
        ),
      }))
    ),
    services: byOrder(
      seed.services.map((item) => ({
        slug: item.slug,
        icon: item.icon ?? null,
        coverImage: item.coverImage ?? null,
        featured: Boolean(item.featured),
        order: item.order ?? 0,
        translations: completeTranslations(
          Object.fromEntries(
            Object.entries(item.translations).map(([lang, t]) => [
              lang,
              {
                name: t.name,
                tagline: t.tagline ?? null,
                summary: t.summary ?? null,
                bodyHtml: md(t.body),
                deliverables: t.deliverables ?? [],
                highlights: t.highlights ?? [],
                seoTitle: t.seoTitle ?? null,
                seoDescription: t.seoDescription ?? null,
              },
            ])
          ),
          defaultLang
        ),
      }))
    ),
    products: byOrder(
      seed.products.map((item) => ({
        slug: item.slug,
        icon: item.icon ?? null,
        url: item.url ?? null,
        logoImage: item.logoImage ?? null,
        coverImage: item.coverImage ?? null,
        featured: Boolean(item.featured),
        order: item.order ?? 0,
        translations: completeTranslations(
          Object.fromEntries(
            Object.entries(item.translations).map(([lang, t]) => [
              lang,
              {
                name: t.name,
                tagline: t.tagline ?? null,
                summary: t.summary ?? null,
                bodyHtml: md(t.body),
                highlights: t.highlights ?? [],
                badge: t.badge ?? null,
                seoTitle: t.seoTitle ?? null,
                seoDescription: t.seoDescription ?? null,
              },
            ])
          ),
          defaultLang
        ),
      }))
    ),
    cases: byOrder(
      seed.caseStudies.map((item) => ({
        slug: item.slug,
        year: item.year ?? null,
        coverImage: item.coverImage ?? null,
        logoImage: item.logoImage ?? null,
        link: item.link ?? null,
        featured: Boolean(item.featured),
        order: item.order ?? 0,
        translations: completeTranslations(
          Object.fromEntries(
            Object.entries(item.translations).map(([lang, t]) => [
              lang,
              {
                client: t.client,
                industry: t.industry ?? null,
                title: t.title,
                summary: t.summary ?? null,
                challengeHtml: md(t.challenge),
                approachHtml: md(t.approach),
                outcomeHtml: md(t.outcome),
                testimonial: t.testimonialQuote
                  ? {
                      quote: t.testimonialQuote,
                      author: t.testimonialAuthor ?? null,
                      role: t.testimonialRole ?? null,
                    }
                  : null,
                tags: t.tags ?? [],
                seoTitle: t.seoTitle ?? null,
                seoDescription: t.seoDescription ?? null,
              },
            ])
          ),
          defaultLang
        ),
      }))
    ),
    posts: [...seed.posts]
      .sort((a, b) => String(b.publishedAt).localeCompare(String(a.publishedAt)))
      .map((item) => ({
        slug: item.slug,
        category: item.category ?? "engineering",
        publishedAt: item.publishedAt,
        featured: Boolean(item.featured),
        tags: item.tags ?? [],
        coverImage: item.coverImage ?? null,
        authorName: item.authorName ?? null,
        authorAvatar: item.authorAvatar ?? null,
        translations: completeTranslations(
          Object.fromEntries(
            Object.entries(item.translations).map(([lang, t]) => [
              lang,
              {
                title: t.title,
                excerpt: t.excerpt ?? null,
                bodyHtml: md(t.body),
                seoTitle: t.seoTitle ?? null,
                seoDescription: t.seoDescription ?? null,
              },
            ])
          ),
          defaultLang
        ),
      })),
    pages: seed.pages.map((item) => ({
      slug: item.slug,
      translations: completeTranslations(
        Object.fromEntries(
          Object.entries(item.translations).map(([lang, t]) => [
            lang,
            {
              title: t.title,
              description: t.description ?? null,
              bodyHtml: md(t.body),
              seoTitle: t.seoTitle ?? null,
              seoDescription: t.seoDescription ?? null,
            },
          ])
        ),
        defaultLang
      ),
    })),
    ctas: seed.ctas.map((item) => ({
      key: item.key,
      qrImage: item.qrImage ?? null,
      translations: completeTranslations(
        Object.fromEntries(
          Object.entries(item.translations).map(([lang, t]) => [
            lang,
            {
              title: t.title,
              subtitle: t.subtitle ?? null,
              actions: t.actions ?? [],
              caption: t.caption ?? null,
            },
          ])
        ),
        defaultLang
      ),
    })),
  }
}

/* -------------------------------------------------------------------------- */
/* Directus rows → snapshot                                                   */
/* -------------------------------------------------------------------------- */

function localizeRows(rows, defaultLang, mapFn) {
  const byLang = {}
  for (const row of rows ?? []) {
    byLang[row.languages_code] = mapFn(row)
  }
  return completeTranslations(byLang, defaultLang)
}

export function snapshotFromLive(raw, languages) {
  const langs = languages?.length ? languages : DEFAULT_LANGUAGES
  const defaultLang = langs.find((l) => l.default)?.code ?? langs[0]?.code ?? "en-gb"

  const siteRaw = Array.isArray(raw.site) ? raw.site[0] : raw.site

  return {
    generatedAt: new Date().toISOString(),
    source: "live",
    languages: langs,
    site: {
      brandName: siteRaw?.brand_name ?? "OnixByte",
      contactEmail: siteRaw?.contact_email ?? null,
      contactPhone: siteRaw?.contact_phone ?? null,
      wechatQr: siteRaw?.wechat_qr ?? null,
      socials: asArray(siteRaw?.socials),
      translations: localizeRows(siteRaw?.translations, defaultLang, (t) => ({
        tagline: t.tagline ?? null,
        description: t.description ?? null,
        copyright: t.copyright ?? null,
        address: t.address ?? null,
        seoTitle: t.seo_title ?? null,
        seoDescription: t.seo_description ?? null,
      })),
    },
    home: {
      translations: localizeRows(raw.home?.translations, defaultLang, (t) => ({
        heroName: t.hero_name ?? "OnixByte",
        heroTagline: t.hero_tagline ?? null,
        heroActions: asArray(t.hero_actions),
        capabilitiesTitle: t.capabilities_title ?? null,
        capabilitiesSubtitle: t.capabilities_subtitle ?? null,
        advantagesTitle: t.advantages_title ?? null,
        advantagesSubtitle: t.advantages_subtitle ?? null,
        casesTitle: t.cases_title ?? null,
        casesSubtitle: t.cases_subtitle ?? null,
        postsTitle: t.posts_title ?? null,
        postsSubtitle: t.posts_subtitle ?? null,
        seoTitle: t.seo_title ?? null,
        seoDescription: t.seo_description ?? null,
      })),
    },
    capabilities: byOrder(
      (raw.capabilities ?? []).map((item) => ({
        icon: item.icon ?? null,
        order: item.sort ?? 0,
        translations: localizeRows(item.translations, defaultLang, (t) => ({
          title: t.title ?? null,
          description: t.description ?? null,
          bullets: asArray(t.bullets),
        })),
      }))
    ),
    advantages: byOrder(
      (raw.advantages ?? []).map((item) => ({
        icon: item.icon ?? null,
        span: item.span ?? 6,
        order: item.sort ?? 0,
        translations: localizeRows(item.translations, defaultLang, (t) => ({
          title: t.title ?? null,
          description: t.description ?? null,
        })),
      }))
    ),
    services: byOrder(
      (raw.services ?? []).map((item) => ({
        slug: item.slug,
        icon: item.icon ?? null,
        coverImage: item.cover_image ?? null,
        featured: Boolean(item.featured),
        order: item.sort ?? 0,
        translations: localizeRows(item.translations, defaultLang, (t) => ({
          name: t.name ?? null,
          tagline: t.tagline ?? null,
          summary: t.summary ?? null,
          bodyHtml: md(t.body),
          deliverables: asArray(t.deliverables),
          highlights: asArray(t.highlights),
          seoTitle: t.seo_title ?? null,
          seoDescription: t.seo_description ?? null,
        })),
      }))
    ),
    products: byOrder(
      (raw.products ?? []).map((item) => ({
        slug: item.slug,
        icon: item.icon ?? null,
        url: item.url ?? null,
        logoImage: item.logo_image ?? null,
        coverImage: item.cover_image ?? null,
        featured: Boolean(item.featured),
        order: item.sort ?? 0,
        translations: localizeRows(item.translations, defaultLang, (t) => ({
          name: t.name ?? null,
          tagline: t.tagline ?? null,
          summary: t.summary ?? null,
          bodyHtml: md(t.body),
          highlights: asArray(t.highlights),
          badge: t.badge ?? null,
          seoTitle: t.seo_title ?? null,
          seoDescription: t.seo_description ?? null,
        })),
      }))
    ),
    cases: byOrder(
      (raw.caseStudies ?? []).map((item) => ({
        slug: item.slug,
        year: item.year ?? null,
        coverImage: item.cover_image ?? null,
        logoImage: item.logo_image ?? null,
        link: item.link ?? null,
        featured: Boolean(item.featured),
        order: item.sort ?? 0,
        translations: localizeRows(item.translations, defaultLang, (t) => ({
          client: t.client ?? null,
          industry: t.industry ?? null,
          title: t.title ?? null,
          summary: t.summary ?? null,
          challengeHtml: md(t.challenge),
          approachHtml: md(t.approach),
          outcomeHtml: md(t.outcome),
          testimonial: t.testimonial_quote
            ? {
                quote: t.testimonial_quote,
                author: t.testimonial_author ?? null,
                role: t.testimonial_role ?? null,
              }
            : null,
          tags: asArray(t.tags),
          seoTitle: t.seo_title ?? null,
          seoDescription: t.seo_description ?? null,
        })),
      }))
    ),
    posts: [...(raw.posts ?? [])]
      .sort((a, b) => String(b.published_at ?? "").localeCompare(String(a.published_at ?? "")))
      .map((item) => ({
        slug: item.slug,
        category: item.category ?? "engineering",
        publishedAt: item.published_at,
        featured: Boolean(item.featured),
        tags: asArray(item.tags),
        coverImage: item.cover_image ?? null,
        authorName: item.author_name ?? null,
        authorAvatar: item.author_avatar ?? null,
        translations: localizeRows(item.translations, defaultLang, (t) => ({
          title: t.title ?? null,
          excerpt: t.excerpt ?? null,
          bodyHtml: md(t.body),
          seoTitle: t.seo_title ?? null,
          seoDescription: t.seo_description ?? null,
        })),
      })),
    pages: (raw.pages ?? []).map((item) => ({
      slug: item.slug,
      translations: localizeRows(item.translations, defaultLang, (t) => ({
        title: t.title ?? null,
        description: t.description ?? null,
        bodyHtml: md(t.body),
        seoTitle: t.seo_title ?? null,
        seoDescription: t.seo_description ?? null,
      })),
    })),
    ctas: (raw.ctas ?? []).map((item) => ({
      key: item.key,
      qrImage: item.qr_image ?? null,
      translations: localizeRows(item.translations, defaultLang, (t) => ({
        title: t.title ?? null,
        subtitle: t.subtitle ?? null,
        actions: asArray(t.actions),
        caption: t.caption ?? null,
      })),
    })),
  }
}

export { str }
