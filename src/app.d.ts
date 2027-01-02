/// <reference types="vite/client" />

declare global {
  namespace App {}
  const __APP_VERSION__: string

  interface ImportMetaEnv {
    readonly VITE_MOKU_RELEASE_LABEL?: string
  }
}
export {}