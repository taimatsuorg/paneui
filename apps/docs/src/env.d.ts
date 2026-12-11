interface ImportMetaEnv {
  readonly BASE_URL: string
  readonly SITE?: string
  readonly [key: string]: unknown
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
