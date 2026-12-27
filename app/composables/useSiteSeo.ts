import { useHead, useRoute, useSeoMeta } from '#imports'
import { defineOgImage } from '#og-image/app'
import { defineBreadcrumb, defineWebPage, useSchemaOrg } from '#schema-org/app'
import { SITE } from '~/data/site'

interface SiteSeo {
  /** Under 60 characters. */
  title: string
  /** Under 155 characters. */
  description: string
  /** Name in the breadcrumb trail. The front page has none. */
  crumb?: string
  /** The words on the sharing card. */
  card: { heading: string, scene: 'camp' | 'enemies' | 'warden' | 'party' }
  cardAlt: string
  /** The page's main picture, for search engines. */
  image?: string
}

/** Everything search engines and link previews read about one page. */
export function useSiteSeo(page: SiteSeo) {
  const path = useRoute().path.replace(/(.)\/$/, '$1')
  const url = `${SITE.url}${path}`

  useHead({
    link: [
      { rel: 'canonical', href: url },
    ],
  })
  useSeoMeta({
    title: page.title,
    description: page.description,
    ogTitle: page.title,
    ogDescription: page.description,
    ogUrl: url,
    ogType: 'website',
    ogSiteName: SITE.name,
    ogLocale: 'en_US',
    twitterCard: 'summary_large_image',
    twitterTitle: page.title,
    twitterDescription: page.description,
  })
  defineOgImage('Card.takumi', page.card, { alt: page.cardAlt })
  useSchemaOrg([
    defineWebPage({
      name: page.title,
      description: page.description,
      ...(path === '/' && {
        about: { '@id': `${SITE.url}/#game` },
      }),
      ...(page.image && {
        primaryImageOfPage: { '@type': 'ImageObject', 'url': `${SITE.url}${page.image}` },
      }),
    }),
    ...(page.crumb
      ? [
          defineBreadcrumb({
            itemListElement: [
              { name: 'Home', item: '/' },
              { name: page.crumb, item: path },
            ],
          }),
        ]
      : []),
  ])
}
