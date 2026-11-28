import { forwardRef, type AnchorHTMLAttributes } from "react"
import { Link as RouterLink } from "react-router-dom"

type AppLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  href?: string
  to?: string
}

/**
 * Adapter for Astryx's LinkProvider. It receives both `href` and `to`; local
 * destinations go through React Router, everything else stays an anchor.
 */
const AppLink = forwardRef<HTMLAnchorElement, AppLinkProps>(function AppLink(
  { href, to, ...rest },
  ref
) {
  const destination = to ?? href ?? "/"
  const isExternal =
    /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(destination) || destination.startsWith("#")

  if (isExternal) {
    return <a ref={ref} href={destination} {...rest} />
  }

  return <RouterLink ref={ref} to={destination} {...rest} />
})

export default AppLink
