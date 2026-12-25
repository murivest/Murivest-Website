import type { Metadata } from 'next'
import Contact from '@/components/Contact'

export const metadata: Metadata = {
  title: 'Contact Murivest United Arab Emirates | Murivest Group Ltd',
  description: 'Contact the Murivest Group Ltd UAE desk for general enquiries, GCC investment enquiries and institutional advisory mandates.',
  alternates: { canonical: 'https://murivest.com/united-arab-emirates/contact' },
  openGraph: {
    title: 'Contact Murivest United Arab Emirates | Murivest Group Ltd',
    description: 'Contact the Murivest Group Ltd UAE desk for general enquiries, GCC investment enquiries and institutional advisory mandates.',
    url: 'https://murivest.com/united-arab-emirates/contact',
    type: 'website',
    siteName: 'Murivest United Arab Emirates',
  },
}

export default function ContactPage() {
  return (
    <div className="bg-[#FAF9F6] pt-24">
      <Contact defaultCountry="AE" />
    </div>
  )
}
