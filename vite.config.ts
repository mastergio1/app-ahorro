import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { NOMBRE_APP } from './src/config'

// El nombre de la app vive solo en src/config.ts; aquí se inyecta en index.html.
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'nombre-app-html',
      transformIndexHtml: (html) => html.replaceAll('%NOMBRE_APP%', NOMBRE_APP),
    },
  ],
})
