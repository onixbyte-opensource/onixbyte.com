import { Heading } from "@astryxdesign/core/Heading"
import { Text } from "@astryxdesign/core/Text"
import type { ReactNode } from "react"

interface SectionBandProps {
  id?: string
  title?: string | null
  subtitle?: string | null
  tinted?: boolean
  children: ReactNode
}

export default function SectionBand({ id, title, subtitle, tinted, children }: SectionBandProps) {
  return (
    <section id={id} className={`section${tinted ? " section-tinted" : ""}`}>
      <div className="shell">
        {title || subtitle ? (
          <header className="mb-12 text-center">
            {title ? (
              <Heading level={2} className="text-3xl font-semibold tracking-tight md:text-4xl">
                {title}
              </Heading>
            ) : null}
            {subtitle ? (
              <Text
                as="p"
                display="block"
                type="large"
                color="secondary"
                className="mx-auto mt-4 max-w-2xl">
                {subtitle}
              </Text>
            ) : null}
          </header>
        ) : null}
        {children}
      </div>
    </section>
  )
}
