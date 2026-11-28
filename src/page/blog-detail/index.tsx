import { Badge } from "@astryxdesign/core/Badge"
import { Link, useParams } from "react-router-dom"
import { getPost, tr } from "@/content"
import NotFoundContent from "@/components/not-found-content"
import Prose from "@/components/prose"
import Seo from "@/components/seo"
// import CtaBand from "@/components/sections/cta-band"
import { formatDate } from "@/lib/format"
import { uiFor } from "@/lib/i18n"
import { localePath } from "@/lib/site"
import { useLang } from "@/lib/use-lang"

export default function BlogDetailPage() {
  const lang = useLang()
  const ui = uiFor(lang)
  const { slug } = useParams()
  const post = slug ? getPost(slug) : undefined

  if (!post || !slug) return <NotFoundContent />

  const t = tr(post.translations, lang)
  const category = (ui.categories as Record<string, string>)[post.category] ?? post.category

  return (
    <>
      <Seo
        title={t.seoTitle ?? `${t.title} — OnixByte`}
        description={t.seoDescription ?? t.excerpt}
        path={`/blog/${slug}`}
        lang={lang}
        type="article"
      />

      <article className="shell-narrow py-14 md:py-20">
        <Link
          to={localePath(lang, "/blog")}
          className="text-sm text-(--fg-2) no-underline hover:text-(--fg)">
          ← {ui.allPosts}
        </Link>

        <div className="mt-8 flex flex-wrap items-center gap-3 text-sm text-(--fg-3)">
          <Badge label={category} />
          <time dateTime={post.publishedAt}>{formatDate(post.publishedAt, lang)}</time>
          {post.authorName ? <span>· {post.authorName}</span> : null}
        </div>

        <h1 className="mt-4 text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
          {t.title}
        </h1>
        {t.excerpt ? (
          <p className="mt-5 text-lg leading-relaxed text-(--fg-2)">{t.excerpt}</p>
        ) : null}

        <div className="mt-10 border-t border-(--divider) pt-10">
          <Prose html={t.bodyHtml} />
        </div>

        {post.tags.length > 0 ? (
          <div className="mt-10 flex flex-wrap items-center gap-2 border-t border-(--divider) pt-8">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-(--fg-3)">
              {ui.topics}
            </span>
            {post.tags.map((tag, index) => (
              <Badge key={`${tag}-${index}`} label={tag} />
            ))}
          </div>
        ) : null}
      </article>

      {/*<CtaBand tinted />*/}
    </>
  )
}
