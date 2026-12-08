import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// STEP 1. 환경 구성: Tailwind CSS는 @tailwindcss/vite 플러그인으로 적용해 둠
export default defineConfig({
  plugins: [react(), tailwindcss()],
})
