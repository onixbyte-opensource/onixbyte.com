#!/usr/bin/env node
/**
 * Idempotent Directus bootstrap for the OnixByte site.
 *
 * Creates the collections, fields, relations and public read permissions
 * declared in `scripts/lib/schema.mjs`, then upserts the seed content from
 * `directus/seed.mjs`. Safe to re-run: existing collections, fields, relations,
 * permissions and items are updated instead of duplicated.
 *
 * Authentication, in order of preference:
 *
 *   DIRECTUS_TOKEN=...                       # static token
 *   DIRECTUS_EMAIL=... DIRECTUS_PASSWORD=... # temporary admin login
 *
 * The URL defaults to http://192.168.0.12:8055 and can be overridden with
 * DIRECTUS_URL.
 */

import * as seed from "../directus/seed.mjs"
import {
  collections as collectionDefinitions,
  publicReadCollections,
  relationDefinitions,
} from "./lib/schema.mjs"

const base = (process.env.DIRECTUS_URL ?? "http://192.168.0.12:8055").replace(/\/$/, "")
let token = process.env.DIRECTUS_TOKEN

class ApiError extends Error {
  constructor(status, method, path, data) {
    const detail = typeof data === "object" ? JSON.stringify(data) : String(data ?? "")
    super(`${method} ${path} failed with ${status}: ${detail}`)
    this.status = status
    this.data = data
  }
}

async function api(path, { method = "GET", body } = {}) {
  const response = await fetch(`${base}${path}`, {
    method,
    headers: {
      ...(body === undefined ? {} : { "Content-Type": "application/json" }),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body === undefined ? undefined : JSON.stringify(body),
    signal: AbortSignal.timeout(30_000),
  })

  const text = await response.text()
  let data = null
  if (text) {
    try {
      data = JSON.parse(text)
    } catch {
      data = text
    }
  }

  if (!response.ok) throw new ApiError(response.status, method, path, data)
  return data
}

async function authenticate() {
  if (token) {
    console.log("Using DIRECTUS_TOKEN")
    return
  }

  const email = process.env.DIRECTUS_EMAIL
  const password = process.env.DIRECTUS_PASSWORD
  if (!email || !password) {
    throw new Error("Set DIRECTUS_TOKEN, or DIRECTUS_EMAIL and DIRECTUS_PASSWORD.")
  }

  const login = await api("/auth/login", { method: "POST", body: { email, password } })
  token = login.data.access_token
  console.log(`Signed in as ${email}`)
}

async function ensureCollections() {
  const existing = await api("/collections?limit=-1&fields=collection")
  const existingNames = new Set((existing.data ?? []).map((row) => row.collection))

  for (const definition of collectionDefinitions) {
    const scalarFields = definition.fields.filter((field) => field.type !== "alias")
    const aliasFields = definition.fields.filter((field) => field.type === "alias")

    if (!existingNames.has(definition.collection)) {
      await api("/collections", {
        method: "POST",
        body: {
          collection: definition.collection,
          meta: definition.meta ?? {},
          schema: {},
          fields: scalarFields,
        },
      })
      console.log(`Created collection ${definition.collection}`)
    } else {
      const current = await api(`/fields/${definition.collection}`)
      const present = new Set((current.data ?? []).map((field) => field.field))
      for (const field of scalarFields) {
        if (present.has(field.field)) continue
        await api(`/fields/${definition.collection}`, { method: "POST", body: field })
        present.add(field.field)
        console.log(`  added field ${definition.collection}.${field.field}`)
      }
    }

    const current = await api(`/fields/${definition.collection}`)
    const present = new Set((current.data ?? []).map((field) => field.field))
    for (const field of aliasFields) {
      if (present.has(field.field)) continue
      const payload = { field: field.field, type: field.type, meta: field.meta }
      await api(`/fields/${definition.collection}`, { method: "POST", body: payload })
      present.add(field.field)
      console.log(`  added alias ${definition.collection}.${field.field}`)
    }
  }
}

async function ensureRelations() {
  const existing = await api("/relations?limit=-1&fields=collection,field")
  const present = new Set((existing.data ?? []).map((row) => `${row.collection}.${row.field}`))

  for (const relation of relationDefinitions) {
    const key = `${relation.collection}.${relation.field}`
    if (present.has(key)) continue
    try {
      await api("/relations", { method: "POST", body: relation })
      console.log(`Linked ${key} → ${relation.related_collection}`)
    } catch (error) {
      if (error instanceof ApiError && error.status >= 400 && error.status < 500) {
        console.warn(`  relation ${key} not created (${error.status}); continuing.`)
      } else {
        throw error
      }
    }
  }
}

async function ensurePublicRead() {
  // Directus 11 models anonymous access as the public policy. Older versions
  // (and some installations) expose it through the Public role instead.
  let policyId = null

  try {
    const policies = await api("/policies?limit=-1&fields=id,name")
    const publicPolicy = (policies.data ?? []).find(
      (policy) => policy.name === "$t:public_label" || /public/i.test(policy.name)
    )
    policyId = publicPolicy?.id ?? null
  } catch (error) {
    if (!(error instanceof ApiError)) throw error
  }

  let publicRoleId = null
  if (!policyId) {
    const roles = await api("/roles?limit=-1&fields=id,name")
    const publicRole =
      (roles.data ?? []).find((role) => role.name === "Public") ??
      (roles.data ?? []).find((role) => /public/i.test(role.name))
    publicRoleId = publicRole?.id ?? null

    if (publicRoleId) {
      try {
        const role = await api(`/roles/${publicRoleId}?fields=id,policies.policy.id`)
        policyId = role.data?.policies?.[0]?.policy?.id ?? null
      } catch {
        // Directus versions without policies fall through to role permissions.
      }
    }
  }

  if (!policyId && !publicRoleId) {
    console.warn("Public policy not found; skipping public permissions.")
    return
  }

  const permissions = await api("/permissions?limit=-1&fields=id,collection,action,policy")
  const present = new Set(
    (permissions.data ?? []).map((row) => `${row.collection}:${row.action}:${row.policy}`)
  )
  const owner = policyId ?? publicRoleId

  for (const collection of publicReadCollections) {
    if (present.has(`${collection}:read:${owner}`)) continue

    const body = {
      collection,
      action: "read",
      permissions: {},
      validation: {},
      fields: ["*"],
      ...(policyId ? { policy: policyId } : { role: publicRoleId }),
    }
    await api("/permissions", { method: "POST", body })
    present.add(`${collection}:read:${owner}`)
    console.log(`Granted public read on ${collection}`)
  }
}

/* -------------------------------------------------------------------------- */
/* Content upserts                                                            */
/* -------------------------------------------------------------------------- */

function queryString(params) {
  const query = new URLSearchParams()
  for (const [key, value] of Object.entries(params)) {
    query.set(key, String(value))
  }
  return query.toString()
}

async function findItem(collection, filters, selectFields = "id") {
  const query = { limit: 1, fields: selectFields }
  for (const [field, value] of Object.entries(filters)) {
    query[`filter[${field}][_eq]`] = value
  }
  const response = await api(`/items/${collection}?${queryString(query)}`)
  return response.data?.[0] ?? null
}

async function upsertItem(collection, filters, payload, { key = "id", selectFields = "id" } = {}) {
  const existing = await findItem(collection, filters, selectFields)
  if (existing) {
    const idValue = existing[selectFields] ?? existing[key]
    await api(`/items/${collection}/${encodeURIComponent(String(idValue))}`, {
      method: "PATCH",
      body: payload,
    })
    return idValue
  }
  const created = await api(`/items/${collection}`, { method: "POST", body: payload })
  return created.data[key]
}

async function upsertTranslation(collection, parentField, parentId, lang, payload) {
  const existing = await findItem(collection, {
    [parentField]: parentId,
    languages_code: lang,
  })
  const body = { [parentField]: parentId, languages_code: lang, ...payload }
  if (existing) {
    await api(`/items/${collection}/${existing.id}`, { method: "PATCH", body })
  } else {
    await api(`/items/${collection}`, { method: "POST", body })
  }
}

async function seedTranslations(collection, parentField, parentId, translations, mapFn) {
  for (const [lang, translation] of Object.entries(translations)) {
    await upsertTranslation(collection, parentField, parentId, lang, mapFn(translation))
  }
}

async function ensureSingleton(collection) {
  const response = await api(`/items/${collection}?fields=id`)
  const data = Array.isArray(response.data) ? response.data[0] : response.data
  if (data?.id) return data.id
  // Singleton collections expose PATCH (not POST) for their single row.
  const created = await api(`/items/${collection}`, { method: "PATCH", body: {} })
  return created.data.id
}

async function seedLanguages() {
  for (const language of seed.languages) {
    await upsertItem(
      "languages",
      { code: language.code },
      {
        code: language.code,
        name: language.name,
        direction: language.direction,
        default: language.default,
      },
      { key: "code", selectFields: "code" }
    )
  }
}

async function seedSite() {
  const id = await ensureSingleton("site_settings")
  await api("/items/site_settings", {
    method: "PATCH",
    body: {
      brand_name: seed.site.brandName,
      contact_email: seed.site.contactEmail,
      contact_phone: seed.site.contactPhone ?? null,
      wechat_qr: seed.site.wechatQr ?? null,
      socials: seed.site.socials ?? [],
    },
  })
  await seedTranslations(
    "site_settings_translations",
    "site_settings_id",
    id,
    seed.site.translations,
    (t) => ({
      tagline: t.tagline,
      description: t.description,
      copyright: t.copyright,
      address: t.address,
      seo_title: t.seoTitle ?? null,
      seo_description: t.seoDescription ?? null,
    })
  )
  return id
}

async function seedHome() {
  const id = await ensureSingleton("home_page")
  await seedTranslations(
    "home_page_translations",
    "home_page_id",
    id,
    seed.home.translations,
    (t) => ({
      hero_name: t.heroName,
      hero_tagline: t.heroTagline,
      hero_actions: t.heroActions ?? [],
      capabilities_title: t.capabilitiesTitle ?? null,
      capabilities_subtitle: t.capabilitiesSubtitle ?? null,
      advantages_title: t.advantagesTitle ?? null,
      advantages_subtitle: t.advantagesSubtitle ?? null,
      cases_title: t.casesTitle ?? null,
      cases_subtitle: t.casesSubtitle ?? null,
      posts_title: t.postsTitle ?? null,
      posts_subtitle: t.postsSubtitle ?? null,
      seo_title: t.seoTitle ?? null,
      seo_description: t.seoDescription ?? null,
    })
  )
  return id
}

async function seedCapabilities() {
  for (const item of seed.capabilities) {
    const id = await upsertItem(
      "capabilities",
      { sort: item.order },
      { status: "published", sort: item.order, icon: item.icon ?? null }
    )
    await seedTranslations(
      "capabilities_translations",
      "capabilities_id",
      id,
      item.translations,
      (t) => ({
        title: t.title,
        description: t.description ?? null,
        bullets: t.bullets ?? [],
      })
    )
  }
}

async function seedAdvantages() {
  for (const item of seed.advantages) {
    const id = await upsertItem(
      "advantages",
      { sort: item.order },
      { status: "published", sort: item.order, icon: item.icon ?? null, span: item.span ?? 6 }
    )
    await seedTranslations(
      "advantages_translations",
      "advantages_id",
      id,
      item.translations,
      (t) => ({ title: t.title, description: t.description ?? null })
    )
  }
}

async function seedServices() {
  for (const item of seed.services) {
    const id = await upsertItem(
      "services",
      { slug: item.slug },
      {
        status: "published",
        slug: item.slug,
        icon: item.icon ?? null,
        cover_image: item.coverImage ?? null,
        featured: Boolean(item.featured),
        sort: item.order,
      }
    )
    await seedTranslations("services_translations", "services_id", id, item.translations, (t) => ({
      name: t.name,
      tagline: t.tagline ?? null,
      summary: t.summary ?? null,
      body: t.body ?? null,
      deliverables: t.deliverables ?? [],
      highlights: t.highlights ?? [],
      seo_title: t.seoTitle ?? null,
      seo_description: t.seoDescription ?? null,
    }))
  }
}

async function seedProducts() {
  for (const item of seed.products) {
    const id = await upsertItem(
      "products",
      { slug: item.slug },
      {
        status: "published",
        slug: item.slug,
        icon: item.icon ?? null,
        url: item.url ?? null,
        logo_image: item.logoImage ?? null,
        cover_image: item.coverImage ?? null,
        featured: Boolean(item.featured),
        sort: item.order,
      }
    )
    await seedTranslations("products_translations", "products_id", id, item.translations, (t) => ({
      name: t.name,
      tagline: t.tagline ?? null,
      summary: t.summary ?? null,
      body: t.body ?? null,
      highlights: t.highlights ?? [],
      badge: t.badge ?? null,
      seo_title: t.seoTitle ?? null,
      seo_description: t.seoDescription ?? null,
    }))
  }
}

async function seedCaseStudies() {
  for (const item of seed.caseStudies) {
    const id = await upsertItem(
      "case_studies",
      { slug: item.slug },
      {
        status: "published",
        slug: item.slug,
        year: item.year ?? null,
        cover_image: item.coverImage ?? null,
        logo_image: item.logoImage ?? null,
        link: item.link ?? null,
        featured: Boolean(item.featured),
        sort: item.order,
      }
    )
    await seedTranslations(
      "case_studies_translations",
      "case_studies_id",
      id,
      item.translations,
      (t) => ({
        client: t.client,
        industry: t.industry ?? null,
        title: t.title,
        summary: t.summary ?? null,
        challenge: t.challenge ?? null,
        approach: t.approach ?? null,
        outcome: t.outcome ?? null,
        testimonial_quote: t.testimonialQuote ?? null,
        testimonial_author: t.testimonialAuthor ?? null,
        testimonial_role: t.testimonialRole ?? null,
        tags: t.tags ?? [],
        seo_title: t.seoTitle ?? null,
        seo_description: t.seoDescription ?? null,
      })
    )
  }
}

async function seedPosts() {
  for (const item of seed.posts) {
    const id = await upsertItem(
      "posts",
      { slug: item.slug },
      {
        status: "published",
        slug: item.slug,
        category: item.category ?? "engineering",
        published_at: item.publishedAt,
        tags: item.tags ?? [],
        cover_image: item.coverImage ?? null,
        author_name: item.authorName ?? null,
        author_avatar: item.authorAvatar ?? null,
        featured: Boolean(item.featured),
      }
    )
    await seedTranslations("posts_translations", "posts_id", id, item.translations, (t) => ({
      title: t.title,
      excerpt: t.excerpt ?? null,
      body: t.body ?? null,
      seo_title: t.seoTitle ?? null,
      seo_description: t.seoDescription ?? null,
    }))
  }
}

async function seedPages() {
  for (const item of seed.pages) {
    const id = await upsertItem(
      "pages",
      { slug: item.slug },
      { status: "published", slug: item.slug }
    )
    await seedTranslations("pages_translations", "pages_id", id, item.translations, (t) => ({
      title: t.title,
      description: t.description ?? null,
      body: t.body ?? null,
      seo_title: t.seoTitle ?? null,
      seo_description: t.seoDescription ?? null,
    }))
  }
}

async function seedCtas() {
  for (const item of seed.ctas) {
    const id = await upsertItem(
      "cta_blocks",
      { key: item.key },
      { key: item.key, qr_image: item.qrImage ?? null }
    )
    await seedTranslations(
      "cta_blocks_translations",
      "cta_blocks_id",
      id,
      item.translations,
      (t) => ({
        title: t.title,
        subtitle: t.subtitle ?? null,
        actions: t.actions ?? [],
        caption: t.caption ?? null,
      })
    )
  }
}

async function main() {
  await authenticate()

  console.log("\nCollections")
  await ensureCollections()

  console.log("\nRelations")
  await ensureRelations()

  console.log("\nPermissions")
  await ensurePublicRead()

  console.log("\nContent")
  await seedLanguages()
  await seedSite()
  await seedHome()
  await seedCapabilities()
  await seedAdvantages()
  await seedServices()
  await seedProducts()
  await seedCaseStudies()
  await seedPosts()
  await seedPages()
  await seedCtas()

  console.log(
    [
      "",
      "Directus is ready.",
      "Next steps:",
      "  1. Run `pnpm content:pull` to refresh app/content/snapshot.json from Directus.",
      "  2. Run `pnpm dev` or `pnpm build`.",
      "",
      "The site reads content at build time, so the browser never calls Directus.",
      "CORS is only needed if you later add runtime API calls.",
    ].join("\n")
  )
}

main().catch((error) => {
  console.error("\nSetup failed.")
  console.error(error instanceof ApiError ? error.message : error)
  process.exitCode = 1
})
