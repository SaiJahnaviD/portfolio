import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' makes the built site work from any GitHub Pages address
// (https://<user>.github.io/ or https://<user>.github.io/<repo>/) without edits.
export default defineConfig({
  plugins: [react()],
  base: './',
})
