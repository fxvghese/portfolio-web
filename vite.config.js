import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Use the repo name as the base path when deploying to GitHub Pages.
// Replace "/portfolio-web/" if your GitHub repo uses a different name.
export default defineConfig({
  base: '/portfolio-web/',
  plugins: [react()],
})
