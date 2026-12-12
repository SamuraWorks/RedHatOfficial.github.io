import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'

// https://vite.dev/config/
export default defineConfig({
  base: '/',
  server: {
    host: true,
    allowedHosts: ['sb-1tkrlqzmvnrx.vercel.run', 'sb-3gln63xe9faj.vercel.run'],
  },
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] })
  ],
  build: {
    rollupOptions: {
      input: {
        main: fileURLToPath(new URL('./index.html', import.meta.url)),
        about: fileURLToPath(new URL('./about.html', import.meta.url)),
        projects: fileURLToPath(new URL('./projects.html', import.meta.url)),
        stewardships: fileURLToPath(new URL('./stewardships.html', import.meta.url)),
      },
    },
  },
})
