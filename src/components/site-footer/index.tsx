import { Link } from "react-router-dom"
import { site, tr } from "@/content"
import { uiFor } from "@/lib/i18n"
import {
  ICP_NUMBER,
  MIIT_URL,
  MPS_BADGE_SRC,
  MPS_NUMBER,
  MPS_URL,
  SITE_TARGET,
  localePath,
} from "@/lib/site"
import { useLang } from "@/lib/use-lang"
import SocialIcon from "@/components/social-icon"

const FOOTER_LINKS = [
  { key: "services", path: "/services" },
  { key: "products", path: "/products" },
  { key: "work", path: "/work" },
  { key: "blog", path: "/blog" },
  { key: "about", path: "/about" },
  { key: "contact", path: "/contact" },
] as const

export default function SiteFooter() {
  const lang = useLang()
  const ui = uiFor(lang)
  const t = tr(site.translations, lang)
  const socials = site.socials.filter((social) => !(SITE_TARGET === "cn" && social.international))

  return (
    <footer className="site-footer">
      <div className="shell grid gap-10 py-12 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <Link
            to={localePath(lang, "/")}
            className="inline-flex items-center"
            aria-label="OnixByte">
            <img src="/onixbyte-light-logo.svg" alt="OnixByte" className="h-7 w-auto dark:hidden" />
            <img
              src="/onixbyte-dark-logo.svg"
              alt="OnixByte"
              className="hidden h-7 w-auto dark:block"
            />
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-(--fg-2)">{t.tagline}</p>
          <div className="mt-6 flex items-center gap-2">
            {socials.map((social) => (
              <a
                key={social.platform}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-(--divider) text-(--fg-2) transition-colors hover:border-(--fg-3) hover:text-(--fg)">
                <SocialIcon platform={social.platform} className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <nav aria-label={ui.footer.explore}>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-(--fg-3)">
            {ui.footer.explore}
          </p>
          <ul className="mt-4 flex flex-col gap-2.5 text-sm">
            {FOOTER_LINKS.map((item) => (
              <li key={item.key}>
                <Link
                  to={localePath(lang, item.path)}
                  className="text-(--fg-2) no-underline transition-colors hover:text-(--fg)">
                  {ui.nav[item.key]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-(--fg-3)">
            {ui.footer.contact}
          </p>
          <ul className="mt-4 flex flex-col gap-2.5 text-sm text-(--fg-2)">
            {site.contactEmail ? (
              <li>
                <a
                  href={`mailto:${site.contactEmail}`}
                  className="text-(--fg-2) no-underline transition-colors hover:text-(--fg)">
                  {site.contactEmail}
                </a>
              </li>
            ) : null}
            {t.address ? <li>{t.address}</li> : null}
          </ul>
        </div>
      </div>

      <div className="border-t border-(--divider)">
        <div className="shell flex flex-col gap-3 py-6 text-xs text-(--fg-3) md:flex-row md:items-center md:justify-between">
          <p className="m-0">{t.copyright}</p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <Link
              to={localePath(lang, "/legal/privacy")}
              className="text-(--fg-3) no-underline transition-colors hover:text-(--fg)">
              {ui.footer.privacy}
            </Link>
            <Link
              to={localePath(lang, "/legal/terms")}
              className="text-(--fg-3) no-underline transition-colors hover:text-(--fg)">
              {ui.footer.terms}
            </Link>
            {SITE_TARGET === "cn" ? (
              <>
                <a
                  href={MIIT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-(--fg-3) no-underline transition-colors hover:text-(--fg)">
                  {ICP_NUMBER}
                </a>
                <a
                  href={MPS_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-(--fg-3) no-underline transition-colors hover:text-(--fg)">
                  <img src={MPS_BADGE_SRC} alt="" className="h-4 w-auto" />
                  {MPS_NUMBER}
                </a>
              </>
            ) : null}
          </div>
        </div>
      </div>
    </footer>
  )
}
