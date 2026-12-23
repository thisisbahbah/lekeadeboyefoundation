import { createFileRoute } from '@tanstack/react-router'
import Gallery from '@/components/Gallery'
import { Arrow, L, PageHero } from '@/components/ui'
import { conferencePhotos, outreachPhotos } from '@/data/gallery'
import { EMAIL } from '@/data/site'
import { seo } from '@/lib/seo'

export const Route = createFileRoute('/media')({
  head: () => seo({
    title: 'Media: News, Photos and Reports | Leke Adeboye Foundation',
    description: 'News, photographs, and impact reports from the Leke Adeboye Foundation in Lagos, Nigeria.',
    path: '/media',
  }),
  component: MediaPage,
})

const news = [
  { title: 'Kingsmen and Kingsladies Conference 2026 held under the theme "Who The Crown Fits"', date: 'July 2026', tag: 'Youth', href: '/conference' },
  { title: 'Renovated RCCG Throne of Grace Maternity Centre commissioned in Ebutemetta', date: 'May 2026', tag: 'Infrastructure', href: '/#maternity' },
  { title: 'LAF launches ₦948M Youth Development Centre capital campaign', date: 'March 2026', tag: 'Capital campaign', href: '/#centre' },
  { title: 'Blood donation drive yields 250+ pints', date: 'March 2026', tag: 'Health', href: '/programs#welfare' },
  { title: 'Sogunle School renovation completed ahead of schedule', date: 'December 2025', tag: 'Education', href: '/programs#education' },
  { title: 'LAF awards 200+ JAMB scholarships to Lagos students', date: 'September 2025', tag: 'Education', href: '/programs#education' },
]

const reports = [
  { year: '2025', desc: '40,000+ lives, 150+ programmes, and six pillars of impact.' },
  { year: '2024', desc: 'The education and health pillars launch, and JAMB scholarships are introduced.' },
  { year: '2023', desc: 'Our first year as the formally registered Leke Adeboye Initiative.' },
  { year: '2022', desc: 'Grassroots origins: early food drives, prayer outreaches, and first partnerships.' },
]

// A short first look; the conference page holds the full set.
const photos = [...outreachPhotos, ...conferencePhotos.filter((_, i) => i % 4 === 0).map((p) => ({ ...p, group: 'Conference 2026' }))]

function MediaPage() {
  return (
    <>
      <PageHero crumb="Media" title="Media & Resources" intro="News, photographs, and reports from the Leke Adeboye Foundation." img="/assets/conference-2026/opening-session.webp">
        <div className="flex flex-wrap gap-3 mt-8">
          {[['News', '#news'], ['Photos', '#photos'], ['Impact reports', '#reports']].map(([l, h]) => <a key={h} href={h} className="btn btn-outline">{l}</a>)}
        </div>
      </PageHero>

      <section id="news" className="py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-4xl lg:text-5xl font-semibold mb-8" style={{ color: 'var(--laf-navy)' }}>News</h2>
          <ul>
            {news.map((n) => (
              <li key={n.title} className="border-b first:border-t" style={{ borderColor: 'var(--laf-border)' }}>
                <L href={n.href} className="group grid sm:grid-cols-[11rem_1fr_auto] gap-1 sm:gap-6 items-baseline py-6 px-2 transition-colors hover:bg-[#FAF7F0]">
                  <span className="text-sm" style={{ color: 'var(--laf-muted)' }}>{n.date}<br className="hidden sm:block" /><span className="sm:hidden">, </span><span style={{ color: 'var(--laf-gold-deep)' }}>{n.tag}</span></span>
                  <h3 className="font-display text-2xl font-semibold leading-snug" style={{ color: 'var(--laf-navy)' }}>{n.title}</h3>
                  <span className="hidden sm:block transition-transform group-hover:translate-x-1" style={{ color: 'var(--laf-gold-deep)' }}><Arrow /></span>
                </L>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="photos" className="py-20 lg:py-24" style={{ background: 'var(--laf-cream)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <h2 className="font-display text-4xl lg:text-5xl font-semibold" style={{ color: 'var(--laf-navy)' }}>Photos</h2>
            <L href="/conference#photos" className="font-semibold inline-flex items-center gap-2 hover:underline" style={{ color: 'var(--laf-gold-deep)' }}>All conference photos <Arrow /></L>
          </div>
          <Gallery photos={photos} />
        </div>
      </section>

      <section id="reports" className="py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-4xl lg:text-5xl font-semibold mb-3" style={{ color: 'var(--laf-navy)' }}>Impact reports</h2>
          <p className="mb-8" style={{ color: 'var(--laf-muted)' }}>Ask us for a copy and we will email it to you.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {reports.map((r) => (
              <div key={r.year} className="rounded-2xl p-7 flex flex-col" style={{ background: 'var(--laf-navy)' }}>
                <h3 className="font-display text-5xl font-bold" style={{ color: 'var(--laf-gold)' }}>{r.year}</h3>
                <p className="mt-4 mb-6 leading-relaxed text-white/80">{r.desc}</p>
                <a href={`mailto:${EMAIL}?subject=${encodeURIComponent(`Request for the ${r.year} impact report`)}`} className="mt-auto font-semibold underline underline-offset-4" style={{ color: 'var(--laf-gold-light)' }}>Request the {r.year} report</a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
