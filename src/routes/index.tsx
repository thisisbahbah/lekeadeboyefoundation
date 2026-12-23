import { createFileRoute } from '@tanstack/react-router'
import { useState, useEffect, useRef } from 'react'
import { Arrow, CopyBtn, L, MailForm, Reveal, SectionLabel } from '@/components/ui'
import ProjectCard from '@/components/ProjectCard'
import { BANK, projects } from '@/data/site'
import { seo } from '@/lib/seo'

export const Route = createFileRoute('/')({
  head: () => seo({
    title: 'Leke Adeboye Foundation | Empowering Youth. Restoring Hope.',
    description: 'The Leke Adeboye Foundation is a faith-driven nonprofit empowering youth, restoring hope, and building sustainable communities across Lagos, Nigeria.',
    path: '/',
  }),
  component: HomePage,
})

function AnimatedStat({ target, suffix = '' }: { target: number; suffix?: string }) {
  // Starts at the real figure so it is correct without JavaScript.
  const [count, setCount] = useState(target)
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let frame = 0
    const obs = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      obs.disconnect()
      const start = performance.now()
      const tick = (now: number) => {
        const progress = Math.min(Math.max((now - start) / 1600, 0), 1)
        setCount(Math.round((1 - Math.pow(1 - progress, 3)) * target))
        if (progress < 1) frame = requestAnimationFrame(tick)
      }
      frame = requestAnimationFrame(tick)
    }, { threshold: 0.5 })
    obs.observe(el)
    return () => { obs.disconnect(); cancelAnimationFrame(frame) }
  }, [target])
  return <span ref={ref} className="lining-nums tabular-nums">{count.toLocaleString('en-GB')}{suffix}</span>
}

const testimonials = [
  { text: 'Before the food drive, I did not know where my next meal would come from. LAF gave my family more than food; they gave us dignity.', name: 'Adunola B.', location: 'Mushin, Lagos', program: 'Food Bank' },
  { text: 'The scholarship changed everything for me. I could not have afforded the fees. Today I am in university studying engineering.', name: 'Chukwuemeka O.', location: 'Amuwo Odofin, Lagos', program: 'Education' },
  { text: 'After the health outreach, my mother got treatment she had been putting off for years. The nurses were kind and professional. I am forever grateful.', name: 'Hajiya R.', location: 'Sogunle, Lagos', program: 'Health Outreach' },
]

const stats = [
  { target: 40000, suffix: '+', label: 'Lives fed' },
  { target: 10000, suffix: '+', label: 'Health beneficiaries' },
  { target: 200, suffix: '+', label: 'Scholarships awarded' },
  { target: 250, suffix: '+', label: 'Pints of blood donated' },
  { target: 10, suffix: 'M+', label: 'Naira in grants' },
  { target: 150, suffix: '+', label: 'Programmes delivered' },
]

const pillars = [
  { title: 'Youth Empowerment', desc: 'Skills, mentorship, and platforms to lead, from the Kingsmen and Kingsladies Conference to community leadership programmes.', href: '/programs#youth' },
  { title: 'Education', desc: 'Back-to-school campaigns for secondary students, and undergraduate scholarships for high achievers and the less privileged.', href: '/programs#education' },
  { title: 'Social Welfare & Health', desc: 'Free health outreaches, blood donation drives, and direct welfare support, meeting communities where they are.', href: '/programs#welfare' },
  { title: 'Arts, Sports & Culture', desc: 'Sport, creative expression, and cultural programming that builds confidence and a sense of belonging.', href: '/programs#arts' },
  { title: 'Governance & Leadership', desc: 'Civic education, leadership summits, and advocacy that prepare young Nigerians to lead with integrity.', href: '/programs#governance' },
  { title: 'Business Hubs & Enterprise', desc: 'Training, grants, and mentorship for aspiring entrepreneurs through the LAF Business Hub and Millionaire Quest.', href: '/programs#business' },
]

const wrap = 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'

function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="pt-24 pb-14 lg:pt-32 lg:pb-20" style={{ background: 'var(--laf-navy)' }}>
        <div className={`${wrap} grid lg:grid-cols-[1.05fr_1fr] gap-10 lg:gap-16 items-center`}>
          <div className="animate-fade-up">
            <h1 className="font-display font-semibold text-white leading-[1.05] mb-6" style={{ fontSize: 'clamp(2.9rem, 6.2vw, 5.2rem)' }}>
              Restoring Hope. <span style={{ color: 'var(--laf-gold)' }}>One Community</span> at a Time.
            </h1>
            <p className="text-white/80 text-lg lg:text-xl max-w-xl mb-9 leading-relaxed">
              Since 2021, we have touched over 40,000 lives across Lagos and beyond through education, health, food support, and community development.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <L href="/get-involved#donate" className="btn btn-gold">Donate Now</L>
              <L href="/projects" className="btn btn-outline">See Our Work</L>
            </div>
          </div>
          <div className="mosaic">
            <div><img src="/assets/lightup-04.webp" alt="The crowd at Jesus in the Park" fetchPriority="high" /></div>
            <div><img src="/assets/sogunle-02.webp" alt="Pupils using computers at the renovated Sogunle school" /></div>
            <div><img src="/assets/conference-2026/delegates-group-sm.webp" alt="Delegates at the 2026 Kingsmen and Kingsladies Conference" /></div>
            <div><img src="/assets/maternity-01.webp" alt="The plaque is unveiled at the renovated maternity centre" style={{ objectPosition: '55% 40%' }} /></div>
          </div>
        </div>
      </section>

      {/* IMPACT STATS */}
      <section id="impact" className="py-14 lg:py-16" style={{ background: 'var(--laf-cream)' }}>
        <div className={wrap}>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-center mb-10" style={{ color: 'var(--laf-navy)' }}>The scale of what we have done</h2>
          <dl className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-y-8 gap-x-4">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col-reverse text-center">
                <dt className="text-sm" style={{ color: 'var(--laf-muted)' }}>{s.label}</dt>
                <dd className="font-display font-bold" style={{ fontSize: 'clamp(2.1rem, 4vw, 3rem)', color: 'var(--laf-gold-deep)' }}>
                  <AnimatedStat target={s.target} suffix={s.suffix} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* CONFERENCE */}
      <section className="relative overflow-hidden" style={{ background: 'var(--laf-navy)' }}>
        <img src="/assets/conference-2026/delegates-group.webp" alt="All the delegates of the 2026 Kingsmen and Kingsladies Conference in their conference jackets" className="w-full object-cover" style={{ height: 'clamp(240px, 46vw, 620px)', objectPosition: '50% 45%' }} loading="lazy" />
        <div className={`${wrap} py-12 lg:py-16 grid lg:grid-cols-[1.2fr_1fr] gap-8 lg:gap-16 items-end`}>
          <div>
            <h2 className="font-display text-4xl lg:text-5xl font-semibold text-white mb-3 text-balance">Kingsmen and Kingsladies Conference 2026</h2>
            <p className="font-display text-2xl italic" style={{ color: 'var(--laf-gold-light)' }}>"Who The Crown Fits"</p>
          </div>
          <div>
            <p className="text-white/80 leading-relaxed mb-6">
              From 9 to 11 July, young leaders came together for three days of teaching, conversation, and worship, closing with a dinner where teams presented their ideas.
            </p>
            <L href="/conference" className="btn btn-gold">See the photos <Arrow /></L>
          </div>
        </div>
      </section>

      {/* OUR STORY */}
      <section className="py-20 lg:py-28" style={{ background: 'var(--laf-cream)' }}>
        <div className={`${wrap} grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center`}>
          <Reveal>
            <img src="/assets/lightup-02.webp" alt="Two men laughing together at Jesus in the Park" className="w-full rounded-2xl object-cover" style={{ height: 'clamp(300px, 45vw, 500px)' }} loading="lazy" />
          </Reveal>
          <Reveal>
            <SectionLabel>Our Story</SectionLabel>
            <h2 className="font-display font-semibold leading-tight mb-6" style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)', color: 'var(--laf-navy)' }}>
              What began as grassroots outreach has become something much larger.
            </h2>
            <div className="space-y-5 leading-relaxed">
              <p>In 2021, a small group of volunteers began feeding families in Mushin, Lagos. No fanfare. No institution. Just food, prayer, and the conviction that every life matters.</p>
              <p>From those early food drives, LAF grew to span health outreach, scholarships, youth development, and community infrastructure. Today we work in communities from Amuwo Odofin to Sogunle, and from Ikeja to Ebutemetta.</p>
            </div>
            <blockquote className="mt-8 font-display text-2xl italic" style={{ color: 'var(--laf-navy)' }}>
              "Defend the weak and the fatherless." <cite className="not-italic text-lg" style={{ color: 'var(--laf-gold-deep)' }}>Psalm 82:3</cite>
            </blockquote>
            <L href="/about" className="mt-8 inline-flex items-center gap-2 font-semibold hover:underline" style={{ color: 'var(--laf-gold-deep)' }}>Read the full story <Arrow /></L>
          </Reveal>
        </div>
      </section>

      {/* PILLARS */}
      <section className="py-20 lg:py-28">
        <div className={`${wrap} grid lg:grid-cols-[1fr_2fr] gap-10 lg:gap-16`}>
          <Reveal>
            <div className="lg:sticky lg:top-28">
              <SectionLabel>What We Do</SectionLabel>
              <h2 className="font-display text-4xl lg:text-5xl font-semibold mb-6" style={{ color: 'var(--laf-navy)' }}>Six pathways. One mission.</h2>
              <L href="/programs" className="btn btn-navy">All programmes</L>
            </div>
          </Reveal>
          <ul>
            {pillars.map((p) => (
              <li key={p.title} className="border-b first:border-t" style={{ borderColor: 'var(--laf-border)' }}>
                <L href={p.href} className="group grid sm:grid-cols-[1fr_1.4fr_auto] gap-2 sm:gap-8 items-center py-6 px-2 transition-colors hover:bg-[#FAF7F0]">
                  <h3 className="font-display text-2xl font-semibold" style={{ color: 'var(--laf-navy)' }}>{p.title}</h3>
                  <p className="leading-relaxed" style={{ color: 'var(--laf-muted)' }}>{p.desc}</p>
                  <span className="hidden sm:block transition-transform group-hover:translate-x-1" style={{ color: 'var(--laf-gold-deep)' }}><Arrow /></span>
                </L>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* RECENT PROJECTS */}
      <section className="py-20 lg:py-28" style={{ background: 'var(--laf-cream)' }}>
        <div className={wrap}>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
            <h2 className="font-display text-4xl lg:text-5xl font-semibold" style={{ color: 'var(--laf-navy)' }}>Stories from the ground</h2>
            <L href="/projects" className="font-semibold inline-flex items-center gap-2 hover:underline" style={{ color: 'var(--laf-gold-deep)' }}>View all projects <Arrow /></L>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.slice(0, 6).map((p) => <Reveal key={p.title} className="h-full"><ProjectCard p={p} /></Reveal>)}
          </div>
        </div>
      </section>

      {/* MATERNITY CENTRE */}
      <section id="maternity" className="py-20 lg:py-28" style={{ background: 'var(--laf-navy)' }}>
        <div className={`${wrap} grid grid-cols-1 lg:grid-cols-2 gap-12 items-center`}>
          <Reveal>
            <div className="grid grid-cols-2 gap-3">
              <img src="/assets/maternity-01.webp" alt="The commemorative plaque is unveiled at the maternity centre" className="col-span-2 w-full rounded-2xl object-cover aspect-[16/10]" loading="lazy" />
              <img src="/assets/maternity-04.webp" alt="The renovated maternity centre building" className="w-full rounded-2xl object-cover aspect-[4/3]" loading="lazy" />
              <img src="/assets/maternity-03.webp" alt="Guests on the balcony of the maternity centre" className="w-full rounded-2xl object-cover aspect-[4/3]" loading="lazy" />
            </div>
          </Reveal>
          <Reveal>
            <SectionLabel dark>Completed May 2026</SectionLabel>
            <h2 className="font-display text-4xl lg:text-5xl font-semibold text-white mb-6 leading-tight">A renewed maternity centre for Ebutemetta</h2>
            <p className="text-white/80 leading-relaxed mb-4">
              The renovated RCCG Throne of Grace Maternity Centre was commissioned on 3 May 2026 by Pastor and Pastor (Mrs) E.A. Adeboye.
            </p>
            <p className="text-white/80 leading-relaxed mb-8">
              The Leke Adeboye Foundation carried out the renovation in conjunction with the Dare Adeboye Foundation, giving mothers and newborns better facilities.
            </p>
            <L href="/get-involved#donate" className="btn btn-gold">Fund the next project</L>
          </Reveal>
        </div>
      </section>

      {/* YOUTH DEV CENTRE */}
      <section id="centre" className="py-20 lg:py-28" style={{ background: 'var(--laf-cream)' }}>
        <div className={`${wrap} grid grid-cols-1 lg:grid-cols-2 gap-12 items-center`}>
          <Reveal>
            <SectionLabel>Capital Campaign</SectionLabel>
            <h2 className="font-display font-semibold leading-tight mb-3" style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)', color: 'var(--laf-navy)' }}>The LAF Youth Development Centre</h2>
            <p className="leading-relaxed mb-8">
              Our most ambitious project yet: a dedicated space in Amuwo Odofin, Lagos for youth training, community enterprise, healthcare, and leadership development.
            </p>
            <div className="flex justify-between mb-2 font-semibold" style={{ color: 'var(--laf-navy)' }}>
              <span>35% funded</span>
              <span>Target: ₦948,000,000</span>
            </div>
            <div className="h-3 rounded-full overflow-hidden mb-8" style={{ background: 'var(--laf-border)' }} role="progressbar" aria-label="Campaign funding" aria-valuenow={35} aria-valuemin={0} aria-valuemax={100}>
              <div className="progress-bar h-full rounded-full" style={{ width: '35%' }} />
            </div>
            <dl className="rounded-xl p-5 mb-8 space-y-3" style={{ background: 'var(--laf-white)', border: '1px solid var(--laf-border)' }}>
              <div className="flex flex-wrap justify-between gap-x-4"><dt style={{ color: 'var(--laf-muted)' }}>Give directly</dt><dd className="font-medium">{BANK.bank}, {BANK.name}</dd></div>
              {BANK.accounts.map((a) => (
                <div key={a.currency} className="flex items-center justify-between gap-4">
                  <dt style={{ color: 'var(--laf-muted)' }}>{a.label}</dt>
                  <dd className="font-mono font-semibold">{a.number}<CopyBtn text={a.number} /></dd>
                </div>
              ))}
            </dl>
            <L href="/get-involved#donate" className="btn btn-navy">Join the campaign</L>
          </Reveal>
          <Reveal>
            <img src="/assets/laf-dev-center.webp" alt="Architect's drawings of the Youth Development Centre, front and perspective views" className="w-full rounded-2xl" width={658} height={303} loading="lazy" />
          </Reveal>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20 lg:py-28">
        <div className={wrap}>
          <h2 className="font-display text-4xl lg:text-5xl font-semibold mb-12" style={{ color: 'var(--laf-navy)' }}>What communities say</h2>
          <div className="grid md:grid-cols-3 gap-10">
            {testimonials.map((q) => (
              <figure key={q.name} className="flex flex-col justify-between border-t-2 pt-6" style={{ borderColor: 'var(--laf-gold)' }}>
                <blockquote className="font-display text-2xl leading-snug mb-6" style={{ color: 'var(--laf-navy)' }}>"{q.text}"</blockquote>
                <figcaption>
                  <span className="font-semibold block" style={{ color: 'var(--laf-navy)' }}>{q.name}</span>
                  <span className="text-sm" style={{ color: 'var(--laf-muted)' }}>{q.location}, {q.program}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* UPDATES */}
      <section className="py-20 lg:py-24" style={{ background: 'var(--laf-navy)' }}>
        <div className={`${wrap} grid lg:grid-cols-2 gap-10 lg:gap-16 items-center`}>
          <div>
            <h2 className="font-display text-4xl lg:text-5xl font-semibold text-white mb-4">Stay close to the mission</h2>
            <p className="text-white/80 text-lg mb-8">Ask to join our mailing list for stories, impact reports, and ways to take part.</p>
            <div className="flex flex-wrap gap-4">
              <L href="/get-involved#partner" className="btn btn-outline">Become a partner</L>
              <L href="/get-involved#volunteer" className="btn btn-outline">Volunteer</L>
            </div>
          </div>
          <MailForm
            id="updates" dark subject="Please add me to the LAF mailing list" submitLabel="Request updates"
            fields={[
              { name: 'Full name', required: true, autoComplete: 'name' },
              { name: 'Email address', type: 'email', required: true, autoComplete: 'email' },
            ]}
          />
        </div>
      </section>
    </>
  )
}
