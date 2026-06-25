import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const proxyTarget = env.VITE_PROXY_TARGET || env.VITE_DRUPAL_URL || 'http://localhost:8888'
  const proxySecure = env.VITE_PROXY_SECURE === 'true'

  return {
    plugins: [react()],
    server: {
      proxy: {
        '/jsonapi': {
          target: proxyTarget,
          changeOrigin: true,
          secure: proxySecure,
        },
        '/api': {
          target: proxyTarget,
          changeOrigin: true,
          secure: proxySecure,
        },
      },
    },
  }
})
