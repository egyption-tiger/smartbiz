/// <reference types="vite/client" />

// بنعرّف شكل المتغيرات اللي في .env.local
// عشان TypeScript يديك autocomplete وينبّهك لو كتبت اسم غلط
interface ImportMetaEnv {
  readonly VITE_SUPABASE_URL: string
  readonly VITE_SUPABASE_PUBLISHABLE_KEY: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}