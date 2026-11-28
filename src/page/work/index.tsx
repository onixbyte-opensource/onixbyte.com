import { Badge } from "@astryxdesign/core/Badge"
import { Card } from "@astryxdesign/core/Card"
import { Link } from "react-router-dom"
import { cases, pageOrDefault, tr } from "@/content"
import PageHeader from "@/components/page-header"
import Prose from "@/components/prose"
import Seo from "@/components/seo"
// import CtaBand from "@/components/sections/cta-band"
import { uiFor } from "@/lib/i18n"
import { localePath } from "@/lib/site"
import { useLang } from "@/lib/use-lang"

export default function WorkPage() {
  const lang = useLang()
  const ui = uiFor(lang)
  const page = pageOrDefault("work-index")
  const t = tr(page.translations, lang)

  return (
    <>
      <Seo
        title={t.seoTitle ?? `${t.title} — OnixByte`}
        description={t.seoDescription ?? t.description}
        path="/work"
        lang={lang}
      />
      <PageHeader eyebrow={ui.nav.work} title={t.title} description={t.description} />

      <section className="shell py-16">
        <div className="grid gap-6 md:grid-cols-2">
          {cases.map((item) => {
            const study = tr(item.translations, lang)
            return (
              <Link
                key={item.slug}
                to={localePath(lang, `/work/${item.slug}`)}
                className="block no-underline">
                <Card padding={0} className="flex h-full flex-col overflow-hidden">
                  {item.coverImage ? (
                    <img
                      src={item.coverImage}
                      alt=""
                      className="h-48 w-full object-cover"
                      loading="lazy"
                    />
                  ) : (
                    <div className="flex items-center justify-between gap-4 border-b border-(--divider) bg-(--bg-soft) px-6 py-5">
                      <span className="text-sm text-(--fg-2)">{study.industry}</span>
                      <span className="text-sm font-semibold text-(--fg-3)">{item.year}</span>
                    </div>
                  )}

                  <div className="flex flex-1 flex-col p-6">
                    {study.tags.length > 0 ? (
                      <div className="mb-4 flex flex-wrap gap-2">
                        {study.tags.map((tag, index) => (
                          <Badge key={`${tag}-${index}`} label={tag} />
                        ))}
                      </div>
                    ) : null}
                    <h2 className="text-xl font-semibold tracking-tight text-(--fg)">
                      {study.title}
                    </h2>
                    <p className="mt-2 text-sm text-(--fg-3)">
                      {study.client}
                      {study.industry ? ` · ${study.industry}` : ""}
                    </p>
                    {study.summary ? (
                      <p className="mt-3 flex-1 text-sm leading-relaxed text-(--fg-2)">
                        {study.summary}
                      </p>
                    ) : null}
                    <span className="mt-5 text-sm font-medium text-(--brand)">{ui.readMore} →</span>
                  </div>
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
