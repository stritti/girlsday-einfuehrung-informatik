import { resolve } from 'node:path'
import { defineConfig } from 'vite'

const page = (name) => resolve(import.meta.dirname, 'src', `${name}.html`)

export default defineConfig({
  root: 'src',
  base: './',
  server: { port: 3000 },
  build: {
    outDir: '../dist',
    emptyOutDir: true,
    rolldownOptions: {
      input: [page('index'), page('develop'), page('projekte')]
    }
  }
})
