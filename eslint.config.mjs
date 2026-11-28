import js from "@eslint/js"
import globals from "globals"
import ts from "typescript-eslint"

export default [
  {
    ignores: [
      "dist/",
      ".ssr/",
      ".react-router/",
      "node_modules/",
      "legacy/",
      "build/",
      "doc_build/",
      "src/themes/generated/",
    ],
  },
  {
    files: ["src/**/*.{ts,tsx}"],
    languageOptions: { globals: globals.browser },
  },
  {
    files: ["vite.config.ts"],
    languageOptions: { globals: { ...globals.browser, ...globals.node } },
  },
  {
    files: ["scripts/**/*.mjs", "directus/**/*.mjs", "services/**/*.mjs", "*.mjs"],
    languageOptions: { globals: globals.node },
  },
  js.configs.recommended,
  ...ts.configs.recommended,
]
