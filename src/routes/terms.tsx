import { createFileRoute } from '@tanstack/react-router'
import LegalPage from '@/components/LegalPage'
import { EMAIL } from '@/data/site'
import { seo } from '@/lib/seo'

const mail = <a href={`mailto:${EMAIL}`} className="underline">{EMAIL}</a>

export const Route = createFileRoute('/terms')({
  head: () => seo({ title: 'Terms of Use | Leke Adeboye Foundation', description: 'Terms for using the Leke Adeboye Foundation website.', path: '/terms' }),
  component: () => (
    <LegalPage title="Terms of Use" sections={[
      { h: 'About this website', p: 'This website is run by the Leke Adeboye Foundation to share information about its work in Lagos, Nigeria. By using it, you accept these terms.' },
      { h: 'Content', p: <>The text, photographs, and logo belong to the Foundation or are used with permission. Please ask before republishing them, by writing to {mail}.</> },
      { h: 'Accuracy', p: 'We work to keep this website correct and current. Dates, figures, and plans can change, so contact us if you need to rely on a particular detail.' },
      { h: 'Donations', p: <>Please give only to the bank accounts shown on this website. If someone gives you different account details in our name, check with us first at {mail}.</> },
      { h: 'Links', p: 'We are not responsible for the content of other websites we link to.' },
    ]} />
  ),
})
