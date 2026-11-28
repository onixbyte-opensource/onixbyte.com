# OnixByte Homepage

The official OnixByte site — the company front door. It is a statically
prerendered React application whose content is authored in Directus at build
time, published in British English and Simplified Chinese, and deployed to
`onixbyte.com` and `onixbyte.cn`.

## Tech stack

| Concern         | Choice                                                               |
| --------------- | -------------------------------------------------------------------- |
| UI              | React 19, TypeScript                                                 |
| Components      | Meta [Astryx](https://github.com/meta/astryx) (`@astryxdesign/core`) |
| Build / routing | Vite 7, React Router 7 in library (data router) mode                 |
| Styling         | Tailwind CSS v4, bridged to Astryx theme tokens                      |
| Content         | Directus 11, pulled into a build-time snapshot                       |
| Deployment      | Static files in `dist/`, served by Vercel                            |

There is no application runtime. `pnpm dev` runs a normal Vite SPA; production
builds render every route to HTML with `renderToStaticMarkup` and hydrate from
the same content snapshot. The browser never calls Directus.

## Astryx

The site uses Astryx primitives — `Button`, `Card`, `Badge`, `Heading`, `Text` —
inside a Tailwind-owned page layout. Astryx is wired in `src/providers.tsx`:

- `Theme` with a custom theme, `onixbyte`, extending `neutral` with the brand
  teal accent (`#0f766e` / `#2dd4bf`).
- `LinkProvider` with `src/components/app-link`, which routes internal links
  through React Router and leaves external links as anchors.
- `src/index.css` imports Astryx reset/component CSS and the generated theme CSS
  after declaring the cascade layer order above Tailwind.

The theme source is `src/themes/onixbyte.ts`. Its build artifacts live in
`src/themes/generated/` and are committed; rebuild them after changing the
theme or upgrading Astryx:

```bash
pnpm theme:build
```

Do not edit `src/themes/generated/*` by hand.

## URLs

| Domain                               | Recommended for              |
| ------------------------------------ | ---------------------------- |
| [onixbyte.cn](https://onixbyte.cn)   | Users in mainland China      |
| [onixbyte.com](https://onixbyte.com) | Users outside mainland China |

Traffic from mainland China is redirected from `.com` to `.cn` at the edge; see
`vercel.json`.

## Requirements

- Node.js 24.x (see `engines` in `package.json`)
- pnpm 12.x — pinned via `packageManager`
- Optional: network access to the Directus instance in `DIRECTUS_URL`

## Quick start

```bash
pnpm install
cp .env.example .env      # set DIRECTUS_URL; never commit .env
pnpm content:pull         # fresh content, or the repository seed if offline
pnpm dev
```

`src/content/snapshot.json` is committed, so the project builds without
Directus. Run `pnpm content:pull` whenever content changes in the CMS.

## Commands

```bash
pnpm dev              # Vite dev server with HMR
pnpm build            # .com build (English unprefixed) into dist/
pnpm build:com        # explicit .com build
pnpm build:cn         # .cn build (Chinese unprefixed, Chinese filings)
pnpm preview          # serve the last build from dist/
pnpm theme:build      # rebuild the Astryx theme CSS/JS
pnpm content:pull     # refresh the content snapshot from Directus
pnpm deploy:cn        # pull, build .cn, upload and atomically publish to onixbyte.cn
pnpm directus:setup   # create/update collections, relations, permissions and seed
pnpm lint             # ESLint
pnpm typecheck        # tsc -b
pnpm format           # Prettier
```

`pnpm build` runs `tsc -b`, the client Vite build, an SSR build into `.ssr/`,
then `scripts/prerender.mjs` and `scripts/generate-seo.mjs`. Both targets write
to `dist/`, so run and publish one target at a time.

## Build targets

|                               | `.com`            | `.cn`                      |
| ----------------------------- | ----------------- | -------------------------- |
| Default language (unprefixed) | `en-gb`           | `zh-hans`                  |
| Canonical / `hreflang` origin | `onixbyte.com`    | `onixbyte.cn`              |
| Filing numbers (ICP + MPS)    | none              | rendered in the footer     |
| International social links    | GitHub, Douyin, X | GitHub, Douyin (X omitted) |

The default locale is served without a prefix; the other locale moves under
`/en-gb` or `/zh-hans`. The build target is injected by `vite.config.ts` as
`import.meta.env.SITE_TARGET`, so the other target's markup never reaches the
bundle.

## Content pipeline

```
Directus  ──pnpm content:pull──▶  src/content/snapshot.json  ──build──▶  dist
(seed fallback when offline)
```

- `scripts/pull-content.mjs` reads the public API (or the seed when
  `CONTENT_SOURCE=seed`, or when Directus is unreachable in `auto` mode),
  renders Markdown to HTML once, resolves language fallbacks, and writes the
  snapshot.
- `src/content/index.ts` and `src/content/types.ts` are the typed front door to
  that snapshot.
- `src/content/manifest.ts` derives the prerender path list from the snapshot,
  so publishing a new service/product/case study/post is picked up by the next
  pull + build.
- Content changes therefore require a rebuild. A production webhook can run
  `pnpm content:pull && pnpm build:<target>`.

## Directus model

`scripts/setup-directus.mjs` is idempotent. It creates the collections, fields,
relations and public read permissions, then upserts the seed. Authentication:

```bash
DIRECTUS_TOKEN=... pnpm directus:setup
# or
DIRECTUS_EMAIL=... DIRECTUS_PASSWORD=... pnpm directus:setup
```

The model is language-neutral records plus sibling translation collections:

| Collection         | Purpose                                                        |
| ------------------ | -------------------------------------------------------------- |
| `languages`        | `en-gb`, `zh-hans` (string primary key `code`)                 |
| `site_settings`    | Brand, contact details, social links (singleton)               |
| `home_page`        | Hero, section headings and SEO (singleton)                     |
| `capabilities`     | "What we do" cards                                             |
| `advantages`       | "Why OnixByte" cards                                           |
| `services`         | Service detail pages, keyed by `slug`                          |
| `products`         | Product detail pages, keyed by `slug`                          |
| `case_studies`     | Case studies, keyed by `slug`                                  |
| `posts`            | Blog and changelog entries, keyed by `slug`                    |
| `pages`            | Index, about, contact, privacy and terms copy, keyed by `slug` |
| `cta_blocks`       | Reusable call-to-action bands (currently `default`)            |
| `contact_requests` | Contact form submissions; written only by the notifier service |

Every entity above (except `languages`) has a `<collection>_translations`
sibling. The pull script falls back to the default language when a translation
row is missing.

Image fields (`cover_image`, `logo_image`, `qr_image`, `wechat_qr`) hold a URL
or a site-relative path rather than a Directus file id. This keeps the seed
usable offline; switching to Directus Files later only changes the resolver in
`scripts/lib/content-model.mjs`.

CORS is not required for this architecture because content is read during the
build. It is only needed if runtime API calls are added later.

## Contact form

`/contact` posts the enquiry as JSON to `VITE_CONTACT_ENDPOINT`. The static site
never talks to Directus directly; the Go/Gin service in
`services/contact-notifier` validates the submission, stores it in the
`contact_requests` collection, and forwards it to WeCom and/or Microsoft Teams.

Why not write to Directus from the browser: this Directus 12 instance rejects
custom permission rules (field allowlists and validation), so a public create
endpoint would have to allow every field with no server-side validation. Writes
therefore happen server-side with service credentials.

### Run and deploy the notifier

```bash
cd services/contact-notifier
cp .env.example .env      # set Directus credentials and webhook URLs
go run .
go test ./...
```

Required configuration:

| Variable                               | Purpose                                                                            |
| -------------------------------------- | ---------------------------------------------------------------------------------- |
| `DIRECTUS_URL`                         | Directus origin reachable from the service (not the browser)                       |
| `DIRECTUS_TOKEN`                       | Preferred static token for a service user with create access on `contact_requests` |
| `DIRECTUS_EMAIL` / `DIRECTUS_PASSWORD` | Alternative to the token; login is cached and refreshed on 401                     |
| `ALLOWED_ORIGINS`                      | Comma-separated site origins allowed by CORS                                       |
| `TRUSTED_PROXIES`                      | Proxy IPs/CIDRs whose `x-forwarded-for` is trusted; empty when exposed directly    |
| `WECOM_WEBHOOK_URL`                    | WeCom group-bot webhook                                                            |
| `TEAMS_WEBHOOK_URL`                    | Microsoft Teams workflow/connector webhook                                         |
| `GENERIC_WEBHOOK_URL`                  | Optional raw JSON webhook                                                          |
| `RATE_LIMIT_PER_10MIN`                 | Per-IP request limit, default 5                                                    |

The service checks required fields, email shape, message length, consent, a
honeypot field and a minimum fill time, and rate-limits by IP. Submissions are
stored with `status = new` and can be reviewed or archived in Directus. There is
no public read access to `contact_requests`.

Cross-compile a static Linux binary:

```bash
CGO_ENABLED=0 GOOS=linux GOARCH=amd64 go build \
  -trimpath -ldflags="-s -w" \
  -o bin/contact-notifier-linux-amd64 .
```

Build the image and add it to the Directus Compose stack:

```bash
docker build -t onixbyte/contact-notifier:latest services/contact-notifier
```

```yaml
services:
  contact-notifier:
    image: onixbyte/contact-notifier:latest
    restart: unless-stopped
    env_file: ./contact-notifier.env
    environment:
      # Use the Directus service name on the shared Compose network.
      DIRECTUS_URL: http://directus:8055
    ports:
      - "127.0.0.1:8787:8787"
    networks:
      - directus
```

If the service block lives in the same Compose file as Directus, it joins the
existing network automatically; otherwise attach the external Directus network
and adjust its name (`docker network ls`). Keep port 8787 bound to localhost and
terminate TLS in Nginx/Caddy. Set `TRUSTED_PROXIES` to the reverse proxy's IP or
CIDR (for example `172.16.0.0/12` for Docker networks) so `x-forwarded-for` is
trusted; leave it empty when the service is exposed directly. Otherwise the
per-IP rate limiter sees the proxy address for every visitor. The Dockerfile
builds for `linux/amd64` by default and uses `goproxy.cn`; override
`TARGETARCH`, `GOPROXY` or `GOSUMDB` as needed. A ready-to-edit service fragment
is in `services/contact-notifier/compose.example.yml`.

Build the site with the public HTTPS endpoint. If it is omitted, the form posts
to `/api/contact` on the site origin, which you can reverse-proxy to the service:

```bash
VITE_CONTACT_ENDPOINT=https://contact.example.com/api/contact pnpm build:com
```

Request/response contract:

```json
POST /api/contact
{
  "name": "…",
  "email": "…",
  "company": "…",
  "phone": "…",
  "project_type": "customSoftware",
  "message": "…",
  "locale": "en-gb",
  "source": "https://onixbyte.com",
  "website": "",
  "elapsed_ms": 4200,
  "consent": true
}
```

`200 {"ok":true}` on success, `400` for validation errors, `429` when
rate-limited.

## Site map

```
/                     Home
/services             Services index
/services/:slug       custom-software | web-miniprogram | dev-consulting
/products             Products index
/products/:slug       dev-lab | dnsmasq-admin | ahsarah-guide | prototype-manager
/work                 Case studies index
/work/:slug           Case study detail
/blog                 Blog / changelog index
/blog/:slug           Post detail
/about                Team, culture and stack
/contact              Project enquiries
/legal/privacy        Privacy policy
/legal/terms          Terms of service
```

Both locales are generated for every route: unprefixed for the target's default
language and under `/en-gb` or `/zh-hans` for the other.

## Project structure

```
src/
  main.tsx            Client entry (hydrates the prerendered HTML)
  entry-server.tsx    Server entry used only by the prerender build
  providers.tsx       Astryx Theme + LinkProvider
  index.css           Tailwind, Astryx CSS, brand token bridge
  router/             Route table and browser router
  layout/             Site layout (header, footer, scroll handling)
  page/               One folder per page
  components/         Astryx-based shared UI and marketing sections
  content/            Snapshot, types, prerender manifest
  lib/                Locale, site target, i18n, formatting
  themes/             Astryx theme source and generated artifacts
scripts/
  build.mjs           Client build → SSR build → prerender → SEO
  deploy-cn.mjs       Pull, build, upload and atomically publish the .cn site
  prerender.mjs       Static HTML writer
  pull-content.mjs    Snapshot generator
  setup-directus.mjs  Idempotent Directus bootstrap
services/
  contact-notifier/ Go/Gin contact API: Directus storage + WeCom/Teams delivery
directus/
  seed.mjs            Canonical bilingual content seed
public/               Logos, WeChat QR, Public Security emblem
legacy/               Old Rspress files, kept locally and git-ignored
```

## Deployment

`onixbyte.cn` is served by Caddy from `/var/httpd/onixbyte` on the
`onixbyte.cn` host. After changing content in Directus, publish with:

```bash
pnpm deploy:cn
```

The script forces a live content pull, builds the `.cn` target with
`VITE_CONTACT_ENDPOINT`, uploads an archive, and atomically swaps the site
directory only after the archive has extracted successfully. It keeps the
previous directory as `/var/httpd/onixbyte.bak-<timestamp>` and verifies the
public homepage afterwards.

Defaults: `root@onixbyte.cn`, `/var/httpd/onixbyte`,
`~/.ssh/id_ed25519`, and `https://directus.onixbyte.cn/api/contact`. Override
with `DEPLOY_HOST`, `DEPLOY_USER`, `DEPLOY_PATH`, `DEPLOY_KEY` or
`VITE_CONTACT_ENDPOINT`.

`.com` is not published by this script. `vercel.json` remains for a separate
`.com` deployment, and both targets write to `dist/`, so build and publish one
target at a time.
