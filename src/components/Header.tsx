import { useState, useEffect, useRef } from 'react'
import { useLocation } from '@tanstack/react-router'
import { L } from '@/components/ui'

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  {
    label: 'What We Do',
    href: '/programs',
    children: [
      { label: 'All Programs', href: '/programs' },
      { label: 'Youth Empowerment', href: '/programs#youth' },
      { label: 'Education', href: '/programs#education' },
      { label: 'Social Welfare', href: '/programs#welfare' },
      { label: 'Food Bank', href: '/programs#food' },
      { label: 'Street Initiatives', href: '/programs#street' },
    ],
  },
  { label: 'Projects', href: '/projects' },
  { label: 'Conference', href: '/conference' },
  {
    label: 'Get Involved',
    href: '/get-involved',
    children: [
      { label: 'Donate', href: '/get-involved#donate' },
      { label: 'Partner', href: '/get-involved#partner' },
      { label: 'Volunteer', href: '/get-involved#volunteer' },
      { label: 'Prayer Partner', href: '/get-involved#prayer' },
    ],
  },
  { label: 'Media', href: '/media' },
  { label: 'Contact', href: '/contact' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)
  const location = useLocation()
  const navRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setOpenDropdown(null)
  }, [location.pathname, location.hash])

  useEffect(() => {
    if (mobileOpen) document.body.style.overflow = 'hidden'
    else document.body.style.overflow = ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  useEffect(() => {
    if (!openDropdown && !mobileOpen) return
    const close = () => { setOpenDropdown(null); setMobileOpen(false) }
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') close() }
    const onDown = (e: PointerEvent) => { if (!navRef.current?.contains(e.target as Node)) setOpenDropdown(null) }
    window.addEventListener('keydown', onKey)
    window.addEventListener('pointerdown', onDown)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('pointerdown', onDown)
    }
  }, [openDropdown, mobileOpen])

  const isHome = location.pathname === '/'

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled || !isHome ? 'nav-scrolled' : 'bg-transparent'
        }`}
        style={{ background: scrolled || !isHome ? 'rgba(10,25,41,0.97)' : 'transparent' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <L href="/" aria-label="Leke Adeboye Foundation, home">
              <img src="/assets/laf-logo-white.png" alt="" width={358} height={160} className="h-10 lg:h-12 w-auto" />
            </L>

            {/* Desktop Nav */}
            <nav aria-label="Main" className="hidden lg:flex items-center gap-1" ref={navRef}>
              {navLinks.map((link) => (
                <div
                  key={link.href}
                  className="relative"
                  onMouseEnter={() => link.children && setOpenDropdown(link.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  {link.children ? (
                    <button
                      type="button"
                      className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-white/85 hover:text-white transition-colors rounded-md hover:bg-white/10"
                      onClick={() => setOpenDropdown(link.label)}
                      aria-expanded={openDropdown === link.label}
                    >
                      {link.label}
                      <svg className="w-3.5 h-3.5 opacity-70" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                  ) : (
                    <L
                      href={link.href}
                      aria-current={location.pathname === link.href ? 'page' : undefined}
                      className="px-3 py-2 text-sm font-medium hover:text-white transition-colors rounded-md hover:bg-white/10 block"
                      style={{ color: location.pathname === link.href ? 'var(--laf-gold-light)' : 'rgba(255,255,255,0.85)' }}
                    >
                      {link.label}
                    </L>
                  )}
                  {link.children && (
                    <div className={`absolute top-full left-0 pt-1 w-56 transition-all duration-200 ${openDropdown === link.label ? 'visible opacity-100' : 'invisible opacity-0 -translate-y-2'}`}>
                      <div className="rounded-xl shadow-2xl overflow-hidden" style={{ background: 'var(--laf-navy)', border: '1px solid rgba(197,160,40,0.3)' }}>
                        {link.children.map((child) => (
                          <L key={child.href} href={child.href} onClick={() => setOpenDropdown(null)} className="block px-4 py-2.5 text-sm text-white/85 hover:text-white hover:bg-white/10 transition-colors">
                            {child.label}
                          </L>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
              <L
                href="/get-involved#donate"
                className="ml-4 px-5 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 hover:opacity-90 hover:shadow-lg"
                style={{ background: 'var(--laf-gold)', color: 'var(--laf-navy)' }}
              >
                Donate Now
              </L>
            </nav>

            {/* Mobile: Donate + Hamburger */}
            <div className="flex items-center gap-3 lg:hidden">
              <L
                href="/get-involved#donate"
                className="px-4 py-2 rounded-lg text-sm font-semibold"
                style={{ background: 'var(--laf-gold)', color: 'var(--laf-navy)' }}
              >
                Donate
              </L>
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="w-11 h-11 flex flex-col items-center justify-center gap-1.5 rounded-md"
                aria-label="Toggle navigation menu"
                aria-expanded={mobileOpen}
              >
                <span className={`block h-0.5 w-6 bg-white transition-all duration-300 ${mobileOpen ? 'rotate-45 translate-y-2' : ''}`} />
                <span className={`block h-0.5 w-6 bg-white transition-all duration-300 ${mobileOpen ? 'opacity-0' : ''}`} />
                <span className={`block h-0.5 w-6 bg-white transition-all duration-300 ${mobileOpen ? '-rotate-45 -translate-y-2' : ''}`} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <div
        aria-hidden="true"
        className={`fixed inset-0 z-40 lg:hidden transition-opacity duration-300 ${mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        onClick={() => setMobileOpen(false)}
        style={{ background: 'rgba(0,0,0,0.6)' }}
      />
      <div
        className={`fixed top-0 right-0 bottom-0 z-50 w-80 max-w-full lg:hidden flex flex-col transition-transform duration-300 ${mobileOpen ? 'translate-x-0' : 'translate-x-full'}`}
        style={{ background: 'var(--laf-navy)' }}
        inert={!mobileOpen}
      >
        {/* Drawer header */}
        <div className="flex items-center justify-between p-5 border-b" style={{ borderColor: 'rgba(197,160,40,0.2)' }}>
          <img src="/assets/laf-logo-white.png" alt="Leke Adeboye Foundation" width={358} height={160} className="h-10 w-auto" />
          <button onClick={() => setMobileOpen(false)} className="w-11 h-11 flex items-center justify-center text-white/80 hover:text-white" aria-label="Close menu">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        {/* Donate in drawer */}
        <div className="p-5">
          <L
            href="/get-involved#donate"
            className="block text-center px-5 py-3 rounded-lg font-semibold"
            style={{ background: 'var(--laf-gold)', color: 'var(--laf-navy)' }}
          >
            Donate Now
          </L>
        </div>
        {/* Nav links */}
        <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-5 pb-8" onClick={() => setMobileOpen(false)}>
          {navLinks.map((link) => (
            <div key={link.href} className="border-b" style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
              <L
                href={link.href}
                className="flex items-center py-3.5 text-base text-white/80 hover:text-white font-medium transition-colors"
              >
                {link.label}
              </L>
              {link.children && (
                <div className="pb-3 pl-4 space-y-2">
                  {link.children.slice(1).map((child) => (
                    <L
                      key={child.href}
                      href={child.href}
                      className="block py-1.5 text-sm text-white/75 hover:text-white transition-colors"
                    >
                      {child.label}
                    </L>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
      </div>

      {/* Floating Donate button (mobile only, appears after scroll) */}
      <FloatingDonateButton />
    </>
  )
}

function FloatingDonateButton() {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <L
      href="/get-involved#donate"
      aria-label="Donate now"
      inert={!visible}
      className={`fixed bottom-6 right-6 z-40 lg:hidden w-14 h-14 rounded-full flex items-center justify-center transition-all duration-500 animate-float-pulse ${visible ? 'opacity-100 scale-100' : 'opacity-0 scale-75 pointer-events-none'}`}
      style={{ background: 'var(--laf-gold)' }}
    >
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" style={{ color: 'var(--laf-navy)' }}>
        <path d="M12 21.593c-5.63-5.539-11-10.297-11-14.402 0-3.791 3.068-5.191 5.281-5.191 1.312 0 4.151.501 5.719 4.457 1.59-3.968 4.464-4.447 5.726-4.447 2.54 0 5.274 1.621 5.274 5.181 0 4.069-5.136 8.625-11 14.402z"/>
      </svg>
    </L>
  )
}
