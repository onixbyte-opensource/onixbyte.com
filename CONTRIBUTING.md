# Contributing to OnixByte Homepage

This repository holds the company website. It is published openly so that the
React and Directus set-up can be read and learned from, but it is **not open
for external contributions**.

## We do not accept pull requests

External pull requests are not accepted and will be closed without review.
This is not a comment on the work — it is that a company website is edited by
the people accountable for what it says, and merging outside changes would put
content on the site that nobody here has signed off.

## Issues are welcome

Please do open an issue if you spot:

- a broken or dead link
- something factually wrong, in either language
- a typo, or a place where the British English or Chinese wording is off
- an accessibility problem
- a build or runtime bug you can reproduce

Issues are read, and genuine problems are usually fixed. If a report turns into
a change, we will make that change ourselves.

## Licence

Nothing in this repository is licensed for reuse. See [LICENCE](./LICENCE) —
copyright is retained and no permission is granted to copy, modify or
distribute any part of it. Reading it and linking to it are fine.

Third-party software this project depends on keeps its own licence; see
[THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md).

---

The rest of this document is for people working on the site internally.

## Development setup

This project is a statically prerendered React application (React Router 7 on
Vite) whose content is pulled from Directus at build time. pnpm is the package
manager.

```bash
pnpm install
cp .env.example .env      # set DIRECTUS_URL
pnpm content:pull         # refresh content, or fall back to the repository seed
pnpm dev
```

`src/content/snapshot.json` is committed, so the site builds without Directus.
Run `pnpm content:pull` after content changes.

## Project structure

```
src/
  main.tsx            Client entry; hydrates the prerendered HTML
  entry-server.tsx    Server entry used only by the prerender build
  providers.tsx       Astryx Theme + LinkProvider
  index.css           Tailwind, Astryx CSS and brand token bridge
  router/             Route table and browser router
  layout/             Site layout (header, footer, scroll handling)
  page/               One folder per page
  components/         Astryx-based shared UI and marketing sections
  content/            Snapshot, types and the prerender manifest
  lib/                Locale, build target, i18n and formatting helpers
  themes/             Astryx theme source and generated artifacts
directus/
  seed.mjs            Canonical bilingual seed content
scripts/
  lib/schema.mjs      Directus collection and relation definitions
  lib/content-model.mjs  Directus/seed → snapshot normalisation
  setup-directus.mjs  Idempotent Directus bootstrap
  pull-content.mjs    Snapshot generator
  build.mjs           Vite client + SSR build, prerender, SEO
services/
  contact-notifier/ Go/Gin contact API: Directus storage + WeCom/Teams delivery
public/               Logos, WeChat QR and the Public Security emblem
```

## Content guidelines

- Content lives in Directus, not in the React components. The repository seed
  (`directus/seed.mjs`) is the offline fallback and the bootstrap payload.
- Every reader-visible field has an English (British) and a Simplified Chinese
  translation. British spelling is required throughout — interface text,
  documentation, code comments and commit messages (`customised`, `centre`,
  `colour`, and so on).
- Address the reader as 您. This site speaks to buyers and decision-makers, not
  to engineers.
- Slugs are language-neutral. Only the translation rows differ per language.
- Image fields accept a URL or a site-relative path, not a Directus file id.
- Do not edit `src/content/snapshot.json` by hand. Edit the CMS or the seed,
  then run `pnpm content:pull`. The snapshot is generated and prettier-ignored.
- UI primitives come from Astryx (`Button`, `Card`, `Badge`, `Heading`, `Text`).
  Tailwind owns page layout; keep the Astryx cascade-layer order in
  `src/index.css`. Do not edit `src/themes/generated/` — change
  `src/themes/onixbyte.ts` and run `pnpm theme:build`.

## Locales and build targets

Routes are generated twice: unprefixed for the target's default language and
under `/en-gb` or `/zh-hans` for the other. `.com` leads with English; `.cn`
leads with Chinese and carries the ICP and Public Security filing numbers.

Never hardcode a locale prefix. Use `localePath()` or `localizedHref()` from
`src/lib/site.ts`; CMS HTML is rewritten in `src/components/prose`.

## Checks before committing

```bash
pnpm format
pnpm lint
pnpm typecheck
pnpm build:com   # and pnpm build:cn when touching target-specific code
```
