import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/',
  build: {
    // Vite 4's default target, kept so browser support doesn't change with Vite 7.
    target: ['es2020', 'edge88', 'firefox78', 'chrome87', 'safari14'],
  },
})
