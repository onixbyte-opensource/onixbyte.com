import { Button } from "@astryxdesign/core/Button"
import { useEffect, useState } from "react"
import { Link, NavLink, useLocation } from "react-router-dom"
import { uiFor, type UiStrings } from "@/lib/i18n"
import { otherLang, switchLocalePath } from "@/lib/locales"
import { SITE_TARGET, localePath } from "@/lib/site"
import { useLang } from "@/lib/use-lang"

const NAV_ITEMS: { key: keyof UiStrings["nav"]; path: string }[] = [
  { key: "services", path: "/services" },
  { key: "products", path: "/products" },
  { key: "work", path: "/work" },
  { key: "blog", path: "/blog" },
  { key: "about", path: "/about" },
]

export default function SiteHeader() {
  const lang = useLang()
  const ui = uiFor(lang)
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  const other = otherLang(lang)
  const languageHref = switchLocalePath(SITE_TARGET, pathname, other)
  const contactHref = localePath(lang, "/contact")

  return (
    <header className="site-header">
      <div className="shell flex h-16 items-center justify-between gap-6">
        <Link
          to={localePath(lang, "/")}
          className="flex shrink-0 items-center"
          aria-label="OnixByte">
          <img src="/onixbyte-light-logo.svg" alt="OnixByte" className="h-7 w-auto dark:hidden" />
          <img
            src="/onixbyte-dark-logo.svg"
            alt="OnixByte"
            className="hidden h-7 w-auto dark:block"
          />
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.key}
              to={localePath(lang, item.path)}
              className={({ isActive }) =>
                `rounded-md px-3 py-2 text-sm font-medium no-underline transition-colors ${
                  isActive
                    ? "bg-(--brand-tint) text-(--brand)"
                    : "text-(--fg-2) hover:bg-(--bg-mute) hover:text-(--fg)"
                }`
              }>
              {ui.nav[item.key]}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            to={languageHref}
            className="rounded-md px-2 py-1.5 text-sm text-(--fg-2) no-underline transition-colors hover:text-(--fg)"
            aria-label={ui.switchLanguageLabel}
            hrefLang={other}>
            {ui.switchLanguage}
          </Link>
          <Button label={ui.nav.contact} variant="primary" size="sm" href={contactHref} />
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-(--divider) text-(--fg) md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? ui.closeMenu : ui.openMenu}
          onClick={() => setOpen((value) => !value)}>
          <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true" focusable="false">
            {open ? (
              <path
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                d="M6 6l12 12M18 6L6 18"
              />
            ) : (
              <path
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                d="M4 7h16M4 12h16M4 17h16"
              />
            )}
          </svg>
        </button>
      </div>

      {open ? (
        <div id="mobile-nav" className="border-t border-(--divider) md:hidden">
          <nav className="shell flex flex-col py-4" aria-label="Mobile">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.key}
                to={localePath(lang, item.path)}
                className={({ isActive }) =>
                  `rounded-md px-3 py-2.5 text-sm font-medium no-underline ${
                    isActive ? "bg-(--brand-tint) text-(--brand)" : "text-(--fg-2)"
                  }`
                }>
                {ui.nav[item.key]}
              </NavLink>
            ))}
            <div className="mt-4 flex items-center justify-between border-t border-(--divider) pt-4">
              <Link
                to={languageHref}
                className="px-3 py-2 text-sm text-(--fg-2) no-underline"
                hrefLang={other}>
                {ui.switchLanguage}
              </Link>
              <Button label={ui.nav.contact} variant="primary" size="sm" href={contactHref} />
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  )
}
