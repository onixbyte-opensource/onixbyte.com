import { useLocation } from "react-router-dom"
import { langForPath } from "@/lib/locales"
import { SITE_TARGET } from "@/lib/site"

export function useLang() {
  const { pathname } = useLocation()
  return langForPath(SITE_TARGET, pathname)
}
