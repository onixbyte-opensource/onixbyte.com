import { Card } from "@astryxdesign/core/Card"
import { Link, useParams } from "react-router-dom"
import { getService, tr } from "@/content"
import NotFoundContent from "@/components/not-found-content"
import Prose from "@/components/prose"
import Seo from "@/components/seo"
// import CtaBand from "@/components/sections/cta-band"
import { uiFor } from "@/lib/i18n"
import { localePath } from "@/lib/site"
import { useLang } from "@/lib/use-lang"

export default function ServiceDetailPage() {
  const lang = useLang()
  const ui = uiFor(lang)
  const { slug } = useParams()
  const service = slug ? getService(slug) : undefined

  if (!service || !slug) return <NotFoundContent />

  const t = tr(service.translations, lang)
  const listHref = localePath(lang, "/services")

  return (
    <>
      <Seo
        title={t.seoTitle ?? `${t.name} — OnixByte`}
        description={t.seoDescription ?? t.summary}
        path={`/services/${slug}`}
        lang={lang}
        type="article"
      />

      <header className="border-b border-(--divider) bg-(--bg-soft)">
        <div className="shell py-12 md:py-16">
          <Link to={listHref} className="text-sm text-(--fg-2) no-underline hover:text-(--fg)">
            ← {ui.allServices}
          </Link>
          <div className="mt-6 flex items-start gap-4">
            {service.icon ? (
              <span aria-hidden="true" className="text-3xl">
                {service.icon}
              </span>
            ) : null}
            <div>
              <p className="eyebrow">{ui.nav.services}</p>
              <h1 className="mt-2 text-4xl font-semibold tracking-tight md:text-5xl">{t.name}</h1>
            </div>
          </div>
          {t.tagline ? (
            <p className="mt-5 max-w-3xl text-lg font-medium text-(--brand)">{t.tagline}</p>
          ) : null}
          {t.summary ? (
            <p className="mt-3 max-w-3xl leading-relaxed text-(--fg-2)">{t.summary}</p>
          ) : null}
        </div>
      </header>

      <section className="shell py-16">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <div>
            <Prose html={t.bodyHtml} />

            {t.highlights.length > 0 ? (
              <div className="mt-12 grid gap-4 sm:grid-cols-2">
                {t.highlights.map((highlight, index) => (
                  <Card key={`${highlight.title}-${index}`} padding={5}>
                    <h3 className="text-base font-semibold">{highlight.title}</h3>
                    {highlight.description ? (
                      <p className="mt-2 text-sm leading-relaxed text-(--fg-2)">
                        {highlight.description}
                      </p>
                    ) : null}
                  </Card>
                ))}
              </div>
            ) : null}
          </div>

          {t.deliverables.length > 0 ? (
            <aside>
              <Card padding={6}>
                <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-(--fg-3)">
                  {t.name}
                </h2>
                <ul className="mt-4 flex list-none flex-col gap-2.5 p-0 text-sm text-(--fg-2)">
                  {t.deliverables.map((deliverable, index) => (
                    <li key={`${deliverable}-${index}`} className="flex gap-2">
                      <span aria-hidden="true" className="text-(--brand)">
                        ✓
                      </span>
                      {deliverable}
                    </li>
                  ))}
                </ul>
              </Card>
            </aside>
          ) : null}
        </div>
      </section>

      {/*<CtaBand tinted />*/}
    </>
  )
}
