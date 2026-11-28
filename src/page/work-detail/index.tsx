import { Badge } from "@astryxdesign/core/Badge"
import { Button } from "@astryxdesign/core/Button"
import { Card } from "@astryxdesign/core/Card"
import { Link, useParams } from "react-router-dom"
import { getCaseStudy, tr } from "@/content"
import NotFoundContent from "@/components/not-found-content"
import Prose from "@/components/prose"
import Seo from "@/components/seo"
// import CtaBand from "@/components/sections/cta-band"
import { uiFor } from "@/lib/i18n"
import { localePath } from "@/lib/site"
import { useLang } from "@/lib/use-lang"

export default function WorkDetailPage() {
  const lang = useLang()
  const ui = uiFor(lang)
  const { slug } = useParams()
  const item = slug ? getCaseStudy(slug) : undefined

  if (!item || !slug) return <NotFoundContent />

  const t = tr(item.translations, lang)

  const sections = [
    { title: ui.challenge, html: t.challengeHtml },
    { title: ui.approach, html: t.approachHtml },
    { title: ui.outcome, html: t.outcomeHtml },
  ].filter((section) => section.html)

  return (
    <>
      <Seo
        title={t.seoTitle ?? `${t.title} — OnixByte`}
        description={t.seoDescription ?? t.summary}
        path={`/work/${slug}`}
        lang={lang}
        type="article"
      />

      <header className="border-b border-(--divider) bg-(--bg-soft)">
        <div className="shell py-12 md:py-16">
          <Link
            to={localePath(lang, "/work")}
            className="text-sm text-(--fg-2) no-underline hover:text-(--fg)">
            ← {ui.allWork}
          </Link>
          <p className="eyebrow mt-6">{ui.nav.work}</p>
          <h1 className="mt-2 max-w-4xl text-4xl font-semibold tracking-tight md:text-5xl">
            {t.title}
          </h1>
          {t.summary ? (
            <p className="mt-5 max-w-3xl text-lg leading-relaxed text-(--fg-2)">{t.summary}</p>
          ) : null}

          <dl className="mt-8 grid gap-6 border-t border-(--divider) pt-6 text-sm sm:grid-cols-3">
            <div>
              <dt className="text-(--fg-3)">Client</dt>
              <dd className="mt-1 font-medium text-(--fg)">{t.client}</dd>
            </div>
            {t.industry ? (
              <div>
                <dt className="text-(--fg-3)">Industry</dt>
                <dd className="mt-1 font-medium text-(--fg)">{t.industry}</dd>
              </div>
            ) : null}
            {item.year ? (
              <div>
                <dt className="text-(--fg-3)">Year</dt>
                <dd className="mt-1 font-medium text-(--fg)">{item.year}</dd>
              </div>
            ) : null}
          </dl>
        </div>
      </header>

      <section className="shell py-16">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_18rem]">
          <div className="space-y-12">
            {sections.map((section) => (
              <div key={section.title}>
                <h2 className="text-2xl font-semibold tracking-tight">{section.title}</h2>
                <Prose html={section.html} className="mt-4" />
              </div>
            ))}

            {t.testimonial ? (
              <figure className="m-0">
                <Card padding={8}>
                  <blockquote className="m-0 text-lg leading-relaxed text-(--fg)">
                    “{t.testimonial.quote}”
                  </blockquote>
                  {t.testimonial.author || t.testimonial.role ? (
                    <figcaption className="mt-4 text-sm text-(--fg-2)">
                      {t.testimonial.author ? (
                        <span className="font-medium text-(--fg)">{t.testimonial.author}</span>
                      ) : null}
                      {t.testimonial.author && t.testimonial.role ? <span> · </span> : null}
                      {t.testimonial.role}
                    </figcaption>
                  ) : null}
                </Card>
              </figure>
            ) : null}
          </div>

          <aside className="space-y-6">
            {t.tags.length > 0 ? (
              <Card padding={6}>
                <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-(--fg-3)">
                  {ui.topics}
                </h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {t.tags.map((tag, index) => (
                    <Badge key={`${tag}-${index}`} label={tag} />
                  ))}
                </div>
              </Card>
            ) : null}
            {item.link ? (
              <Button
                className="w-full"
                label={`${ui.visitSite} ↗`}
                variant="secondary"
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
              />
            ) : null}
          </aside>
        </div>
      </section>

      {/*<CtaBand tinted />*/}
    </>
  )
}
