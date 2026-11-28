import { Badge } from "@astryxdesign/core/Badge"
import { Card } from "@astryxdesign/core/Card"
import { Link } from "react-router-dom"
import { pageOrDefault, products, tr } from "@/content"
import PageHeader from "@/components/page-header"
import Prose from "@/components/prose"
import Seo from "@/components/seo"
// import CtaBand from "@/components/sections/cta-band"
import { uiFor } from "@/lib/i18n"
import { localePath } from "@/lib/site"
import { useLang } from "@/lib/use-lang"

export default function ProductsPage() {
  const lang = useLang()
  const ui = uiFor(lang)
  const page = pageOrDefault("products-index")
  const t = tr(page.translations, lang)

  return (
    <>
      <Seo
        title={t.seoTitle ?? `${t.title} — OnixByte`}
        description={t.seoDescription ?? t.description}
        path="/products"
        lang={lang}
      />
      <PageHeader eyebrow={ui.nav.products} title={t.title} description={t.description} />

      <section className="shell py-16">
        <div className="grid gap-6 md:grid-cols-3">
          {products.map((item) => {
            const product = tr(item.translations, lang)
            return (
              <Link
                key={item.slug}
                to={localePath(lang, `/products/${item.slug}`)}
                className="block no-underline">
                <Card padding={6} className="flex h-full flex-col">
                  <div className="flex items-start justify-between gap-3">
                    {item.icon ? (
                      <span aria-hidden="true" className="text-2xl">
                        {item.icon}
                      </span>
                    ) : null}
                    {product.badge ? <Badge label={product.badge} variant="info" /> : null}
                  </div>
                  <h2 className="mt-3 text-lg font-semibold text-(--fg)">{product.name}</h2>
                  {product.tagline ? (
                    <p className="mt-2 text-sm font-medium text-(--brand)">{product.tagline}</p>
                  ) : null}
                  {product.summary ? (
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-(--fg-2)">
                      {product.summary}
                    </p>
                  ) : null}
                  <span className="mt-5 text-sm font-medium text-(--brand)">{ui.readMore} →</span>
                </Card>
              </Link>
            )
          })}
        </div>

        {t.bodyHtml ? (
          <div className="mt-16 max-w-3xl">
            <Prose html={t.bodyHtml} />
          </div>
        ) : null}
      </section>

      {/*<CtaBand tinted />*/}
    </>
  )
}
