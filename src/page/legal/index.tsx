import { useParams } from "react-router-dom"
import { getPage, tr } from "@/content"
import NotFoundContent from "@/components/not-found-content"
import PageHeader from "@/components/page-header"
import Prose from "@/components/prose"
import Seo from "@/components/seo"
import { useLang } from "@/lib/use-lang"

const LEGAL_SLUGS = new Set(["privacy", "terms"])

export default function LegalPage() {
  const lang = useLang()
  const { slug } = useParams()
  const page = slug && LEGAL_SLUGS.has(slug) ? getPage(slug) : undefined

  if (!page || !slug) return <NotFoundContent />

  const t = tr(page.translations, lang)

  return (
    <>
      <Seo
        title={t.seoTitle ?? `${t.title} — OnixByte`}
        description={t.seoDescription ?? t.description}
        path={`/legal/${slug}`}
        lang={lang}
      />
      <PageHeader title={t.title} />
      <article className="shell-narrow py-14 md:py-16">
        <Prose html={t.bodyHtml} />
      </article>
    </>
  )
}
