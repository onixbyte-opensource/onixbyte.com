# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
pnpm dev              # Vite dev server (SPA) with HMR
pnpm build            # .com build into dist/ (English unprefixed)
pnpm build:com        # explicit .com build
pnpm build:cn         # .cn build (Chinese unprefixed, ICP/MPS filings)
pnpm preview          # serve dist/
pnpm theme:build      # rebuild src/themes/generated from src/themes/onixbyte.ts
pnpm content:pull     # refresh src/content/snapshot.json from Directus
pnpm deploy:cn        # pull, build .cn and atomically publish to onixbyte.cn
pnpm directus:setup   # idempotent Directus schema + seed (needs admin credentials)
pnpm lint             # ESLint (flat config)
pnpm typecheck        # tsc -b
pnpm format           # Prettier
```

## Architecture

- **Plain Vite.** `src/main.tsx` hydrates the prerendered HTML in production
  and mounts a normal SPA in development. No React Router framework mode, no
  request-time server.
- **Static prerendering.** `scripts/build.mjs` runs the client build, an SSR
  build of `src/entry-server.tsx` into `.ssr/`, then `scripts/prerender.mjs`.
  That script uses `renderToStaticMarkup` + `createMemoryRouter`, splits React
  19's hoisted head tags, and writes one `index.html` per route plus `404.html`.
- **Routing** is React Router 7 in library mode: `src/router/routes.tsx` holds
  the route table, `src/router/index.tsx` creates the browser router. Every
  route is declared twice — unprefixed for the target's default language and
  under `/en-gb` or `/zh-hans` for the other. `useLang()` resolves the active
  language from the pathname.
- **Astryx** (`@astryxdesign/core`) provides the component primitives (Button,
  Card, Badge, Heading, Text), themed in `src/providers.tsx`. Tailwind still
  owns page layout and spacing. The Astryx "no <div>" guidance applies to new
  Astryx-first screens, not to this Tailwind layout: do not rewrite existing
  layout markup solely to satisfy it.
- **Astryx theme.** `src/themes/onixbyte.ts` extends the neutral theme with the
  brand teal accent. `pnpm theme:build` writes `src/themes/generated/`
  (CSS + built JS + declarations); commit those artifacts. `src/index.css`
  declares the cascade layer order above Tailwind, then imports Astryx reset,
  component CSS and the generated theme CSS.
- **LinkProvider adapter.** `src/components/app-link` receives Astryx's `href`
  and `to`, sends internal destinations through React Router, and leaves
  external/mailto/hash links as anchors.
- **Contact form**: `src/components/contact-form` posts JSON to
  `VITE_CONTACT_ENDPOINT`. `services/contact-notifier` (Go/Gin) validates the
  submission, stores it in the Directus `contact_requests` collection and
  forwards it to WeCom and/or Microsoft Teams. This Directus 12 instance rejects
  custom permission rules, so there is no public create endpoint; the service
  writes with server-side credentials. It cross-compiles with
  `CGO_ENABLED=0 GOOS=linux GOARCH=amd64`; its Dockerfile builds for Linux and
  its `compose.example.yml` joins the Directus Compose network.
- **Content is a build-time snapshot.** `scripts/pull-content.mjs` reads
  Directus (or `directus/seed.mjs` when offline / `CONTENT_SOURCE=seed`) and
  writes `src/content/snapshot.json`. Markdown is rendered to HTML during the
  pull. Pages import the snapshot synchronously; the browser never calls the CMS.
- **Directus model** is defined in `scripts/lib/schema.mjs`: language-neutral
  entities plus `<entity>_translations` siblings. `scripts/setup-directus.mjs`
  creates collections, fields, relations and public read permissions, then
  upserts `directus/seed.mjs`. Run it after schema changes.
- **Build targets**: `vite.config.ts` injects `import.meta.env.SITE_TARGET`
  (`com` | `cn`). Target-specific origins, filing numbers and social-link
  filtering live in `src/lib/site.ts`.
- **Prerender list**: `src/content/manifest.ts` derives it from the snapshot, so
  new slugs are picked up after `content:pull` without editing routes.

## Gotchas

- **Never edit `src/content/snapshot.json` by hand.** Change content in Directus
  (or `directus/seed.mjs`), then run `pnpm content:pull`.
- **Never edit `src/themes/generated/*` by hand.** Change
  `src/themes/onixbyte.ts`, then run `pnpm theme:build`.
- **The prerender split relies on `<div id="app-root">`.** `SiteLayout` and
  `ErrorPage` must keep that marker, and `index.html` must keep
  `data-astryx-theme="onixbyte"` so the theme's `@scope` CSS applies before
  hydration.
- **Astryx CSS must load after `@layer reset, theme, base, astryx-base,
astryx-theme, components, utilities;`.** The layer statement must stay above
  the Tailwind import in `src/index.css`.
- **`vite.config.ts` reads `process.env.SITE_TARGET`; app code reads
  `import.meta.env.SITE_TARGET`.** `scripts/build.mjs` sets the former and the
  Vite `define` supplies the latter to both client and SSR builds.
- **Do not add a public create permission for `contact_requests`.** This Directus
  instance rejects field allowlists and validation rules; a wildcard public
  write endpoint would be unsafe. The notifier service owns writes.
- **`VITE_CONTACT_ENDPOINT` is baked in at build time.** Set the public HTTPS
  endpoint for production; development falls back to
  `http://localhost:8787/api/contact`.
- **The notifier's rate limit is in-memory.** Deploy one instance behind a
  reverse proxy or Cloudflare and keep `x-forwarded-for` trustworthy.
- **Go deployment**: the Gin service builds with Go 1.27 (`go.mod`), uses
  `goproxy.cn` in its Dockerfile, and listens on 8787. Join it to the Directus
  Compose network and point `DIRECTUS_URL` at `http://directus:8055`.
- **Do not add a locale prefix manually.** Use `localePath()` / `localizedHref()`
  from `src/lib/site.ts`. CMS HTML is rewritten by `src/components/prose`.
- **Both builds write to `dist/`.** Run and deploy `.com` and `.cn` one at a
  time.
- **Content changes need a rebuild.** If the CMS moves, update `DIRECTUS_URL`;
  the URL is only used at build time.
- **Publishing the cn site** is `pnpm deploy:cn`. It forces a live pull, builds
  with `VITE_CONTACT_ENDPOINT`, uploads to `root@onixbyte.cn` and atomically
  swaps `/var/httpd/onixbyte`, keeping a timestamped backup. Required SSH key:
  `~/.ssh/id_ed25519`. There is no automatic Directus-to-deploy trigger yet.
- **Translation fallback is centralised** in `scripts/lib/content-model.mjs`
  (`completeTranslations`). Do not scatter fallbacks across pages.
- **Adding a collection field** touches four places: `scripts/lib/schema.mjs`,
  `scripts/setup-directus.mjs` (seed mapping), `scripts/lib/content-model.mjs`
  (raw → snapshot) and `src/content/types.ts`.
- Image fields are URL/path strings, not Directus file ids, so the seed works
  offline. Switching to Directus Files means changing the resolver in
  `scripts/lib/content-model.mjs` only.

## Conventions

- British English throughout — interface text, documentation, code comments and
  commit messages.

## Rules

- **Do not run `git push`** after committing unless the user explicitly asks for
  it. CI/CD pipelines are triggered on push, so the user will batch up work and
  push manually when everything is complete.

<!-- ASTRYX:START -->

Astryx v0.7.17 · 174 components
CLI: run every command as `pnpm exec astryx <cmd>` (shown below as `astryx ...`).

SETUP (once, in app entry e.g. main.tsx) — without these, components render unstyled:
import "@astryxdesign/core/reset.css";
import "@astryxdesign/core/astryx.css";

WORKFLOW — start every page from a template, never from scratch:

1. `astryx build "<idea>"` — names the template to scaffold from and the parts it lacks.
2. `astryx template <name> <path>` — scaffold it; keep its frame, gap and padding; replace the content.
3. `astryx component <Name>` to read props before using one; `astryx template <Block>` prints a block example to read for a part it lacks. Astryx names differ from other libraries: buttons, badges, tokens and tabs take their text in `label` (Text, Heading and Link take children), booleans start with `is` or `has` (`isOpen`, `isDisabled`), and every input takes `value` and `onChange`.
   Changing an existing page? Keep it: skip step 2 and add components inside its sections; read a block example when it helps.
   Before you deliver a build, run `astryx doctor --built <dir>`; don't deliver it if it fails.

RULES:

- No <div> — components handle all layout and spacing.
- Read `astryx docs layout` before changing a template's frame.
- Dense data = rows (Table, List/Item), not Card-wrapped lists. Badge = counts only.
- Style with component props first, then Tailwind utilities backed by tokens. No raw hex/px.
- THEMES: palettes and custom colors go through the theme, never :root overrides; so does a denser or roomier app (`editor set <name> spacing tight`), never gap and padding changes page by page. A change to one kind of part (the sidebar, its selected item, the gaps in a form) is a theme change too, not props on one page: `editor how "<ask>"` names the `set … --on <part>` line. No app yet: `astryx experimental theme preview app <dir>` makes a starter app that shows the theme. To make or change a theme (colors, fonts, corners, spacing, a look from a picture), prefer the experimental theme editor over hand-written theme files: `astryx experimental theme editor new <name> --like neutral`, then `editor set <name> <thing> <value>` or `editor how "<what you want>"`; wire it with `astryx theme add <name>`; after each change look at it with `astryx experimental theme editor show <name> --png` (takes pictures of real components) and open the PNGs it writes; a theme change is not done until you have looked at the pictures. In code, extend an imported theme to customize it; `theme eject <slug>` only forks source. See `astryx docs theme`.
- SELF-CHECK: re-read the file; replace any style={{…}}, raw <div>/<span>, imported .css/@apply, or hardcoded/arbitrary value (bg-[#fff], p-[13px]) with the component or a token-backed utility.

`astryx help` lists every command. Key ones beyond the workflow:
search "<query>" find any component / hook / doc / template
discover <words> integrations you could add
docs <topic> getting-started, principles, tokens, theme … (`astryx docs` lists all)
docs cli commands and API reference
docs authoring build an integration package, and every field it holds
upgrade --from <old version> --apply run after a dependency bump
To remove this block, run `astryx init --remove-agents`, which removes it from the agent files at the project root and in the folder you run it in; from any other file it leaves, delete everything from ASTRYX:START to ASTRYX:END.

<!-- ASTRYX:END -->
