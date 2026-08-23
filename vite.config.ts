/// <reference types="vitest" />
import path from "path"
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  root: 'apps/web',
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./apps/web/src"),
    },
  },
  // @ts-expect-error test is injected by vitest
  test: {
    environment: 'jsdom',
    setupFiles: ['./apps/web/src/setupTests.ts'],
    globals: true,
  },
})
