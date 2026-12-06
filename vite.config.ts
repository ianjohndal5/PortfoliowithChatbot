import fs from 'node:fs'
import path from 'node:path'
import { defineConfig, type Plugin, type ResolvedConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const siteUrl = 'https://ianjohndal.onrender.com'

/** Client-side routes that get their own HTML file, with their own title and description. */
const routePages = [
  {
    path: 'games',
    title: 'Games, mods and experiments · Ian John Dal',
    description: 'Terraria mods, Godot game prototypes and a 3D scanning experiment by Ian John Dal.',
  },
]

/**
 * Copies the built index.html to <route>/index.html for each route above, so
 * a static host serves /games directly (no rewrite rule needed) and link
 * previews show that page's title.
 */
function routeHtmlPages(): Plugin {
  let config: ResolvedConfig
  return {
    name: 'route-html-pages',
    apply: 'build',
    configResolved(resolved) {
      config = resolved
    },
    writeBundle() {
      const outDir = path.resolve(config.root, config.build.outDir)
      const html = fs.readFileSync(path.join(outDir, 'index.html'), 'utf8')

      for (const route of routePages) {
        const url = `${siteUrl}/${route.path}`
        let page = html
        const replace = (pattern: RegExp, value: string) => {
          if (!pattern.test(page)) throw new Error(`route-html-pages: ${pattern} not found in index.html`)
          page = page.replace(pattern, (_, start: string) => `${start}${value}`)
        }
        replace(/(<title>)[^<]*/, route.title)
        replace(/(name="description"\s+content=")[^"]*/, route.description)
        replace(/(property="og:title"\s+content=")[^"]*/, route.title)
        replace(/(property="og:description"\s+content=")[^"]*/, route.description)
        replace(/(property="og:url"\s+content=")[^"]*/, url)
        replace(/(rel="canonical"\s+href=")[^"]*/, url)

        const dir = path.join(outDir, route.path)
        fs.mkdirSync(dir, { recursive: true })
        fs.writeFileSync(path.join(dir, 'index.html'), page)
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react({
      babel: {
        plugins: [['babel-plugin-react-compiler']],
      },
    }),
    tailwindcss(),
    routeHtmlPages(),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
