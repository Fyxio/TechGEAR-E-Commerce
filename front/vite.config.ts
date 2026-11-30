/// <reference types="vitest/config" />
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  test: {
    // jsdom simule un navigateur (localStorage, window...) pour les tests
    environment: 'jsdom',
    // Uniquement les tests unitaires : les tests E2E (e2e/) sont lancés par Playwright
    include: ['tests/**/*.test.ts'],
  },
})
