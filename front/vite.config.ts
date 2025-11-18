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
    port: 5173,
    strictPort: false,
    // 개발 환경에서 허용할 호스트 목록
    allowedHosts: [
      'dev.ssarchive.site',
      'localhost',
      '127.0.0.1',
      '.ssarchive.site', // 와일드카드로 모든 서브도메인 허용
      'k13e102.p.ssafy.io',
    ],
    hmr: {
      clientPort: 443,
      protocol: 'wss',
      host: 'dev.ssarchive.site',
    },
    cors: true,
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          // React 에코시스템을 별도 청크로 분리
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
          // 시각화 라이브러리를 별도 청크로 분리
          visualization: ['d3', 'react-force-graph-2d'],
          // 아이콘 라이브러리를 별도 청크로 분리
          icons: ['react-icons', 'lucide-react'],
          // 상태 관리 & 애니메이션
          'ui-utils': ['zustand', 'framer-motion'],
          // 트리 컴포넌트
          'tree-vendor': ['react-arborist'],
        },
      },
    },
    chunkSizeWarningLimit: 600,
  },
})
