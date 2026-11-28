import { getCta, tr } from "@/content"
import { useLang } from "@/lib/use-lang"
import ActionLink from "@/components/action-link"
import SectionBand from "@/components/sections/section-band"

export default function CtaBand({
  ctaKey = "default",
  tinted,
}: {
  ctaKey?: string
  tinted?: boolean
}) {
  const lang = useLang()
  const cta = getCta(ctaKey)
  if (!cta) return null

  const t = tr(cta.translations, lang)

  return (
    <SectionBand title={t.title} subtitle={t.subtitle} tinted={tinted}>
      <div className="flex flex-col items-center gap-8">
        {t.actions.length > 0 ? (
          <div className="flex flex-wrap justify-center gap-4">
            {t.actions.map((action, index) => (
              <ActionLink key={`${action.text}-${index}`} action={action} />
            ))}
          </div>
        ) : null}

        {cta.qrImage ? (
          <figure className="m-0 flex flex-col items-center gap-3">
            {/* The white frame gives the QR code the quiet zone it needs to scan. */}
            <div className="cta-code">
              <img
                src={cta.qrImage}
                alt={t.caption ?? ""}
                width={160}
                height={160}
                className="block h-40 w-40"
              />
            </div>
            {t.caption ? (
              <figcaption className="text-sm text-(--fg-2)">{t.caption}</figcaption>
            ) : null}
          </figure>
        ) : null}
      </div>
    </SectionBand>
  )
}
