#!/usr/bin/env node
/**
 * Pulls published content from Directus and writes `app/content/snapshot.json`.
 *
 * The front end imports the snapshot at build time; no runtime API is needed.
 * When Directus is unreachable — or CONTENT_SOURCE=seed is set — the repository
 * seed in `directus/seed.mjs` is normalised instead, so builds never depend on
 * the CMS being up.
 *
 *   pnpm content:pull                 # live if reachable, seed otherwise
 *   CONTENT_SOURCE=seed pnpm content:pull
 *   DIRECTUS_TOKEN=... pnpm content:pull
 */

import { mkdir, writeFile } from "node:fs/promises"
import { dirname, resolve } from "node:path"
import { fileURLToPath } from "node:url"
import * as seed from "../directus/seed.mjs"
import {
  languagesFromRows,
  languagesFromSeed,
  snapshotFromLive,
  snapshotFromSeed,
} from "./lib/content-model.mjs"

const here = dirname(fileURLToPath(import.meta.url))
const output = resolve(here, "../src/content/snapshot.json")
const base = (process.env.DIRECTUS_URL ?? "http://192.168.0.12:8055").replace(/\/$/, "")
const token = process.env.DIRECTUS_TOKEN
const sourceMode = process.env.CONTENT_SOURCE ?? (process.argv.includes("--seed") ? "seed" : "auto")

async function api(path) {
  const response = await fetch(`${base}${path}`, {
    headers: token ? { Authorization: `Bearer ${token}` } : {},
    signal: AbortSignal.timeout(20_000),
  })
  if (!response.ok) {
    throw new Error(`${response.status} ${response.statusText} for ${path}`)
  }
  return response.json()
}

function itemPath(collection, params = {}) {
  const query = new URLSearchParams({ limit: "-1", fields: "*,translations.*", ...params })
  return `/items/${collection}?${query}`
}

async function pullLive() {
  const [
    languages,
    site,
    home,
    capabilities,
    advantages,
    services,
    products,
    caseStudies,
    posts,
    pages,
    ctas,
  ] = await Promise.all([
    api("/items/languages?limit=-1&fields=code,name,direction,default"),
    api("/items/site_settings?fields=*,translations.*"),
    api("/items/home_page?fields=*,translations.*"),
    api(itemPath("capabilities", { sort: "sort", "filter[status][_eq]": "published" })),
    api(itemPath("advantages", { sort: "sort", "filter[status][_eq]": "published" })),
    api(itemPath("services", { sort: "sort", "filter[status][_eq]": "published" })),
    api(itemPath("products", { sort: "sort", "filter[status][_eq]": "published" })),
    api(itemPath("case_studies", { sort: "sort", "filter[status][_eq]": "published" })),
    api(itemPath("posts", { sort: "-published_at", "filter[status][_eq]": "published" })),
    api(itemPath("pages", { "filter[status][_eq]": "published" })),
    api(itemPath("cta_blocks")),
  ])

  return snapshotFromLive(
    {
      site: site.data,
      home: home.data,
      capabilities: capabilities.data,
      advantages: advantages.data,
      services: services.data,
      products: products.data,
      caseStudies: caseStudies.data,
      posts: posts.data,
      pages: pages.data,
      ctas: ctas.data,
    },
    languagesFromRows(languages.data)
  )
}

async function main() {
  let snapshot

  if (sourceMode === "seed") {
    snapshot = snapshotFromSeed(seed)
    console.log("Content source: repository seed")
  } else {
    try {
      snapshot = await pullLive()
      console.log(`Content source: Directus at ${base}`)
    } catch (error) {
      if (sourceMode === "live") throw error
      console.warn(`Directus unavailable (${error.message}); falling back to the repository seed.`)
      snapshot = snapshotFromSeed(seed)
    }
  }

  snapshot.languages ??= languagesFromSeed(seed)
  snapshot.generatedAt = new Date().toISOString()

  await mkdir(dirname(output), { recursive: true })
  await writeFile(output, `${JSON.stringify(snapshot, null, 2)}\n`, "utf8")

  console.log(
    [
      `Wrote ${output}`,
      `  services: ${snapshot.services.length}`,
      `  products: ${snapshot.products.length}`,
      `  case studies: ${snapshot.cases.length}`,
      `  posts: ${snapshot.posts.length}`,
      `  pages: ${snapshot.pages.length}`,
    ].join("\n")
  )
}

main().catch((error) => {
  console.error(error)
  process.exitCode = 1
})
