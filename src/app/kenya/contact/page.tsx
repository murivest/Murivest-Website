import type { Metadata } from 'next'
import Contact from '@/components/Contact'

export const metadata: Metadata = {
  title: 'Contact Murivest Kenya | Murivest Group Ltd',
  description: 'Contact the Murivest Group Ltd Kenya desk in Nairobi for general enquiries, investment enquiries and institutional advisory mandates.',
  alternates: { canonical: 'https://murivest.com/kenya/contact' },
  openGraph: {
    title: 'Contact Murivest Kenya | Murivest Group Ltd',
    description: 'Contact the Murivest Group Ltd Kenya desk in Nairobi for general enquiries, investment enquiries and institutional advisory mandates.',
    url: 'https://murivest.com/kenya/contact',
    type: 'website',
    siteName: 'Murivest Kenya',
  },
}

export default function ContactPage() {
  return (
    <div className="bg-[#FAF9F6] pt-24">
      <Contact defaultCountry="KE" />
    </div>
  )
}
