import { Button } from "@astryxdesign/core/Button"
import type { Action } from "@/content/types"
import { localizedHref } from "@/lib/site"
import { useLang } from "@/lib/use-lang"

export default function ActionLink({ action }: { action: Action }) {
  const lang = useLang()

  return (
    <Button
      label={action.text}
      variant={action.theme === "alt" ? "secondary" : "primary"}
      href={localizedHref(lang, action.link)}
    />
  )
}
