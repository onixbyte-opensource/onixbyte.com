import { fileURLToPath, URL } from "node:url"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"
import { defineConfig } from "vite"

/**
 * `SITE_TARGET` decides which domain a build targets: `.com` leads with
 * English, `.cn` leads with Chinese and carries the filing numbers. It is
 * injected at build time so the other target's markup never reaches the
 * bundle.
 */
const target = process.env.SITE_TARGET === "cn" ? "cn" : "com"

export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: "/",
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  define: {
    "import.meta.env.SITE_TARGET": JSON.stringify(target),
  },
})
