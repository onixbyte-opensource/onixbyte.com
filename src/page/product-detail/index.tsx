import { Badge } from "@astryxdesign/core/Badge"
import { Button } from "@astryxdesign/core/Button"
import { Card } from "@astryxdesign/core/Card"
import { Link, useParams } from "react-router-dom"
import { getProduct, tr } from "@/content"
import NotFoundContent from "@/components/not-found-content"
import Prose from "@/components/prose"
import Seo from "@/components/seo"
// import CtaBand from "@/components/sections/cta-band"
import { uiFor } from "@/lib/i18n"
import { localePath } from "@/lib/site"
import { useLang } from "@/lib/use-lang"

export default function ProductDetailPage() {
  const lang = useLang()
  const ui = uiFor(lang)
  const { slug } = useParams()
  const product = slug ? getProduct(slug) : undefined

  if (!product || !slug) return <NotFoundContent />

  const t = tr(product.translations, lang)
  const listHref = localePath(lang, "/products")

  return (
    <>
      <Seo
        title={t.seoTitle ?? `${t.name} — OnixByte`}
        description={t.seoDescription ?? t.summary}
        path={`/products/${slug}`}
        lang={lang}
        type="article"
      />

      <header className="border-b border-(--divider) bg-(--bg-soft)">
        <div className="shell py-12 md:py-16">
          <Link to={listHref} className="text-sm text-(--fg-2) no-underline hover:text-(--fg)">
            ← {ui.allProducts}
          </Link>
          <div className="mt-6 flex flex-wrap items-start gap-4">
            {product.icon ? (
              <span aria-hidden="true" className="text-3xl">
                {product.icon}
              </span>
            ) : null}
            <div>
              <p className="eyebrow">{ui.nav.products}</p>
              <div className="mt-2 flex flex-wrap items-center gap-3">
                <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">{t.name}</h1>
                {t.badge ? <Badge label={t.badge} variant="info" /> : null}
              </div>
            </div>
          </div>
          {t.tagline ? (
            <p className="mt-5 max-w-3xl text-lg font-medium text-(--brand)">{t.tagline}</p>
          ) : null}
          {t.summary ? (
            <p className="mt-3 max-w-3xl leading-relaxed text-(--fg-2)">{t.summary}</p>
          ) : null}
          {product.url ? (
            <Button
              className="mt-8"
              label={`${ui.visitSite} ↗`}
              variant="primary"
              href={product.url}
              target="_blank"
              rel="noopener noreferrer"
            />
          ) : null}
        </div>
      </header>

      <section className="shell py-16">
        <div className="max-w-3xl">
          <Prose html={t.bodyHtml} />
        </div>

        {t.highlights.length > 0 ? (
          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            {t.highlights.map((highlight, index) => (
              <Card key={`${highlight.title}-${index}`} padding={5}>
                <h2 className="text-base font-semibold">{highlight.title}</h2>
                {highlight.description ? (
                  <p className="mt-2 text-sm leading-relaxed text-(--fg-2)">
                    {highlight.description}
                  </p>
                ) : null}
              </Card>
            ))}
          </div>
        ) : null}
      </section>

      {/*<CtaBand tinted />*/}
    </>
  )
}
