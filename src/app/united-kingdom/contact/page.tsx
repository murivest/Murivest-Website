import type { Metadata } from 'next'
import Contact from '@/components/Contact'

export const metadata: Metadata = {
  title: 'Contact Murivest United Kingdom | Murivest Group Ltd',
  description: 'Contact the Murivest Group Ltd United Kingdom desk in London for general enquiries, UK investment enquiries and institutional advisory mandates.',
  alternates: { canonical: 'https://murivest.com/united-kingdom/contact' },
  openGraph: {
    title: 'Contact Murivest United Kingdom | Murivest Group Ltd',
    description: 'Contact the Murivest Group Ltd United Kingdom desk in London for general enquiries, UK investment enquiries and institutional advisory mandates.',
    url: 'https://murivest.com/united-kingdom/contact',
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
}

export default function ContactPage() {
  return (
    <div className="bg-[#FAF9F6] pt-24">
      <Contact defaultCountry="GB" />
    </div>
  )
}
