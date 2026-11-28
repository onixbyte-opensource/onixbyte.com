import { defineTheme } from "@astryxdesign/core/theme"
import { neutralTheme } from "@astryxdesign/theme-neutral/built"

/**
 * Brand theme: the neutral Astryx theme with the OnixByte teal accent.
 * Build the static CSS with `pnpm exec astryx theme build src/themes/onixbyte.ts`.
 */
export const onixbyteTheme = defineTheme({
  name: "onixbyte",
  extends: neutralTheme,
  tokens: {
    "--color-accent": ["#0f766e", "#2dd4bf"],
    "--color-accent-muted": ["rgba(15, 118, 110, 0.14)", "rgba(45, 212, 191, 0.18)"],
    "--color-on-accent": ["#ffffff", "#06201c"],
    "--color-text-accent": ["#0f766e", "#5eead4"],
    "--color-icon-accent": ["#0f766e", "#2dd4bf"],
  },
})

export default onixbyteTheme
