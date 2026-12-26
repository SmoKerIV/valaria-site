// Runs after `nuxt generate`. Drops build leftovers, works out the content security policy from the
// pages themselves, and compresses the text files so nginx can send them as they are.
import { createHash } from 'node:crypto'
import { existsSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { extname, join } from 'node:path'
import process from 'node:process'
import { constants, gzipSync } from 'node:zlib'

const OUT = '.output/public'
const HEADERS = '.output/headers.conf'

// Nuxt's empty app shell, and fonts that only the sharing cards used.
for (const name of ['200.html', '_og-static-fonts', '_nuxt/fonts'])
  rmSync(join(OUT, name), { recursive: true, force: true })

const files = readdirSync(OUT, { recursive: true, withFileTypes: true })
  .filter(entry => entry.isFile())
  .map(entry => join(entry.parentPath, entry.name))

const maps = files.filter(file => file.endsWith('.map'))
if (maps.length)
  throw new Error(`Source maps in the output: ${maps.join(', ')}`)

const pages = files.filter(file => file.endsWith('.html'))
for (const name of [
  'index',
  'enemies',
  'scoreboard',
  'download',
  'privacy',
  'terms',
  'credits',
  '404',
]) {
  if (!existsSync(join(OUT, `${name}.html`)))
    throw new Error(`${name}.html is missing`)
}

const sha = text => `'sha256-${createHash('sha256').update(text).digest('base64')}'`
const scripts = new Set()
const styles = new Set()
for (const page of pages) {
  // The table leaves empty style attributes, which do nothing except trip the policy. The cards' font
  // is registered on the pages too, which never use it.
  const html = readFileSync(page, 'utf8')
    .replaceAll(' style=""', '')
    // Every page is complete without its scripts, so its picture and font go first.
    .replaceAll(/<(?:link rel="modulepreload"|script type="module")(?![^>]*fetchpriority)/g, '$& fetchpriority="low"')
    .replaceAll(/@font-face\s*\{[^}]*Valaria Card[^}]*\}/g, '')
  writeFileSync(page, html)
  for (const [, attributes, body] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)) {
    // JSON is data, not code: browsers never run it, so the policy doesn't apply to it.
    if (body && !/\bsrc=|type="application\/(?:ld\+)?json"/.test(attributes))
      scripts.add(sha(body))
  }
  for (const [, body] of html.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/g))
    styles.add(sha(body))
  if (/_nuxt\/fonts\/|Valaria Card/.test(html))
    throw new Error(`${page} still asks for the sharing cards' font`)
  if (/<[^>]+\son[a-z]+="/.test(html))
    throw new Error(`Inline event handler in ${page}`)
  if (/<[^>]+\sstyle="/.test(html))
    throw new Error(`Inline style attribute in ${page}: the policy would block it`)
}

const policy = [
  'default-src \'none\'',
  `script-src 'self' ${[...scripts].sort().join(' ')}`,
  `style-src 'self' ${[...styles].sort().join(' ')}`,
  'img-src \'self\'',
  'font-src \'self\'',
  'connect-src \'self\'',
  'manifest-src \'self\'',
  'object-src \'none\'',
  'base-uri \'none\'',
  'form-action \'none\'',
  'frame-ancestors \'none\'',
  'upgrade-insecure-requests',
].join('; ')

const headers = {
  'Content-Security-Policy': policy,
  'Strict-Transport-Security': 'max-age=31536000',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'accelerometer=(), camera=(), display-capture=(), geolocation=(), gyroscope=(), magnetometer=(), microphone=(), midi=(), payment=(), usb=()',
  'Cross-Origin-Opener-Policy': 'same-origin',
}
writeFileSync(HEADERS, `# Written by scripts/finish.mjs for this build. The hashes belong to its pages.\n${
  Object.entries(headers).map(([name, value]) => `add_header ${name} "${value}" always;\n`).join('')}`)

const TEXT = new Set([
  '.html',
  '.js',
  '.css',
  '.svg',
  '.xml',
  '.txt',
  '.json',
  '.webmanifest',
  '.ico',
])
let packed = 0
for (const file of files) {
  if (!TEXT.has(extname(file)))
    continue
  const raw = readFileSync(file)
  const gzip = gzipSync(raw, { level: constants.Z_BEST_COMPRESSION })
  if (raw.length > 1000 && gzip.length < raw.length) {
    writeFileSync(`${file}.gz`, gzip)
    packed++
  }
}

process.stdout.write(`${pages.length} pages, ${scripts.size} script and ${styles.size} style hashes, ${packed} files compressed, headers in ${HEADERS}\n`)
