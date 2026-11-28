import { Button } from "@astryxdesign/core/Button"
import { isRouteErrorResponse, useRouteError } from "react-router-dom"
import Seo from "@/components/seo"
import { uiFor } from "@/lib/i18n"
import { localePath } from "@/lib/site"
import { useLang } from "@/lib/use-lang"

export default function ErrorPage() {
  const error = useRouteError()
  const lang = useLang()
  const ui = uiFor(lang)
  const status = isRouteErrorResponse(error) ? error.status : 500
  const notFound = status === 404

  return (
    <div id="app-root" className="flex min-h-dvh flex-col bg-(--bg-soft)">
      <Seo
        title={`${notFound ? ui.notFound.title : ui.error.title} — OnixByte`}
        description={notFound ? ui.notFound.text : ui.error.text}
        path="/"
        lang={lang}
        noIndex
      />
      <main
        id="main"
        className="shell flex flex-1 flex-col items-center justify-center py-24 text-center">
        <p className="eyebrow">{status}</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight">
          {notFound ? ui.notFound.title : ui.error.title}
        </h1>
        <p className="mt-4 max-w-md text-(--fg-2)">{notFound ? ui.notFound.text : ui.error.text}</p>
        <Button className="mt-8" label={ui.goHome} variant="primary" href={localePath(lang, "/")} />
      </main>
    </div>
  )
}
