import type { Metadata } from 'next'
import Contact from '@/components/Contact'

export const metadata: Metadata = {
  title: 'Contact | Murivest Group Ltd',
  description: 'Get in touch with Murivest Group Ltd for general enquiries, investment enquiries and institutional advisory mandates across our global desks.',
}

export default function ContactPage() {
  return (
    <div className="bg-[#FAF9F6] pt-24">
      <Contact />
    </div>
  )
}
