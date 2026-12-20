import { readFileSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Only publish verified portfolio assets (keeps bundle minimal and excludes legacy files).
const publishedAssets = [
  'monogram.svg',
  'assets/profile.jpeg',
  'cv/Abiyyu-Abdiffatir-Al-Majid.pdf',
  'certification/IBM Cloud Essentials.png',
  'certification/JavaScript Essentials 2.png',
]

export default defineConfig({
  build: { copyPublicDir: false },
  plugins: [react(), tailwindcss(), {
    name: 'portfolio-public-assets',
    apply: 'build',
    generateBundle() {
      for (const fileName of publishedAssets) {
        const source = readFileSync(new URL('./public/' + fileName, import.meta.url))
        this.emitFile({ type: 'asset', fileName, source })
      }
    },
  }],
  css: {
    postcss: {
      plugins: [],
    },
  },
})
