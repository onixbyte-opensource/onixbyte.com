import { pageOrDefault, home, tr } from "@/content"
import PageHeader from "@/components/page-header"
import Prose from "@/components/prose"
import Seo from "@/components/seo"
import AdvantageGrid from "@/components/sections/advantage-grid"
// import CtaBand from "@/components/sections/cta-band"
import SectionBand from "@/components/sections/section-band"
import { uiFor } from "@/lib/i18n"
import { useLang } from "@/lib/use-lang"

export default function AboutPage() {
  const lang = useLang()
  const ui = uiFor(lang)
  const page = pageOrDefault("about")
  const t = tr(page.translations, lang)
  const homeCopy = tr(home.translations, lang)

  return (
    <>
      <Seo
        title={t.seoTitle ?? `${t.title} — OnixByte`}
        description={t.seoDescription ?? t.description}
        path="/about"
        lang={lang}
      />
      <PageHeader eyebrow={ui.nav.about} title={t.title} description={t.description} />

      <section className="shell py-16">
        <div className="max-w-3xl">
          <Prose html={t.bodyHtml} />
        </div>
      </section>

      <SectionBand title={homeCopy.advantagesTitle} subtitle={homeCopy.advantagesSubtitle} tinted>
        <AdvantageGrid />
      </SectionBand>

      {/*<CtaBand />*/}
    </>
  )
}
