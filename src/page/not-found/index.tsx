import NotFoundContent from "@/components/not-found-content"
import Seo from "@/components/seo"
import { uiFor } from "@/lib/i18n"
import { useLang } from "@/lib/use-lang"

export default function NotFoundPage() {
  const lang = useLang()
  const ui = uiFor(lang)

  return (
    <>
      <Seo
        title={`${ui.notFound.title} — OnixByte`}
        description={ui.notFound.text}
        path="/"
        lang={lang}
        noIndex
      />
      <NotFoundContent />
    </>
  )
}
