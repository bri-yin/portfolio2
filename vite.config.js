import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Use BASE_URL to make Vite assets work on GitHub Pages project sites.
// The GitHub Actions workflow sets BASE_URL to '/<repo-name>/'.
export default defineConfig({
  plugins: [react()],
  base: process.env.BASE_URL || '/',
})
