import { pageOrDefault, posts, tr } from "@/content"
import PageHeader from "@/components/page-header"
import PostCard from "@/components/post-card"
import Prose from "@/components/prose"
import Seo from "@/components/seo"
// import CtaBand from "@/components/sections/cta-band"
import { uiFor } from "@/lib/i18n"
import { useLang } from "@/lib/use-lang"

export default function BlogPage() {
  const lang = useLang()
  const ui = uiFor(lang)
  const page = pageOrDefault("blog-index")
  const t = tr(page.translations, lang)

  return (
    <>
      <Seo
        title={t.seoTitle ?? `${t.title} — OnixByte`}
        description={t.seoDescription ?? t.description}
        path="/blog"
        lang={lang}
      />
      <PageHeader eyebrow={ui.nav.blog} title={t.title} description={t.description} />

      <section className="shell py-16">
        {posts.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-3">
            {posts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        ) : (
          <p className="text-(--fg-2)">{ui.empty}</p>
        )}

        {t.bodyHtml ? (
          <div className="mt-16 max-w-3xl">
            <Prose html={t.bodyHtml} />
          </div>
        ) : null}
      </section>

      {/*<CtaBand tinted />*/}
    </>
  )
}
