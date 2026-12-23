import { createFileRoute } from '@tanstack/react-router'
import { L, MailForm, PageHero } from '@/components/ui'
import { EMAIL } from '@/data/site'
import { seo } from '@/lib/seo'

export const Route = createFileRoute('/contact')({
  head: () => seo({
    title: 'Contact Us | Leke Adeboye Foundation',
    description: 'Email, phone, and message form for the Leke Adeboye Foundation in Lagos, Nigeria.',
    path: '/contact',
  }),
  component: ContactPage,
})

function ContactPage() {
  const link = 'text-xl font-semibold hover:underline break-words'
  return (
    <>
      <PageHero crumb="Contact" title="Contact Us" intro="We would love to hear from you." img="/assets/lightup-01.webp" position="50% 30%" />
      <section className="py-20 lg:py-28" style={{ background: 'var(--laf-cream)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-12 lg:gap-16">
          <MailForm
            id="contact" title="Send a message" subject="Website enquiry" submitLabel="Prepare message"
            fields={[
              { name: 'Full name', required: true, autoComplete: 'name' },
              { name: 'Email address', type: 'email', required: true, autoComplete: 'email' },
              { name: 'Phone number', type: 'tel', autoComplete: 'tel' },
              { name: 'Enquiry type', type: 'select', required: true, options: ['General Enquiry', 'Donation / Payment', 'Partnership', 'Volunteering', 'Media / Press', 'Other'] },
              { name: 'Message', type: 'textarea', required: true, placeholder: 'How can we help you?' },
            ]}
          />
          <dl className="space-y-8" style={{ color: 'var(--laf-navy)' }}>
            <div>
              <dt className="mb-1" style={{ color: 'var(--laf-muted)' }}>Email</dt>
              <dd><a href={`mailto:${EMAIL}`} className={link}>{EMAIL}</a></dd>
            </div>
            <div>
              <dt className="mb-1" style={{ color: 'var(--laf-muted)' }}>Phone</dt>
              <dd><a href="tel:+2347062594160" className={link}>+234 706 259 4160</a></dd>
              <dd><a href="tel:+2348090936032" className={link}>+234 809 093 6032</a></dd>
            </div>
            <div>
              <dt className="mb-1" style={{ color: 'var(--laf-muted)' }}>Location</dt>
              <dd className="text-xl font-semibold">Lagos, Nigeria</dd>
            </div>
            <div>
              <dt className="mb-1" style={{ color: 'var(--laf-muted)' }}>Reply time</dt>
              <dd>We aim to respond within 48 hours on business days.</dd>
            </div>
            <div>
              <dt className="mb-3" style={{ color: 'var(--laf-muted)' }}>Giving</dt>
              <dd><L href="/get-involved#donate" className="btn btn-navy">See bank details</L></dd>
            </div>
          </dl>
        </div>
      </section>
    </>
  )
}
