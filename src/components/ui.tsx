import { useEffect, useRef, useState } from 'react'
import { Link } from '@tanstack/react-router'
import { EMAIL } from '@/data/site'

export function Reveal({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVisible(true); obs.disconnect() }
    }, { rootMargin: '0px 0px -40px 0px' })
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return <div ref={ref} className={`reveal ${visible ? 'visible' : ''} ${className}`}>{children}</div>
}

/** Internal link that keeps client-side navigation, including "/page#section". */
export function L({ href, ...rest }: { href: string } & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href'>) {
  const [to, hash] = href.split('#')
  return <Link to={(to || '/') as never} hash={hash} {...rest} />
}

export function SectionLabel({ children, dark = false, center = false }: { children: React.ReactNode; dark?: boolean; center?: boolean }) {
  return (
    <div className={`flex items-center gap-3 mb-4 ${center ? 'justify-center' : ''}`}>
      <div className="w-12 h-0.5" style={{ background: 'var(--laf-gold)' }} />
      <span className="font-sc text-sm font-semibold tracking-widest uppercase" style={{ color: dark ? 'var(--laf-gold)' : 'var(--laf-gold-deep)' }}>{children}</span>
      {center && <div className="w-12 h-0.5" style={{ background: 'var(--laf-gold)' }} />}
    </div>
  )
}

export function Arrow() {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
    </svg>
  )
}

export function CopyBtn({ text, label = 'Copy', dark = false }: { text: string; label?: string; dark?: boolean }) {
  const [copied, setCopied] = useState(false)
  const color = dark ? 'var(--laf-gold-light)' : 'var(--laf-gold-deep)'
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text)
          setCopied(true)
          setTimeout(() => setCopied(false), 2000)
        } catch { /* clipboard blocked: the text is on screen to copy by hand */ }
      }}
      className="ml-2 px-2.5 py-1 rounded text-xs border font-medium transition-opacity hover:opacity-75"
      style={{ borderColor: color, color }}
    >
      <span aria-live="polite">{copied ? 'Copied' : label}</span>
    </button>
  )
}

export function PageHero({ crumb, title, intro, img, position = 'center', children }: {
  crumb: string
  title: string
  intro?: string
  img?: string
  position?: string
  children?: React.ReactNode
}) {
  return (
    <section className="relative pt-36 pb-16 lg:pt-44 lg:pb-24 overflow-hidden" style={{ background: 'var(--laf-navy)' }}>
      {img && (
        <>
          <img src={img} alt="" fetchPriority="high" className="absolute inset-0 w-full h-full object-cover" style={{ objectPosition: position }} />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(90deg, rgba(10,25,41,0.95) 0%, rgba(10,25,41,0.82) 45%, rgba(10,25,41,0.45) 100%)' }} />
        </>
      )}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="text-sm mb-3 text-white/70">
          <L href="/" className="hover:text-white transition-colors">Home</L>
          <span className="mx-2" aria-hidden="true">/</span>
          <span style={{ color: 'var(--laf-gold-light)' }}>{crumb}</span>
        </nav>
        <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-semibold text-white max-w-4xl text-balance">{title}</h1>
        {intro && <p className="mt-4 text-white/80 text-lg max-w-xl">{intro}</p>}
        {children}
      </div>
    </section>
  )
}

export type Field = {
  name: string
  type?: 'text' | 'email' | 'tel' | 'textarea' | 'select'
  required?: boolean
  placeholder?: string
  options?: string[]
  autoComplete?: string
  wide?: boolean
  value?: string
}

/**
 * The site is static and has no server to receive forms, so each form writes
 * the visitor's answers into an email addressed to the foundation.
 */
export function MailForm({ id, title, subject, fields, submitLabel, note, dark = false }: {
  id: string
  title?: string
  subject: string
  fields: Field[]
  submitLabel: string
  note?: string
  dark?: boolean
}) {
  const [message, setMessage] = useState<string | null>(null)
  const line = dark ? 'rgba(255,255,255,0.3)' : 'var(--laf-field)'
  const input = {
    className: 'w-full px-4 py-3 rounded-xl text-base border',
    style: { borderColor: line, background: dark ? 'rgba(255,255,255,0.08)' : 'var(--laf-white)', color: dark ? '#fff' : 'var(--laf-text)' },
  }
  const panel = {
    className: 'rounded-2xl p-6 sm:p-8',
    style: dark
      ? { background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.15)' }
      : { background: 'var(--laf-white)', border: '1px solid var(--laf-border)' },
  }
  const ink = dark ? '#fff' : 'var(--laf-navy)'
  const soft = dark ? 'rgba(255,255,255,0.75)' : 'var(--laf-muted)'

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const body = fields
      .map((f) => [f.name, String(data.get(f.name) ?? '').trim()])
      .filter(([, v]) => v)
      .map(([k, v]) => `${k}: ${v}`)
      .join('\n')
    setMessage(body)
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  if (message !== null) {
    return (
      <div {...panel} role="status">
        <h3 className="font-display text-3xl font-semibold mb-3" style={{ color: ink }}>One last step: press send</h3>
        <p className="leading-relaxed" style={{ color: soft }}>
          Your message should now be open in your email app, addressed to us. It reaches us once you send it from there. {note}
        </p>
        <p className="mt-5 mb-2 text-sm" style={{ color: soft }}>
          Nothing opened? Copy the message and email it to <strong style={{ color: ink }}>{EMAIL}</strong>.
        </p>
        <pre className="whitespace-pre-wrap break-words font-sans text-sm rounded-xl p-4 mb-4" style={{ background: dark ? 'rgba(255,255,255,0.08)' : 'var(--laf-cream)', color: ink }}>{message}</pre>
        <div className="flex flex-wrap items-center gap-2 -ml-2">
          <CopyBtn text={message} label="Copy message" dark={dark} />
          <CopyBtn text={EMAIL} label="Copy email address" dark={dark} />
          <button type="button" onClick={() => setMessage(null)} className="ml-2 text-sm underline" style={{ color: soft }}>Start again</button>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} {...panel}>
      {title && <h3 className="font-display text-2xl font-semibold mb-6" style={{ color: ink }}>{title}</h3>}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-5">
        {fields.map((f) => {
          const fid = `${id}-${f.name.toLowerCase().replace(/\W+/g, '-')}`
          const common = { id: fid, name: f.name, required: f.required, ...input }
          return (
            <div key={f.name} className={f.wide || f.type === 'textarea' ? 'sm:col-span-2' : ''}>
              <label htmlFor={fid} className="block text-sm font-medium mb-1.5" style={{ color: ink }}>
                {f.name}{!f.required && <span className="font-normal" style={{ color: soft }}> (optional)</span>}
              </label>
              {f.type === 'textarea' ? (
                <textarea rows={5} placeholder={f.placeholder} {...common} />
              ) : f.type === 'select' ? (
                <select defaultValue="" {...common}>
                  <option value="" style={{ color: '#1A1A2E' }}>Please choose</option>
                  {f.options?.map((o) => <option key={o} style={{ color: '#1A1A2E' }}>{o}</option>)}
                </select>
              ) : (
                <input key={f.value} type={f.type ?? 'text'} defaultValue={f.value} placeholder={f.placeholder} autoComplete={f.autoComplete} {...common} />
              )}
            </div>
          )
        })}
      </div>
      <button type="submit" className="btn btn-gold w-full mt-6">{submitLabel}</button>
      <p className="text-sm mt-3 text-center" style={{ color: soft }}>This opens your email app with the message ready to send.</p>
    </form>
  )
}
