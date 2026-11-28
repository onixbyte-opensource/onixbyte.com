export interface ImportMetaEnv {
  readonly SITE_TARGET: "com" | "cn"
  /** Public endpoint of the contact notification service. */
  readonly VITE_CONTACT_ENDPOINT?: string
}

export interface ImportMeta {
  readonly env: ImportMetaEnv
}
