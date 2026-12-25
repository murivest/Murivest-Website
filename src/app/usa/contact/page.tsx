import type { Metadata } from 'next'
import Contact from '@/components/Contact'

export const metadata: Metadata = {
  title: 'Contact Murivest United States | Murivest Group Ltd',
  description: 'Contact the Murivest Group Ltd United States desk for general enquiries, US investment enquiries and institutional advisory mandates.',
  alternates: { canonical: 'https://murivest.com/usa/contact' },
  openGraph: {
    title: 'Contact Murivest United States | Murivest Group Ltd',
    description: 'Contact the Murivest Group Ltd United States desk for general enquiries, US investment enquiries and institutional advisory mandates.',
    url: 'https://murivest.com/usa/contact',
    type: 'website',
    siteName: 'Murivest United States',
  },
}

export default function ContactPage() {
  return (
    <div className="bg-[#FAF9F6] pt-24">
      <Contact defaultCountry="US" />
    </div>
  )
}
