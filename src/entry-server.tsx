import { renderToStaticMarkup } from "react-dom/server"
import { createMemoryRouter, RouterProvider } from "react-router-dom"
import Providers from "@/providers"
import { routes } from "@/router/routes"
import { getPrerenderPaths } from "@/content/manifest"
import { langForPath } from "@/lib/locales"

export { getPrerenderPaths, langForPath }

/**
 * Renders a route to static markup for the prerender script. The markup
 * includes React 19's hoisted title/meta/link tags at the front; the script
 * splits them into <head>.
 */
export function render(url: string): string {
  const router = createMemoryRouter(routes, { initialEntries: [url] })
  return renderToStaticMarkup(
    <Providers>
      <RouterProvider router={router} />
    </Providers>
  )
}
