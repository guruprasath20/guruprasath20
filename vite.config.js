import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Served from https://guruprasath20.github.io/guruprasath20/
export default defineConfig({
  plugins: [react()],
  base: '/guruprasath20/',
})
