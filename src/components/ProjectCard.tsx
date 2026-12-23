import { Arrow, L } from '@/components/ui'
import { tagColors, type Project } from '@/data/site'

export default function ProjectCard({ p }: { p: Project }) {
  const body = (
    <>
      {p.img ? (
        <div className="aspect-[16/10] overflow-hidden">
          <img src={p.img} alt="" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
        </div>
      ) : (
        <div className="aspect-[16/10] flex items-end p-6" style={{ background: tagColors[p.category] }}>
          <span className="font-display text-4xl font-semibold text-white leading-tight">{p.outcome.match(/^[\d,]+\+/)?.[0] ?? p.title}</span>
        </div>
      )}
      <div className="p-6 flex flex-col flex-1">
        <p className="text-sm mb-2" style={{ color: 'var(--laf-muted)' }}>
          <span className="font-semibold" style={{ color: tagColors[p.category] }}>{p.featured ? 'Capital campaign' : p.category}</span> &middot; {p.date}
        </p>
        <h3 className="font-display text-2xl font-semibold leading-tight mb-2" style={{ color: 'var(--laf-navy)' }}>{p.title}</h3>
        <p style={{ color: 'var(--laf-text)' }}>{p.outcome}</p>
        <p className="text-sm mt-1" style={{ color: 'var(--laf-muted)' }}>{p.location}</p>
        {p.href && <span className="mt-auto pt-4 inline-flex items-center gap-2 text-sm font-semibold" style={{ color: 'var(--laf-gold-deep)' }}>Read more <Arrow /></span>}
      </div>
    </>
  )
  const cls = 'group flex flex-col h-full rounded-2xl overflow-hidden'
  const style = { background: 'var(--laf-white)', border: '1px solid var(--laf-border)' }
  return p.href
    ? <L href={p.href} className={`${cls} card-hover`} style={style}>{body}</L>
    : <article className={cls} style={style}>{body}</article>
}
