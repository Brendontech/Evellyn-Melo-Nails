import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// base './' permite publicar em qualquer subpasta (GitHub Pages, Hostinger, Netlify, Vercel)
// Duas páginas: o site (/) e o painel da Evellyn (/painel/).
// /painel (sem barra) abria o site: redireciona para /painel/ no dev e no preview
const barraNoPainel = () => {
  const redirecionar = (req, res, next) => {
    if (req.url === '/painel' || req.url.startsWith('/painel?')) {
      res.statusCode = 301
      res.setHeader('Location', req.url.replace('/painel', '/painel/'))
      return res.end()
    }
    next()
  }
  return {
    name: 'barra-no-painel',
    configureServer(server) {
      server.middlewares.use(redirecionar)
    },
    configurePreviewServer(server) {
      server.middlewares.use(redirecionar)
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), barraNoPainel()],
  base: './',
  build: {
    rollupOptions: {
      input: {
        site: resolve(import.meta.dirname, 'index.html'),
        painel: resolve(import.meta.dirname, 'painel/index.html'),
      },
    },
  },
})
