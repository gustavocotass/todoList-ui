import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Proxies /todos to the Go API so the browser never hits a cross-origin
// request during dev — keeps the API free of CORS handling.
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/todos': 'http://localhost:8080',
    },
  },
})
