// defineConfig: دالة بتساعد TypeScript يفهم شكل الإعدادات ويديك autocomplete
import { defineConfig } from 'vite'
// plugin بيخلّي Vite يفهم React (JSX وتحديث الصفحة السريع HMR)
import react from '@vitejs/plugin-react'
// plugin رسمي من Tailwind v4 بيشتغل مع Vite مباشرة
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // الـ plugins هي الإضافات اللي Vite بيشغّلها وقت البناء
  plugins: [
    react(),       // دعم React
    tailwindcss(), // دعم Tailwind (من غير PostCSS ولا tailwind.config.js)
  ],
})