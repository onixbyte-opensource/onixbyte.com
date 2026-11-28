#!/usr/bin/env node
/**
 * Renders every route from the content snapshot into static HTML.
 *
 * React 19 hoists <title>, <meta> and <link> to the front of the server markup.
 * Those tags are split off and injected into the document head built by Vite.
 */

import { mkdirSync, readFileSync, writeFileSync } from "node:fs"
import { dirname, resolve } from "node:path"
import { pathToFileURL } from "node:url"

const MARKER = '<div id="app-root"'

export async function prerender(target) {
  const entryUrl = pathToFileURL(resolve(".ssr/entry-server.js")).href
  const entry = await import(`${entryUrl}?t=${Date.now()}`)
  const template = readFileSync(resolve("dist/index.html"), "utf8")
  const paths = entry.getPrerenderPaths(target)

  const writePage = (url, file, lang) => {
    const markup = entry.render(url)
    const index = markup.indexOf(MARKER)
    if (index < 0) {
      throw new Error(`Prerender marker not found while rendering ${url}`)
    }

    const head = markup.slice(0, index)
    const body = markup.slice(index)
    const html = template
      .replace('<html lang="en"', `<html lang="${lang}"`)
      .replace("</head>", `${head}</head>`)
      .replace('<div id="root"></div>', `<div id="root">${body}</div>`)

    mkdirSync(dirname(file), { recursive: true })
    writeFileSync(file, html, "utf8")
  }

  for (const path of paths) {
    const file = path === "/" ? resolve("dist/index.html") : resolve(`dist${path}/index.html`)
    writePage(path, file, entry.langForPath(target, path))
  }

  writePage("/__404__", resolve("dist/404.html"), entry.langForPath(target, "/__404__"))

  console.log(`Prerendered ${paths.length + 1} HTML pages for ${target}`)
}
