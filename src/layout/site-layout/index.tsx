import { useEffect } from "react"
import { Outlet, useLocation } from "react-router-dom"
import SiteFooter from "@/components/site-footer"
import SiteHeader from "@/components/site-header"
import { uiFor } from "@/lib/i18n"
import { useLang } from "@/lib/use-lang"

export default function SiteLayout() {
  const lang = useLang()
  const ui = uiFor(lang)
  const { pathname, hash } = useLocation()

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1))
      if (target) {
        target.scrollIntoView()
        return
      }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])

  return (
    <div id="app-root" className="flex min-h-dvh flex-col">
      <a className="skip-link" href="#main">
        {ui.skipToContent}
      </a>
      <SiteHeader />
      <main id="main" className="flex-1">
        <Outlet />
      </main>
      <SiteFooter />
    </div>
  )
}
