import { Heading } from "@astryxdesign/core/Heading"
import { Text } from "@astryxdesign/core/Text"
import { Link } from "react-router-dom"
import { latestPosts, home, site, tr } from "@/content"
import ActionLink from "@/components/action-link"
import PostCard from "@/components/post-card"
import Seo from "@/components/seo"
import AdvantageGrid from "@/components/sections/advantage-grid"
import CapabilityGrid from "@/components/sections/capability-grid"
import CaseCarousel from "@/components/sections/case-carousel"
import CtaBand from "@/components/sections/cta-band"
import SectionBand from "@/components/sections/section-band"
import { uiFor } from "@/lib/i18n"
import { localePath } from "@/lib/site"
import { useLang } from "@/lib/use-lang"

export default function HomePage() {
  const lang = useLang()
  const ui = uiFor(lang)
  const t = tr(home.translations, lang)
  const siteCopy = tr(site.translations, lang)

  return (
    <>
      <Seo
        title={t.seoTitle ?? `${t.heroName} — ${siteCopy.tagline}`}
        description={t.seoDescription ?? siteCopy.description}
        path="/"
        lang={lang}
      />

      <section className="hero">
        <div className="shell py-24 text-center md:py-32">
          <p className="eyebrow">{site.brandName}</p>
          <Heading level={1} className="mt-4 text-5xl font-semibold tracking-tight md:text-6xl">
            {t.heroName}
          </Heading>
          <Text
            as="p"
            display="block"
            type="large"
            color="secondary"
            className="mx-auto mt-6 max-w-2xl leading-relaxed">
            {t.heroTagline}
          </Text>
          {t.heroActions.length > 0 ? (
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              {t.heroActions.map((action, index) => (
                <ActionLink key={`${action.text}-${index}`} action={action} />
              ))}
            </div>
          ) : null}
        </div>
      </section>

      <SectionBand title={t.capabilitiesTitle} subtitle={t.capabilitiesSubtitle}>
        <CapabilityGrid />
      </SectionBand>

      <SectionBand title={t.advantagesTitle} subtitle={t.advantagesSubtitle} tinted>
        <AdvantageGrid />
      </SectionBand>

      <SectionBand title={t.casesTitle} subtitle={t.casesSubtitle}>
        <CaseCarousel />
      </SectionBand>

      <SectionBand title={t.postsTitle} subtitle={t.postsSubtitle} tinted>
        <div className="grid gap-6 md:grid-cols-3">
          {latestPosts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link
            to={localePath(lang, "/blog")}
            className="text-sm font-medium text-(--brand) no-underline">
            {ui.allPosts} →
          </Link>
        </div>
      </SectionBand>

      <CtaBand />
    </>
  )
}
