'use client';

import { usePathname } from 'next/navigation';
import Header from './Header';
import Footer from './Footer';
import WhatsAppButton from '../ui/whatsappbutton';

export default function AppShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isDashboardTree = false;

  return (
    <div className="min-h-screen">
      {!isDashboardTree && (
        <>
          <Header />
        </>
      )}

      <main>{children}</main>

      {!isDashboardTree && <Footer />}
      {!isDashboardTree && <WhatsAppButton />}

    </div>
  );
}
