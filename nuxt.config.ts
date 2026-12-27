import { execFileSync } from 'node:child_process'
import process from 'node:process'
import { SITE } from './app/data/site'

/** The day a page's own files last changed, for the sitemap. */
function lastChange(...files: string[]) {
  return execFileSync('git', [
    'log',
    '-1',
    '--format=%cI',
    '--',
    ...files,
  ], { encoding: 'utf8' }).trim() || undefined
}

const SITEMAP_PAGES = {
  '/': [
    'app/pages/index.vue',
    'app/components/HeroCamp.vue',
    'app/components/PartyFour.vue',
    'app/components/TurningRoom.vue',
    'app/data/party.ts',
  ],
  '/enemies': ['app/pages/enemies.vue', 'app/data/enemies.ts'],
  '/scoreboard': ['app/pages/scoreboard.vue', 'app/components/ScoreTable.vue'],
  '/download': ['app/pages/download.vue', 'app/data/downloads.ts'],
  '/privacy': ['app/pages/privacy.vue'],
  '/terms': ['app/pages/terms.vue'],
  '/credits': ['app/pages/credits.vue'],
}

const scoreboardPath = process.env.NUXT_PUBLIC_SCOREBOARD_URL

// https://nuxt.com/docs/4.x/api/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  devtools: { enabled: false },
  devServer: { port: 8970 },

  modules: [
    '@nuxt/ui',
    '@nuxt/fonts',
    '@nuxtjs/robots',
    '@nuxtjs/sitemap',
    'nuxt-schema-org',
    'nuxt-og-image',
  ],

  imports: { autoImport: false },
  components: { dirs: [] },

  css: ['~/assets/css/main.css'],

  runtimeConfig: {
    public: {
      // Both come from .env (see .env.example) and are written into the generated pages.
      scoreboardUrl: '',
      scoreboardBody: {},
    },
  },

  app: {
    head: {
      htmlAttrs: { lang: 'en', class: 'dark' },
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' },
        { name: 'color-scheme', content: 'dark' },
        { name: 'theme-color', content: SITE.themeColor },
      ],
      link: [
        { rel: 'icon', href: '/favicon.ico', sizes: '48x48' },
        {
          rel: 'icon',
          href: '/favicon.svg',
          sizes: 'any',
          type: 'image/svg+xml',
        },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
        { rel: 'manifest', href: '/site.webmanifest' },
      ],
      script: [
        // Visitor stats: our own Umami, without cookies. data-domains keeps local visits out.
        {
          'src': '/stats/t.js',
          'defer': true,
          'data-website-id': '61031dc6-e198-480b-90b5-401e8ec9c689',
          'data-domains': new URL(SITE.url).hostname,
        },
      ],
    },
  },

  // Files, not a server: every page is written at build time and nothing is fetched while rendering.
  // prerenderErrorPages writes error.vue to 404.html, which nginx serves for every missing address.
  experimental: { payloadExtraction: false, prerenderErrorPages: true },
  nitro: {
    imports: false,
    prerender: {
      crawlLinks: true,
      autoSubfolderIndex: false,
      failOnError: true,
      routes: ['/'],
    },
  },
  sourcemap: false,
  vite: {
    // Sprites stay files, so the content security policy needs no data: images.
    build: { assetsInlineLimit: 0 },
  },

  ui: {
    colorMode: false,
    theme: {
      colors: ['primary'],
    },
    experimental: { componentDetection: true },
  },
  // Inline SVG instead of a CSS mask, bundled, never fetched.
  icon: {
    mode: 'svg',
    provider: 'none',
    clientBundle: { scan: true },
  },
  // The site's own faces are in main.css. This module only hands a small cut of one to the sharing cards.
  fonts: {
    providers: {
      google: false,
      googleicons: false,
      bunny: false,
      fontshare: false,
      fontsource: false,
      adobe: false,
      npm: false,
    },
    local: {
      dirs: ['app/assets/og'],
    },
    families: [
      {
        name: 'Valaria Card',
        provider: 'local',
        weights: [400],
        styles: ['normal'],
        global: true,
        preload: false,
      },
    ],
  },

  site: {
    url: SITE.url,
    name: SITE.name,
    description: SITE.description,
    defaultLocale: 'en',
    trailingSlash: false,
  },
  robots: {
    credits: false,
    disallow: ['/get/'],
  },
  sitemap: {
    zeroRuntime: true,
    credits: false,
    excludeAppSources: true,
    discoverImages: false,
    urls: Object.entries(SITEMAP_PAGES).map(([loc, files]) => ({
      loc,
      lastmod: lastChange(...files),
    })),
  },
  schemaOrg: {
    identity: {
      type: 'Organization',
      name: SITE.name,
      url: SITE.url,
      logo: '/icon-512.png',
    },
  },
  ogImage: {
    zeroRuntime: true,
    defaults: { width: 1200, height: 630, emojis: false },
  },

  $development: {
    // Made-up runs at the address from .env, so the scoreboard works without a real one.
    serverHandlers: scoreboardPath
      ? [
          { route: scoreboardPath, handler: '~~/dev/scoreboard.ts' },
        ]
      : [],
  },

  hooks: {
    'build:manifest': function (manifest) {
      // By default every asset of every page is prefetched, all eight views of the room included.
      for (const entry of Object.values(manifest))
        entry.prefetch = false
    },
    'build:before': function () {
      if (process.env.NODE_ENV === 'production' && !scoreboardPath)
        throw new Error('NUXT_PUBLIC_SCOREBOARD_URL is not set. Copy .env.example to .env and fill it in.')
    },
  },
})
