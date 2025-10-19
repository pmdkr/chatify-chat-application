import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(), // <-- keep this clean
    tailwindcss(), // <-- tailwind as a separate Vite plugin
  ],
})
