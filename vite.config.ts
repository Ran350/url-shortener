import build from '@hono/vite-build/cloudflare-pages'
import devServer from '@hono/vite-dev-server'
import adapter from '@hono/vite-dev-server/cloudflare'
import { defineConfig } from 'vite'

const entry = 'src/index.ts'

export default defineConfig({
  plugins: [
    build({ entry }),
    devServer({
      adapter,
      entry
    })
  ]
})
