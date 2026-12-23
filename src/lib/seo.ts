export const SITE_URL = 'https://www.lekeadeboyefoundation.org'

/** Per-page title, description, social card and canonical link. */
export function seo({ title, description, path, image = '/assets/og-default.jpg' }: {
  title: string
  description: string
  path: string
  image?: string
}) {
  const url = SITE_URL + path
  const img = SITE_URL + image
  return {
    meta: [
      { title },
      { name: 'description', content: description },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:url', content: url },
      { property: 'og:image', content: img },
      { name: 'twitter:title', content: title },
      { name: 'twitter:description', content: description },
      { name: 'twitter:image', content: img },
    ],
    links: [{ rel: 'canonical', href: url }],
  }
}
