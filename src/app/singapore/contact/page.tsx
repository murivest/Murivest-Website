import type { Metadata } from 'next'
import Contact from '@/components/Contact'

export const metadata: Metadata = {
  title: 'Contact Murivest Singapore | Murivest Group Ltd',
  description: 'Contact the Murivest Group Ltd Singapore desk for general enquiries, Asia Pacific investment enquiries and institutional advisory mandates.',
  alternates: { canonical: 'https://murivest.com/singapore/contact' },
  openGraph: {
    title: 'Contact Murivest Singapore | Murivest Group Ltd',
    description: 'Contact the Murivest Group Ltd Singapore desk for general enquiries, Asia Pacific investment enquiries and institutional advisory mandates.',
    url: 'https://murivest.com/singapore/contact',
    type: 'website',
    siteName: 'Murivest Singapore',
  },
}

export default function ContactPage() {
  return (
    <div className="bg-[#FAF9F6] pt-24">
      <Contact defaultCountry="SG" />
    </div>
  )
}
