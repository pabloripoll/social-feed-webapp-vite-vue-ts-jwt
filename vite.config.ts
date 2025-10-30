import { defineConfig, loadEnv } from 'vite'
import type { UserConfigExport, ConfigEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path'

export default ({ mode }: ConfigEnv): UserConfigExport => {
  // Load env file based on `mode` in the current process cwd.
  // Set the third parameter to '' to load all env vars, not just VITE_*
  const env = loadEnv(mode, process.cwd(), '')

  return defineConfig({
    plugins: [vue()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src')
      }
    },
    server: {
      host: true,
      port: parseInt(env.VITE_PORT ?? '') || 3000,
    },
  })
}
