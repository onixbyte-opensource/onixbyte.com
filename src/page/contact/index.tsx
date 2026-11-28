import { Button } from "@astryxdesign/core/Button"
import { Card } from "@astryxdesign/core/Card"
import { pageOrDefault, site, tr } from "@/content"
import ContactForm from "@/components/contact-form"
import PageHeader from "@/components/page-header"
import Prose from "@/components/prose"
import Seo from "@/components/seo"
import SocialIcon from "@/components/social-icon"
import { uiFor } from "@/lib/i18n"
import { SITE_TARGET } from "@/lib/site"
import { useLang } from "@/lib/use-lang"

export default function ContactPage() {
  const lang = useLang()
  const ui = uiFor(lang)
  const page = pageOrDefault("contact")
  const t = tr(page.translations, lang)
  const siteCopy = tr(site.translations, lang)
  const socials = site.socials.filter((social) => !(SITE_TARGET === "cn" && social.international))

  return (
    <>
      <Seo
        title={t.seoTitle ?? `${t.title} — OnixByte`}
        description={t.seoDescription ?? t.description}
        path="/contact"
        lang={lang}
      />
      <PageHeader eyebrow={ui.nav.contact} title={t.title} description={t.description} />

      <section className="shell py-16">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_22rem]">
          <div className="space-y-12">
            <ContactForm />
            <Prose html={t.bodyHtml} />
          </div>

          <aside className="space-y-6">
            <Card padding={6}>
              <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-(--fg-3)">
                {ui.contactCard.email}
              </h2>
              {site.contactEmail ? (
                <Button
                  className="mt-4 w-full"
                  label={site.contactEmail}
                  variant="primary"
                  href={`mailto:${site.contactEmail}`}
                />
              ) : null}

              {site.wechatQr ? (
                <figure className="m-0 mt-6 flex flex-col items-center gap-3">
                  <div className="cta-code">
                    <img
                      src={site.wechatQr}
                      alt={ui.contactCard.wecom}
                      width={160}
                      height={160}
                      className="block h-40 w-40"
                    />
                  </div>
                  <figcaption className="text-sm text-(--fg-2)">{ui.contactCard.wecom}</figcaption>
                </figure>
              ) : null}
            </Card>

            {siteCopy.address ? (
              <Card padding={6}>
                <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-(--fg-3)">
                  {ui.contactCard.address}
                </h2>
                <p className="mt-3 text-sm text-(--fg-2)">{siteCopy.address}</p>
              </Card>
            ) : null}

            {socials.length > 0 ? (
              <Card padding={6}>
                <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-(--fg-3)">
                  {ui.contactCard.elsewhere}
                </h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {socials.map((social) => (
                    <a
                      key={social.platform}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-md border border-(--divider) px-3 py-2 text-sm text-(--fg-2) no-underline transition-colors hover:border-(--fg-3) hover:text-(--fg)">
                      <SocialIcon platform={social.platform} className="h-4 w-4" />
                      {social.label}
                    </a>
                  ))}
                </div>
              </Card>
            ) : null}
          </aside>
        </div>
      </section>
    </>
  )
}
