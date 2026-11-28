import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// base './' keeps asset paths relative so the build works on GitHub Pages
// (user site or project site) without extra configuration.
// The 3D scene is lazy-imported, so three.js lands in its own chunk.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  build: { chunkSizeWarningLimit: 1500 },
})
