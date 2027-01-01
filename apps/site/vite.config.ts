import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'node:path'

// GitHub Pages serves the site from a subpath: https://<user>.github.io/<repo>/
// When deploying, set DEPLOY_BASE=/<repo>/ so asset URLs and routing align.
// Locally (dev / preview) it stays at the root: '/'.
const base = process.env.DEPLOY_BASE ?? '/'

export default defineConfig({
  base,
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    host: '0.0.0.0',
    port: 5173,
    // Allow the sandbox preview host ({port}-{sandboxId}.e2b.app) and any
    // local dev host. The site is a local dev/preview tool, so this is safe.
    allowedHosts: true,
  },
  preview: {
    host: '0.0.0.0',
    port: 5173,
    allowedHosts: true,
  },
})
