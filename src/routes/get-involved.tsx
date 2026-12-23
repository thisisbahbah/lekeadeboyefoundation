import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { CopyBtn, MailForm, PageHero, SectionLabel } from '@/components/ui'
import { BANK, EMAIL } from '@/data/site'
import { seo } from '@/lib/seo'

export const Route = createFileRoute('/get-involved')({
  head: () => seo({
    title: 'Donate, Partner or Volunteer | Leke Adeboye Foundation',
    description: 'Give by bank transfer in naira or pounds, become a partner, volunteer, or join the prayer network of the Leke Adeboye Foundation.',
    path: '/get-involved',
  }),
  component: GetInvolvedPage,
})

const amounts = { NGN: ['₦5,000', '₦10,000', '₦25,000', '₦50,000', '₦100,000'], GBP: ['£10', '£25', '£50', '£100'] }
const name = { name: 'Full name', required: true, autoComplete: 'name' }
const email = { name: 'Email address', type: 'email' as const, required: true, autoComplete: 'email' }
const phone = { name: 'Phone number', type: 'tel' as const, autoComplete: 'tel' }
const wrap = 'max-w-6xl mx-auto px-4 sm:px-6 lg:px-8'

function GetInvolvedPage() {
  const [currency, setCurrency] = useState<'NGN' | 'GBP'>('NGN')
  const [amount, setAmount] = useState<string>()
  const account = BANK.accounts.find((a) => a.currency === currency)!

  return (
    <>
      <PageHero crumb="Get Involved" title="Get Involved" intro="Every contribution, at whatever scale, carries the mission forward." img="/assets/lightup-04.webp">
        <div className="flex flex-wrap gap-3 mt-8">
          {[['Donate', '#donate'], ['Partner', '#partner'], ['Volunteer', '#volunteer'], ['Pray', '#prayer']].map(([l, h]) => <a key={h} href={h} className="btn btn-outline">{l}</a>)}
        </div>
      </PageHero>

      {/* DONATE */}
      <section id="donate" className="py-20 lg:py-28" style={{ background: 'var(--laf-cream)' }}>
        <div className={wrap}>
          <SectionLabel>Give</SectionLabel>
          <h2 className="font-display text-4xl lg:text-5xl font-semibold mb-4" style={{ color: 'var(--laf-navy)' }}>Donate by bank transfer</h2>
          <p className="leading-relaxed mb-10 max-w-2xl">
            Your donation funds food drives, health outreaches, scholarships, and infrastructure projects across Lagos.
          </p>

          <div className="grid lg:grid-cols-2 gap-8 items-start">
            <div className="rounded-2xl p-6 sm:p-8 text-white" style={{ background: 'var(--laf-navy)' }}>
              <h3 className="font-display text-2xl font-semibold mb-4">1. Make your transfer</h3>
              <div className="flex flex-wrap gap-2 mb-6" role="group" aria-label="Currency">
                {BANK.accounts.map((a) => (
                  <button key={a.currency} type="button" aria-pressed={currency === a.currency} onClick={() => { setCurrency(a.currency); setAmount(undefined) }}
                    className="px-5 py-2.5 rounded-lg font-medium border"
                    style={currency === a.currency ? { background: 'var(--laf-gold)', borderColor: 'var(--laf-gold)', color: 'var(--laf-navy)' } : { borderColor: 'rgba(255,255,255,0.4)' }}>
                    {a.currency === 'NGN' ? 'Naira (₦)' : 'Pounds (£)'}
                  </button>
                ))}
              </div>
              <p className="text-white/75">{BANK.bank}</p>
              <p className="font-semibold mb-3">{BANK.name}</p>
              <p className="flex flex-wrap items-center gap-y-2 mb-8">
                <span className="font-mono font-semibold text-3xl sm:text-4xl" style={{ color: 'var(--laf-gold-light)' }}>{account.number}</span>
                <CopyBtn text={account.number} label="Copy number" dark />
              </p>
              <p className="mb-3 text-white/75" id="amounts">Choosing an amount fills it in on the confirmation form.</p>
              <div className="flex flex-wrap gap-2" role="group" aria-labelledby="amounts">
                {amounts[currency].map((a) => (
                  <button key={a} type="button" aria-pressed={amount === a} onClick={() => setAmount(amount === a ? undefined : a)}
                    className="px-4 py-2.5 rounded-lg font-semibold border"
                    style={amount === a ? { background: '#fff', borderColor: '#fff', color: 'var(--laf-navy)' } : { borderColor: 'rgba(255,255,255,0.4)' }}>{a}</button>
                ))}
              </div>
            </div>

            <MailForm
              id="proof" title="2. Tell us it is on its way" subject="Proof of payment: donation to LAF" submitLabel="Confirm my donation"
              note="Please attach your receipt or screenshot to the email before you send it."
              fields={[
                name, email,
                { name: `Amount (${currency})`, required: true, value: amount },
                { name: 'Purpose', type: 'select', options: ['Where it is needed most', 'Youth Development Centre', 'Food bank', 'Health outreach', 'Scholarships', 'Conference'] },
              ]}
            />
          </div>
        </div>
      </section>

      {/* PARTNER */}
      <section id="partner" className="py-20 lg:py-28" style={{ background: 'var(--laf-navy)' }}>
        <div className={`${wrap} grid lg:grid-cols-[1fr_1.3fr] gap-10 lg:gap-16 items-start`}>
          <div>
            <SectionLabel dark>Collaborate</SectionLabel>
            <h2 className="font-display text-4xl lg:text-5xl font-semibold text-white mb-4">Become a partner</h2>
            <p className="text-white/80 leading-relaxed">
              Partnerships multiply impact. Whether you are a corporation, NGO, faith organisation, or government body, there is a place for you in this work.
            </p>
          </div>
          <MailForm
            id="partner-form" dark subject="Partnership enquiry" submitLabel="Prepare enquiry"
            fields={[
              { name: 'Organisation name', required: true, autoComplete: 'organization' },
              { name: 'Contact person', required: true, autoComplete: 'name' },
              email, phone,
              { name: 'Partnership type', type: 'select', wide: true, options: ['Corporate', 'NGO / Civil Society', 'Government', 'Faith Organisation', 'Individual Champion'] },
              { name: 'How you would like to partner', type: 'textarea', required: true },
            ]}
          />
        </div>
      </section>

      {/* VOLUNTEER */}
      <section id="volunteer" className="py-20 lg:py-28" style={{ background: 'var(--laf-cream)' }}>
        <div className={`${wrap} grid lg:grid-cols-[1fr_1.3fr] gap-10 lg:gap-16 items-start`}>
          <div>
            <SectionLabel>Serve</SectionLabel>
            <h2 className="font-display text-4xl lg:text-5xl font-semibold mb-4" style={{ color: 'var(--laf-navy)' }}>Volunteer</h2>
            <p className="leading-relaxed mb-8">
              The heart of LAF has always been its volunteers: people who are willing to show up, do the work, and give their time and skills.
            </p>
            <dl className="space-y-4">
              {[
                ['Field', 'Outreach, food drives, health events'],
                ['Skills', 'Medical, legal, teaching, technology'],
                ['Administrative', 'Coordination, logistics, communications'],
                ['Mentors', 'Youth development, entrepreneurship, education'],
              ].map(([t, d]) => (
                <div key={t}><dt className="font-semibold" style={{ color: 'var(--laf-navy)' }}>{t}</dt><dd style={{ color: 'var(--laf-muted)' }}>{d}</dd></div>
              ))}
            </dl>
          </div>
          <MailForm
            id="volunteer-form" subject="Volunteer sign-up" submitLabel="Prepare application"
            fields={[
              name, email, phone,
              { name: 'Skill area', type: 'select', options: ['Healthcare / Medicine', 'Education / Teaching', 'Technology', 'Communications / Media', 'Logistics / Operations', 'Finance / Accounting', 'General / Field work'] },
              { name: 'Where in Lagos', type: 'select', options: ['Amuwo Odofin', 'Ikeja', 'Mushin', 'Surulere', 'Oshodi', 'Alimosho', 'Isale Eko', 'Kosofe', 'Lagos Island', 'Other'] },
              { name: 'Availability', type: 'select', options: ['Weekdays', 'Weekends', 'Both', 'Flexible'] },
              { name: 'Why you want to volunteer', type: 'textarea' },
            ]}
          />
        </div>
      </section>

      {/* PRAYER */}
      <section id="prayer" className="py-20 lg:py-28" style={{ background: 'var(--laf-navy)' }}>
        <div className={`${wrap} grid lg:grid-cols-[1fr_1.3fr] gap-10 lg:gap-16 items-center`}>
          <div>
            <SectionLabel dark>Intercede</SectionLabel>
            <h2 className="font-display text-4xl lg:text-5xl font-semibold text-white mb-4">Prayer partner</h2>
            <p className="text-white/80 leading-relaxed">
              We believe prayer moves mountains. This work is sustained by more than resources; it is sustained by intercession. Ask to join our prayer network, or write to <a href={`mailto:${EMAIL}`} className="underline">{EMAIL}</a>.
            </p>
          </div>
          <MailForm id="prayer-form" dark subject="I would like to join the prayer network" submitLabel="Join the prayer network" fields={[name, email]} />
        </div>
      </section>
    </>
  )
}
