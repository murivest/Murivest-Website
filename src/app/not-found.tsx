import Link from 'next/link';

const LINKS = [
  { label: 'Global Home', href: '/' },
  { label: 'United States Advisory', href: '/usa' },
  { label: 'Kenya Advisory', href: '/kenya' },
  { label: 'United Kingdom', href: '/united-kingdom' },
  { label: 'United Arab Emirates', href: '/united-arab-emirates' },
  { label: 'Singapore', href: '/singapore' },
  { label: 'Research', href: '/research' },
  { label: 'Contact', href: '/contact' },
];

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#17251D] px-6 py-24 text-white">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(201,168,124,0.16),transparent_65%)]"
      />
      <div className="relative z-10 mx-auto w-full max-w-3xl text-center">
        <div className="mb-6 flex items-center justify-center gap-3">
          <span className="h-px w-8 bg-[#C9A87C]" />
          <p className="text-[10px] font-medium uppercase tracking-[0.35em] text-[#C9A87C]">
            Error 404 · Page Not Found
          </p>
          <span className="h-px w-8 bg-[#C9A87C]" />
        </div>

        <p className="font-serif text-[7rem] leading-none text-white/10 md:text-[11rem]">404</p>

        <h1 className="mt-4 font-serif text-3xl leading-[1.15] text-[#F8F7F4] md:text-5xl">
          This page is <em className="italic text-[#C9A87C]">no longer available.</em>
        </h1>
        <div className="mx-auto mt-6 h-px w-16 bg-[#C9A87C]/60" />
        <p className="mx-auto mt-6 max-w-xl text-[14px] font-light leading-[1.9] text-white/70">
          The page may have been moved, retired, or the address may be incomplete. Use the
          directory below to reach the right Murivest desk, or contact our advisory team directly.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/"
            className="inline-flex items-center justify-center bg-[#F8F7F4] px-8 py-4 text-[11px] font-medium uppercase tracking-[0.2em] text-[#0B3D2E] transition-colors duration-500 hover:bg-[#C9A87C]"
          >
            Return Home
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center border border-white/40 px-8 py-4 text-[11px] font-medium uppercase tracking-[0.2em] text-[#F8F7F4] transition-colors duration-500 hover:border-[#C9A87C] hover:text-[#C9A87C]"
          >
            Contact Advisory
          </Link>
        </div>

        <nav aria-label="Site directory" className="mt-14 border-t border-white/10 pt-8">
          <p className="mb-4 text-[10px] font-medium uppercase tracking-[0.35em] text-[#C9A87C]">
            Site Directory
          </p>
          <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
            {LINKS.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="text-[11px] uppercase tracking-[0.2em] text-white/60 transition-colors duration-300 hover:text-[#C9A87C]"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <p className="mt-12 text-[10px] uppercase tracking-[0.3em] text-white/35">
          Murivest Group Ltd · Principal Intelligence in Institutional Real Estate
        </p>
      </div>
    </main>
  );
}
