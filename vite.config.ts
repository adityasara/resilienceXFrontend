import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const configDir = path.dirname(fileURLToPath(import.meta.url))
const parentDir = path.resolve(configDir, '..')

const envFiles = ['.env', '.env.local', '.env.production', '.env.production.local']
const hasLocalEnvFile = envFiles.some((file) => fs.existsSync(path.resolve(configDir, file)))
const hasParentEnvFile = envFiles.some((file) => fs.existsSync(path.resolve(parentDir, file)))

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  ...(!hasLocalEnvFile && hasParentEnvFile ? { envDir: parentDir } : {}),
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:5123',
        changeOrigin: true,
        secure: false,
      },
    },
  },
})

