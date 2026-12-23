export const EMAIL = 'hellolafoundation@gmail.com'

export const BANK = {
  bank: 'PremiumTrust Bank',
  name: 'Leke Adeboye Foundation',
  accounts: [
    { currency: 'NGN', label: 'Naira account', flag: '🇳🇬', number: '0040217552' },
    { currency: 'GBP', label: 'Pounds account', flag: '🇬🇧', number: '30085522' },
  ],
} as const

export type Project = {
  title: string
  category: 'Community' | 'Health' | 'Education' | 'Youth' | 'Enterprise' | 'Infrastructure'
  year: number
  date: string
  location: string
  outcome: string
  img: string | null
  href?: string
  featured?: boolean
}

export const tagColors: Record<Project['category'], string> = {
  Community: '#7A5F0C',
  Health: '#0A7A5A',
  Education: '#1a3a5c',
  Youth: '#6D1B45',
  Enterprise: '#9A4508',
  Infrastructure: '#374151',
}

/** Newest first. The homepage shows the first six. */
export const projects: Project[] = [
  { title: 'Kingsmen and Kingsladies Conference', category: 'Youth', year: 2026, date: 'July 2026', location: 'Three days and a closing dinner', outcome: 'Young leaders gathered around "Who The Crown Fits"', img: '/assets/conference-2026/delegates-group-sm.webp', href: '/conference' },
  { title: 'RCCG Maternity Centre Renovation', category: 'Infrastructure', year: 2026, date: 'May 2026', location: 'Ebutemetta, Lagos', outcome: 'Renovated centre commissioned on 3 May 2026', img: '/assets/maternity-04.webp', href: '/#maternity' },
  { title: 'Blood Donation Drive', category: 'Health', year: 2026, date: 'March 2026', location: 'Lagos', outcome: '250+ pints of blood donated', img: null },
  { title: 'LASUTH Health Outreach', category: 'Health', year: 2026, date: 'February 2026', location: 'Ikeja, Lagos', outcome: '500+ patients screened', img: null, href: '/programs#welfare' },
  { title: 'LightUp Ikeja Initiative', category: 'Community', year: 2026, date: 'January 2026', location: 'Ikeja, Lagos', outcome: 'Hundreds of families reached with food and support', img: '/assets/lightup-01.webp' },
  { title: 'Sogunle School Renovation', category: 'Education', year: 2025, date: 'December 2025', location: 'Sogunle, Lagos', outcome: 'School fully rehabilitated for students', img: '/assets/sogunle-02.webp' },
  { title: 'Jesus in the Park', category: 'Community', year: 2025, date: 'December 2025', location: 'Ikeja, Lagos', outcome: 'Thousands served at the park outreach', img: '/assets/lightup-04.webp' },
  { title: 'LAF Youth Development Centre', category: 'Infrastructure', year: 2026, date: 'In progress', location: 'Amuwo Odofin, Lagos', outcome: '₦948M capital campaign under way', img: '/assets/laf-dev-center.webp', href: '/#centre', featured: true },
  { title: 'JAMB Scholarship Awards', category: 'Education', year: 2025, date: '2025', location: 'Lagos', outcome: '200+ scholarships awarded to students', img: null, href: '/programs#education' },
  { title: 'Project Habun', category: 'Youth', year: 2024, date: '2024', location: 'Lagos', outcome: 'Youth capacity building programme', img: null },
  { title: 'Millionaire Quest', category: 'Enterprise', year: 2024, date: '2024', location: 'Lagos', outcome: 'Entrepreneurs trained and supported', img: null, href: '/programs#business' },
]
