/** Facts about the site, used by nuxt.config.ts and the pages. */
export const SITE = {
  url: 'https://valaria.bakeralazzawi.com',
  name: 'Valaria',
  description: 'Valaria is a hard, turn-based dungeon roguelite. Take a party of four down three floors to the Crypt Warden.',
  themeColor: '#0a0a0a',
} as const

export const NAV = [
  { label: 'Home', to: '/' },
  { label: 'Enemies', to: '/enemies' },
  { label: 'Scoreboard', to: '/scoreboard' },
] as const

export const FOOTER_NAV = [
  { label: 'Privacy', to: '/privacy' },
  { label: 'Terms', to: '/terms' },
  { label: 'Credits', to: '/credits' },
] as const

/** Where people can write to the developer. */
export const CONTACT = { label: 'bakeralazzawi.com', url: 'https://bakeralazzawi.com' } as const
