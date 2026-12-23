import { useCallback, useEffect, useRef, useState } from 'react'
import type { Photo } from '@/data/gallery'

/** Filterable photo grid with a keyboard-friendly full-screen viewer. */
export default function Gallery({ photos }: { photos: Photo[] }) {
  const groups = ['All', ...new Set(photos.map((p) => p.group))]
  const [group, setGroup] = useState('All')
  const [index, setIndex] = useState<number | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const shown = group === 'All' ? photos : photos.filter((p) => p.group === group)
  const current = index === null ? null : shown[index]

  const step = useCallback((by: number) => {
    setIndex((i) => (i === null ? i : (i + by + shown.length) % shown.length))
  }, [shown.length])

  useEffect(() => {
    if (index === null) return
    dialog.current?.showModal()
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [index, step])

  return (
    <div>
      {groups.length > 2 && (
        <div className="flex flex-wrap gap-2 mb-8" role="group" aria-label="Filter photos">
          {groups.map((g) => (
            <button key={g} type="button" aria-pressed={group === g} onClick={() => setGroup(g)} className="chip">{g}</button>
          ))}
        </div>
      )}
      <ul className="gallery-grid">
        {shown.map((p, i) => (
          <li key={p.src} className={i % 9 === 0 ? 'gallery-wide' : ''}>
            <button type="button" onClick={() => setIndex(i)} className="group block w-full h-full overflow-hidden rounded-xl" aria-label={`View photo: ${p.alt}`}>
              <img src={i % 9 === 0 ? p.src : p.thumb} alt={p.alt} loading="lazy" decoding="async" width={720} height={480} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
            </button>
          </li>
        ))}
      </ul>

      <dialog ref={dialog} className="lightbox" aria-label="Photo viewer" onClose={() => setIndex(null)} onClick={(e) => { if (e.target === e.currentTarget) dialog.current?.close() }}>
        {current && (
          <figure className="lightbox-figure">
            <img src={current.src} alt={current.alt} />
            <figcaption className="flex items-center justify-between gap-4 text-white">
              <span className="text-sm sm:text-base"><span style={{ color: 'var(--laf-gold-light)' }}>{current.group}</span> &middot; {current.alt}</span>
              <span className="text-sm text-white/70 whitespace-nowrap tabular-nums">{(index ?? 0) + 1} / {shown.length}</span>
            </figcaption>
            <div className="flex justify-center gap-3">
              <button type="button" className="lightbox-btn" onClick={() => step(-1)}>Previous</button>
              <button type="button" className="lightbox-btn" onClick={() => step(1)}>Next</button>
              <button type="button" className="lightbox-btn" onClick={() => dialog.current?.close()}>Close</button>
            </div>
          </figure>
        )}
      </dialog>
    </div>
  )
}
