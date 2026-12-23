import { createFileRoute } from '@tanstack/react-router'
import LegalPage from '@/components/LegalPage'
import { EMAIL } from '@/data/site'
import { seo } from '@/lib/seo'

const mail = <a href={`mailto:${EMAIL}`} className="underline">{EMAIL}</a>

export const Route = createFileRoute('/privacy')({
  head: () => seo({ title: 'Privacy Policy | Leke Adeboye Foundation', description: 'How the Leke Adeboye Foundation website handles your information.', path: '/privacy' }),
  component: () => (
    <LegalPage title="Privacy Policy" sections={[
      { h: 'What this website collects', p: 'This website does not set cookies, and it has no accounts or advertising trackers. Our hosting provider may keep standard server logs, such as IP addresses and pages requested, to run and protect the service.' },
      { h: 'Forms and email', p: 'Our forms do not store what you type. They prepare a message in your own email app, and we only receive it if you choose to send it. We then use the details in your email to reply to you and to handle your donation, application, or enquiry.' },
      { h: 'Donations', p: 'Donations are made by transfer from your own bank. This website never asks for your card or banking details.' },
      { h: 'Photographs', p: <>We publish photographs from our events. If you appear in one and would like it removed, write to {mail}.</> },
      { h: 'Your choices', p: <>You can ask what information we hold about you, or ask us to correct or delete it, by writing to {mail}.</> },
      { h: 'Other websites', p: 'Our links to social media lead to sites with their own privacy policies.' },
    ]} />
  ),
})
