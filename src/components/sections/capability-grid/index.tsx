import { Card } from "@astryxdesign/core/Card"
import { capabilities, tr } from "@/content"
import { useLang } from "@/lib/use-lang"

export default function CapabilityGrid() {
  const lang = useLang()

  return (
    <ul className="m-0 grid list-none grid-cols-1 gap-6 p-0 md:grid-cols-3">
      {capabilities.map((item, index) => {
        const t = tr(item.translations, lang)
        return (
          <li key={`${t.title}-${index}`}>
            <Card padding={6} className="h-full">
              {item.icon ? (
                <span aria-hidden="true" className="text-2xl">
                  {item.icon}
                </span>
              ) : null}
              <h3 className="mt-3 text-lg font-semibold">{t.title}</h3>
              {t.description ? (
                <p className="mt-2 text-sm leading-relaxed text-(--fg-2)">{t.description}</p>
              ) : null}
              {t.bullets.length > 0 ? (
                <ul className="mt-4 list-disc pl-5 text-sm leading-relaxed text-(--fg-2)">
                  {t.bullets.map((bullet, bulletIndex) => (
                    <li key={`${bullet}-${bulletIndex}`} className="m-0">
                      {bullet}
                    </li>
                  ))}
                </ul>
              ) : null}
            </Card>
          </li>
        )
      })}
    </ul>
  )
}
