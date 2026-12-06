/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_FLOWISE_API_HOST?: string
  readonly VITE_FLOWISE_CHATFLOW_ID?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
