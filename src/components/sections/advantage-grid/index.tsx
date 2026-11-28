import { Card } from "@astryxdesign/core/Card"
import { advantages, tr } from "@/content"
import { useLang } from "@/lib/use-lang"

export default function AdvantageGrid() {
  const lang = useLang()

  return (
    <ul className="m-0 grid list-none grid-cols-1 gap-6 p-0 md:grid-cols-2">
      {advantages.map((item, index) => {
        const t = tr(item.translations, lang)
        return (
          <li key={`${t.title}-${index}`}>
            <Card padding={8} className="h-full">
              {item.icon ? (
                <span aria-hidden="true" className="text-2xl">
                  {item.icon}
                </span>
              ) : null}
              <h3 className="mt-3 text-xl font-semibold">{t.title}</h3>
              {t.description ? (
                <p className="mt-3 leading-relaxed text-(--fg-2)">{t.description}</p>
              ) : null}
            </Card>
          </li>
        )
      })}
    </ul>
  )
}
