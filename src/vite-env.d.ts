/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_GROUPS_ENDPOINT: string
  readonly VITE_PRODUCTS_ENDPOINT: string
  readonly VITE_CREATE_ORDER_ENDPOINT: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
