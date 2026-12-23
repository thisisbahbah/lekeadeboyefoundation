import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import ProjectCard from '@/components/ProjectCard'
import { CopyBtn, L, PageHero } from '@/components/ui'
import { BANK, projects } from '@/data/site'
import { seo } from '@/lib/seo'

export const Route = createFileRoute('/projects')({
  head: () => seo({
    title: 'Our Projects | Leke Adeboye Foundation',
    description: 'Outreaches, renovations, scholarships, and youth events delivered by the Leke Adeboye Foundation across Lagos.',
    path: '/projects',
  }),
  component: ProjectsPage,
})

const categories = ['All', 'Community', 'Health', 'Education', 'Youth', 'Enterprise', 'Infrastructure']
const years = ['All', '2026', '2025', '2024']

function ProjectsPage() {
  const [catFilter, setCatFilter] = useState('All')
  const [yearFilter, setYearFilter] = useState('All')

  const filtered = projects.filter((p) => {
    const matchCat = catFilter === 'All' || p.category === catFilter
    const matchYear = yearFilter === 'All' || String(p.year) === yearFilter
    return matchCat && matchYear
  })

  return (
    <>

      <PageHero crumb="Projects" title="Our Projects" intro="Every project is a story. Every story is a life changed." img="/assets/maternity-04.webp" />

      <section className="py-16 lg:py-24" style={{ background: 'var(--laf-cream)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-4 mb-10">
            <Filter label="Focus" options={categories} value={catFilter} onChange={setCatFilter} />
            <Filter label="Year" options={years} value={yearFilter} onChange={setYearFilter} />
          </div>
          <p className="sr-only" role="status">{filtered.length} projects shown</p>
          {filtered.length === 0 ? (
            <div className="text-center py-20">
              <p className="font-display text-2xl mb-6" style={{ color: 'var(--laf-navy)' }}>No projects match these filters.</p>
              <button type="button" className="btn btn-navy" onClick={() => { setCatFilter('All'); setYearFilter('All') }}>Show all projects</button>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((p) => <ProjectCard key={p.title} p={p} />)}
            </div>
          )}
        </div>
      </section>

      <section className="py-14" style={{ background: 'var(--laf-gold)', color: 'var(--laf-navy)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div>
            <h2 className="font-display text-3xl lg:text-4xl font-semibold">Help build the Youth Development Centre</h2>
            <p className="mt-2">Target ₦948,000,000, 35% funded so far.</p>
          </div>
          <div className="rounded-xl p-5" style={{ background: 'var(--laf-white)' }}>
            <p className="font-semibold">{BANK.bank}, {BANK.name}</p>
            {BANK.accounts.map((a) => <p key={a.currency} className="mt-2">{a.currency}: <strong className="font-mono">{a.number}</strong><CopyBtn text={a.number} /></p>)}
          </div>
          <L href="/get-involved#donate" className="btn btn-navy">Donate to this project</L>
        </div>
      </section>
    </>
  )
}

function Filter({ label, options, value, onChange }: { label: string; options: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <div className="flex flex-wrap items-center gap-2" role="group" aria-label={label}>
      <span className="w-14 font-semibold" style={{ color: 'var(--laf-navy)' }}>{label}</span>
      {options.map((o) => <button key={o} type="button" className="chip" aria-pressed={value === o} onClick={() => onChange(o)}>{o}</button>)}
    </div>
  )
}
