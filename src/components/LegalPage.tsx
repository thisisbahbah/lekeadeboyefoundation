import { PageHero } from '@/components/ui'

export default function LegalPage({ title, sections }: { title: string; sections: { h: string; p: React.ReactNode }[] }) {
  return (
    <>
      <PageHero crumb={title} title={title} />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16 lg:py-24 space-y-10 leading-relaxed">
        <p style={{ color: 'var(--laf-muted)' }}>Last updated: 23 December 2026</p>
        {sections.map((s) => (
          <section key={s.h}>
            <h2 className="font-display text-3xl font-semibold mb-3" style={{ color: 'var(--laf-navy)' }}>{s.h}</h2>
            <p>{s.p}</p>
          </section>
        ))}
      </div>
    </>
  )
}
