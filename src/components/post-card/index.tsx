import { Badge } from "@astryxdesign/core/Badge"
import { Card } from "@astryxdesign/core/Card"
import { Link } from "react-router-dom"
import { tr } from "@/content"
import type { Post } from "@/content/types"
import { formatDate } from "@/lib/format"
import { uiFor } from "@/lib/i18n"
import { localePath } from "@/lib/site"
import { useLang } from "@/lib/use-lang"

export default function PostCard({ post }: { post: Post }) {
  const lang = useLang()
  const ui = uiFor(lang)
  const t = tr(post.translations, lang)
  const category = (ui.categories as Record<string, string>)[post.category] ?? post.category

  return (
    <Link to={localePath(lang, `/blog/${post.slug}`)} className="block no-underline">
      <Card padding={6} className="flex h-full flex-col">
        <div className="flex flex-wrap items-center gap-3 text-xs text-(--fg-3)">
          <Badge label={category} />
          <time dateTime={post.publishedAt}>{formatDate(post.publishedAt, lang)}</time>
        </div>
        <h3 className="mt-4 text-xl font-semibold tracking-tight text-(--fg)">{t.title}</h3>
        {t.excerpt ? (
          <p className="mt-2 flex-1 text-sm leading-relaxed text-(--fg-2)">{t.excerpt}</p>
        ) : null}
        <span className="mt-5 text-sm font-medium text-(--brand)">{ui.readMore} →</span>
      </Card>
    </Link>
  )
}
