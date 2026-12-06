import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // Served from https://<user>.github.io/Dabbleskin/ on GitHub Pages.
  base: '/Dabbleskin/',
  plugins: [react(), tailwindcss()],
})
