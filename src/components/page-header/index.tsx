import { Heading } from "@astryxdesign/core/Heading"
import { Text } from "@astryxdesign/core/Text"
import type { ReactNode } from "react"

interface PageHeaderProps {
  eyebrow?: string
  title: string
  description?: string | null
  children?: ReactNode
}

export default function PageHeader({ eyebrow, title, description, children }: PageHeaderProps) {
  return (
    <header className="border-b border-(--divider) bg-(--bg-soft)">
      <div className="shell py-14 md:py-20">
        {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
        <Heading
          level={1}
          className="mt-3 max-w-4xl text-4xl font-semibold tracking-tight md:text-5xl">
          {title}
        </Heading>
        {description ? (
          <Text
            as="p"
            display="block"
            type="large"
            color="secondary"
            className="mt-5 max-w-2xl leading-relaxed">
            {description}
          </Text>
        ) : null}
        {children}
      </div>
    </header>
  )
}
