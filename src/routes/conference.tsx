import { createFileRoute } from '@tanstack/react-router'
import Gallery from '@/components/Gallery'
import { L, MailForm, PageHero, Reveal } from '@/components/ui'
import { conferencePhotos } from '@/data/gallery'
import { seo } from '@/lib/seo'

export const Route = createFileRoute('/conference')({
  head: () => seo({
    title: 'Kingsmen and Kingsladies Conference 2026 | Leke Adeboye Foundation',
    description: 'Photos and highlights from the 2026 Kingsmen and Kingsladies Conference, "Who The Crown Fits", held by the Leke Adeboye Foundation from 9 to 11 July 2026.',
    path: '/conference',
    image: '/assets/og-conference.jpg',
  }),
  component: ConferencePage,
})

const days = [
  { title: 'Day one', date: '9 July', img: 'worship', alt: 'Delegates singing together in worship', text: 'The conference opened with worship, teaching from the podium, and a panel that took questions straight from the floor.' },
  { title: 'Day two', date: '10 July', img: 'panel-day-two', alt: 'Five panellists on stage', text: 'A second panel, a practical session taught around a laid dining table, and plenty of note-taking.' },
  { title: 'Day three', date: '11 July', img: 'delegates-listening', alt: 'Delegates in maroon conference jackets', text: 'Delegates put on their conference jackets for the closing addresses and one very full group photograph.' },
  { title: 'The dinner', date: 'Closing evening', img: 'dinner-table-group', alt: 'Delegates in evening wear around a table', text: 'Evening wear, team presentations on stage, and dancing between the tables.' },
]

function ConferencePage() {
  return (
    <>
      <PageHero crumb="Conference" title="Kingsmen and Kingsladies Conference 2026" intro='"Who The Crown Fits". Three days, 9 to 11 July 2026.' img="/assets/conference-2026/delegates-group.webp" position="50% 45%">
        <div className="mt-8"><a href="#photos" className="btn btn-gold">See the photos</a></div>
      </PageHero>

      <section className="py-20 lg:py-28" style={{ background: 'var(--laf-cream)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="font-display text-3xl lg:text-4xl leading-snug max-w-4xl mb-16 text-balance" style={{ color: 'var(--laf-navy)' }}>
            Our flagship youth event brings together young Nigerians aged 18 to 30 for leadership development, mentorship, and community.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
            {days.map((d) => (
              <Reveal key={d.title}>
                <img src={`/assets/conference-2026/${d.img}-sm.webp`} alt={d.alt} className="w-full aspect-[4/3] object-cover rounded-xl mb-5" loading="lazy" />
                <h2 className="font-display text-3xl font-semibold" style={{ color: 'var(--laf-navy)' }}>{d.title}</h2>
                <p className="font-semibold text-sm mb-3" style={{ color: 'var(--laf-gold-deep)' }}>{d.date}</p>
                <p className="leading-relaxed">{d.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="photos" className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-4xl lg:text-5xl font-semibold mb-8" style={{ color: 'var(--laf-navy)' }}>Photos from the conference</h2>
          <Gallery photos={conferencePhotos} />
        </div>
      </section>

      <section className="py-20 lg:py-24" style={{ background: 'var(--laf-navy)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div>
            <h2 className="font-display text-4xl lg:text-5xl font-semibold text-white mb-4">Want to be at the next one?</h2>
            <p className="text-white/80 text-lg mb-8">Tell us you are interested and we will write to you when details of the next conference are announced.</p>
            <L href="/get-involved#partner" className="btn btn-outline">Sponsor the conference</L>
          </div>
          <MailForm
            id="conference" dark subject="Interest in the next Kingsmen and Kingsladies Conference" submitLabel="Register my interest"
            fields={[
              { name: 'Full name', required: true, autoComplete: 'name' },
              { name: 'Email address', type: 'email', required: true, autoComplete: 'email' },
              { name: 'Phone number', type: 'tel', autoComplete: 'tel' },
              { name: 'I am interested as', type: 'select', options: ['Delegate', 'Volunteer', 'Speaker or mentor', 'Sponsor'] },
            ]}
          />
        </div>
      </section>
    </>
  )
}
