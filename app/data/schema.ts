import { GAME_VERSION, RELEASE_PAGE } from '~/data/downloads'
import { SITE } from '~/data/site'

/** The game itself, for search engines. True facts only: no ratings, no release date. */
export function gameSchema(screenshots: string[]) {
  return {
    '@type': ['VideoGame', 'SoftwareApplication'],
    '@id': `${SITE.url}/#game`,
    'name': SITE.name,
    'url': SITE.url,
    'description': SITE.description,
    'genre': ['Roguelite', 'Turn-based', 'Dungeon crawler'],
    'playMode': 'https://schema.org/SinglePlayer',
    'applicationCategory': 'GameApplication',
    'operatingSystem': 'Windows, macOS, Linux',
    'gamePlatform': ['Windows', 'macOS', 'Linux'],
    'softwareVersion': GAME_VERSION,
    'creativeWorkStatus': 'In development',
    'downloadUrl': RELEASE_PAGE,
    'installUrl': `${SITE.url}/download`,
    'image': [...screenshots, '/icon-512.png'].map(path => `${SITE.url}${path}`),
    'screenshot': screenshots.map(path => `${SITE.url}${path}`),
    'isAccessibleForFree': true,
    'offers': { '@type': 'Offer', 'price': 0, 'priceCurrency': 'USD' },
    'publisher': { '@id': `${SITE.url}/#identity` },
  }
}
