import { fileURLToPath, URL } from 'node:url'

import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    host: '0.0.0.0',
    allowedHosts: [
      'dev.ssarchive.site',
      'localhost',
      '.ssarchive.site', // 와일드카드로 모든 서브도메인 허용
      'k13e102.p.ssafy.io',
    ],
  },
})
