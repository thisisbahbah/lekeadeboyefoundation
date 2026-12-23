import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'
import '@fontsource-variable/dm-sans/wght.css'
import '@fontsource/cormorant-garamond/latin-400.css'
import '@fontsource/cormorant-garamond/latin-600.css'
import '@fontsource/cormorant-garamond/latin-700.css'
import '@fontsource/cormorant-garamond/latin-400-italic.css'
import '@fontsource/cormorant-sc/latin-600.css'
import '../styles.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { L } from '@/components/ui'
import { SITE_URL } from '@/lib/seo'
import { EMAIL } from '@/data/site'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'Leke Adeboye Foundation | Empowering Youth. Restoring Hope.' },
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: 'Leke Adeboye Foundation' },
      { property: 'og:locale', content: 'en_NG' },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'theme-color', content: '#0A1929' },
    ],
    links: [
      { rel: 'icon', href: '/favicon.ico' },
      { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
    ],
    scripts: [
      {
        type: 'application/ld+json',
        children: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'NGO',
          name: 'Leke Adeboye Foundation',
          alternateName: 'LAF',
          description: 'Faith-driven nonprofit empowering youth, restoring hope, and building sustainable communities.',
          url: SITE_URL,
          logo: `${SITE_URL}/assets/laf-logo.png`,
          email: EMAIL,
          foundingDate: '2021',
          areaServed: 'Lagos, Nigeria',
          sameAs: ['https://instagram.com/lekeadeboyefoundation', 'https://facebook.com/lekeadeboyefoundation'],
          contactPoint: { '@type': 'ContactPoint', telephone: '+2347062594160', contactType: 'General Inquiry' },
        }),
      },
    ],
  }),
  shellComponent: RootDocument,
  notFoundComponent: NotFound,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
        <noscript><style>{'.reveal{opacity:1;transform:none}'}</style></noscript>
      </head>
      <body>
        <a href="#main" className="skip-link">Skip to content</a>
        <Header />
        <main id="main" tabIndex={-1} className="outline-none">{children}</main>
        <Footer />
        <Scripts />
      </body>
    </html>
  )
}

function NotFound() {
  return (
    <section className="pt-44 pb-32 text-center px-4" style={{ background: 'var(--laf-navy)' }}>
      <h1 className="font-display text-5xl lg:text-6xl font-semibold text-white mb-4">We could not find that page.</h1>
      <p className="text-white/75 mb-10">The link may be old, or the page may have moved.</p>
      <div className="flex flex-wrap justify-center gap-4">
        <L href="/" className="btn btn-gold">Go to the homepage</L>
        <L href="/contact" className="btn btn-outline">Contact us</L>
      </div>
    </section>
  )
}
