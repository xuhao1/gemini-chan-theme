// Host half: serves the shared artwork and stylesheets. Works over HTTP and Electron's in-process reads.
import { readFile, realpath } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

export const name = 'hajimi-theme'

const here = dirname(await realpath(fileURLToPath(import.meta.url)))
const atlas = join(here, '..', 'assets', 'atlas')
const image = 'image/webp'
const css = 'text/css; charset=utf-8'

// An explicit list: nothing outside the theme can be requested.
const files = {
  'dark.webp': [atlas, image],
  'light.webp': [atlas, image],
  'avatar-gemini.webp': [atlas, image],
  'avatar-claude.webp': [atlas, image],
  'avatar-gpt.webp': [atlas, image],
  'avatar-deepseek.webp': [atlas, image],
  'cast.json': [atlas, 'application/json; charset=utf-8'],
  'theme.css': [here, css],
  'cast.generated.css': [here, css],
}

const PREFIX = '/hajimi/'
const boot =
  'body{background-color:#f1f5fc;--dsh-boot-bg:#f1f5fc}body[data-ds-dark-theme]{background-color:#0e1020;--dsh-boot-bg:#0e1020}'

export function apply(ctx) {
  ctx.on('webserver/index-inject', (table) => {
    table.push({ kind: 'style', text: boot })
  })
  ctx.inject(['webServer'], (scope) => {
    scope.effect(
      () =>
        scope.webServer.register({
          kind: 'prefix',
          path: '/hajimi',
          auth: 'none',
          async resource(request) {
            const { pathname } = new URL(request.url)
            const file = pathname.startsWith(PREFIX) ? pathname.slice(PREFIX.length) : ''
            if (!Object.hasOwn(files, file)) return new Response('Not Found', { status: 404 })
            const [folder, type] = files[file]
            return new Response(await readFile(join(folder, file)), {
              headers: { 'content-type': type, 'cache-control': 'no-cache' },
            })
          },
        }),
      'hajimi-theme: artwork',
    )
  })
}
