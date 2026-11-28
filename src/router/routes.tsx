import type { RouteObject } from "react-router-dom"
import ErrorPage from "@/components/error-page"
import SiteLayout from "@/layout/site-layout"
import AboutPage from "@/page/about"
import BlogDetailPage from "@/page/blog-detail"
import BlogPage from "@/page/blog"
import ContactPage from "@/page/contact"
import HomePage from "@/page/home"
import LegalPage from "@/page/legal"
import NotFoundPage from "@/page/not-found"
import ProductDetailPage from "@/page/product-detail"
import ProductsPage from "@/page/products"
import ServiceDetailPage from "@/page/service-detail"
import ServicesPage from "@/page/services"
import WorkDetailPage from "@/page/work-detail"
import WorkPage from "@/page/work"
import { OTHER_LANG } from "@/lib/site"

/** Routes shared by the unprefixed and prefixed locale trees. */
function localeRoutes(): RouteObject[] {
  return [
    { index: true, element: <HomePage /> },
    { path: "services", element: <ServicesPage /> },
    { path: "services/:slug", element: <ServiceDetailPage /> },
    { path: "products", element: <ProductsPage /> },
    { path: "products/:slug", element: <ProductDetailPage /> },
    { path: "work", element: <WorkPage /> },
    { path: "work/:slug", element: <WorkDetailPage /> },
    { path: "blog", element: <BlogPage /> },
    { path: "blog/:slug", element: <BlogDetailPage /> },
    { path: "about", element: <AboutPage /> },
    { path: "contact", element: <ContactPage /> },
    { path: "legal/:slug", element: <LegalPage /> },
    { path: "*", element: <NotFoundPage /> },
  ]
}

export const routes: RouteObject[] = [
  {
    path: "/",
    element: <SiteLayout />,
    errorElement: <ErrorPage />,
    children: localeRoutes(),
  },
  {
    path: `/${OTHER_LANG}`,
    element: <SiteLayout />,
    errorElement: <ErrorPage />,
    children: localeRoutes(),
  },
]
