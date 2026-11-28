#!/usr/bin/env node
/**
 * Production build: client bundle → server bundle → prerender → SEO files.
 *
 * Vite is used through its JavaScript API so the target can be injected before
 * the config is loaded. Usage: `node scripts/build.mjs [com|cn]`.
 */

import { spawnSync } from "node:child_process"
import { resolve } from "node:path"

const target = process.argv[2] === "cn" ? "cn" : "com"
process.env.SITE_TARGET = target

const { build, loadEnv } = await import("vite")

const env = loadEnv("production", process.cwd(), "")
if (!(process.env.VITE_CONTACT_ENDPOINT ?? env.VITE_CONTACT_ENDPOINT)) {
  console.warn(
    "VITE_CONTACT_ENDPOINT is not set; the contact form will POST to /api/contact on the site origin."
  )
}

console.log(`Building ${target}…`)

await build({ mode: "production" })

await build({
  mode: "production",
  build: {
    ssr: resolve("src/entry-server.tsx"),
    outDir: ".ssr",
    emptyOutDir: true,
    copyPublicDir: false,
    rollupOptions: {
      output: { entryFileNames: "entry-server.js" },
    },
  },
})

const { prerender } = await import("./prerender.mjs")
await prerender(target)

const seo = spawnSync(process.execPath, ["scripts/generate-seo.mjs", target], {
  stdio: "inherit",
})

if (seo.status !== 0) process.exit(seo.status ?? 1)
