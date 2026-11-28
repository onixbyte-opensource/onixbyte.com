import { Button } from "@astryxdesign/core/Button"
import { uiFor } from "@/lib/i18n"
import { localePath } from "@/lib/site"
import { useLang } from "@/lib/use-lang"

export default function NotFoundContent() {
  const lang = useLang()
  const ui = uiFor(lang)

  return (
    <div className="shell py-24 text-center">
      <p className="eyebrow">{ui.notFound.eyebrow}</p>
      <h1 className="mt-4 text-4xl font-semibold tracking-tight">{ui.notFound.title}</h1>
      <p className="mx-auto mt-4 max-w-md text-(--fg-2)">{ui.notFound.text}</p>
      <Button className="mt-8" label={ui.goHome} variant="primary" href={localePath(lang, "/")} />
    </div>
  )
}
