import { Card } from "@astryxdesign/core/Card"
import { useCallback, useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { featuredCases, tr } from "@/content"
import { localePath } from "@/lib/site"
import { useLang } from "@/lib/use-lang"

const ROTATE_MS = 8000

export default function CaseCarousel() {
  const lang = useLang()
  const studies = featuredCases
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const count = studies.length

  const go = useCallback(
    (next: number) => setActive(count > 0 ? ((next % count) + count) % count : 0),
    [count]
  )

  useEffect(() => {
    if (count <= 1 || paused) return
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return
    const timer = window.setInterval(() => setActive((current) => (current + 1) % count), ROTATE_MS)
    return () => window.clearInterval(timer)
  }, [count, paused])

  if (count === 0) return null

  const current = studies[Math.min(active, count - 1)]
  const t = tr(current.translations, lang)
  const href = localePath(lang, `/work/${current.slug}`)

  return (
    <Card
      padding={8}
      className="md:p-10"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}>
      <figure className="m-0 flex flex-col items-center gap-6 text-center">
        {current.logoImage ? (
          <img src={current.logoImage} alt={t.client} className="h-10 w-auto" />
        ) : null}
        <p className="m-0 max-w-3xl text-lg leading-relaxed text-(--fg)">{t.summary}</p>
        <figcaption className="text-sm text-(--fg-2)">
          <Link to={href} className="font-medium text-(--fg) underline underline-offset-4">
            {t.client}
          </Link>
          {t.industry ? <span> · {t.industry}</span> : null}
          {current.year ? <span> · {current.year}</span> : null}
        </figcaption>
      </figure>

      {count > 1 ? (
        <div className="mt-8 flex justify-center gap-2">
          {studies.map((study, index) => (
            <button
              key={study.slug}
              type="button"
              aria-label={tr(study.translations, lang).client}
              aria-current={index === active}
              onClick={() => go(index)}
              className={`h-2 w-2 cursor-pointer rounded-full border-0 p-0 transition-colors ${
                index === active ? "bg-(--brand)" : "bg-(--divider)"
              }`}
            />
          ))}
        </div>
      ) : null}
    </Card>
  )
}
