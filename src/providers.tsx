import type { ReactNode } from "react"
import { LinkProvider } from "@astryxdesign/core/Link"
import { Theme } from "@astryxdesign/core/theme"
import AppLink from "@/components/app-link"
import { onixbyteTheme } from "@/themes/generated/onixbyte"

export default function Providers({ children }: { children: ReactNode }) {
  return (
    <Theme theme={onixbyteTheme}>
      <LinkProvider component={AppLink}>{children}</LinkProvider>
    </Theme>
  )
}
