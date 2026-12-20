'use client'

import React, { useCallback, useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  ChevronDown,
  X,
  LogIn,
  Globe,
  Menu,
  Briefcase,
  BarChart3,
  Mail,
  Users,
  Building2,
  Compass,
  FileText,
} from 'lucide-react'

type NavColumn = {
  title: string
  links: { label: string; href: string; sub?: string }[]
}

type NavItem = {
  label: string
  href?: string
  description: string
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>
  columns?: NavColumn[]
}

const GLOBAL_NAV: NavItem[] = [
  {
    label: 'Services',
    description: 'Integrated real estate services across the value chain',
    icon: Briefcase,
    columns: [
      {
        title: 'Advisory',
        links: [
          { label: 'Investment Sales', href: '/services/investment-sales', sub: 'Capital placement' },
          { label: 'Underwriting', href: '/underwriting', sub: 'Institutional review' },
          { label: 'Due Diligence', href: '/due-diligence', sub: 'Technical validation' },
          { label: 'Valuation', href: '/services/valuation', sub: 'Appraisal & advisory' },
          { label: 'Calculators', href: '/tools', sub: 'CRE Calculators' },
        ],
      },
      {
        title: 'Management',
        links: [
          { label: 'Asset Management', href: '/services/asset-management', sub: 'Portfolio optimization' },
          { label: 'Property Management', href: '/services/property-management', sub: 'Operational excellence' },
          { label: 'Development', href: '/services/development', sub: 'Ground-up & repositioning' },
          { label: 'Leasing', href: '/services/leasing', sub: 'Tenant representation' },
        ],
      },
    ],
  },
  {
    label: 'Research',
    description: 'Market intelligence and institutional insights',
    icon: BarChart3,
    columns: [
      {
        title: 'Intelligence',
        links: [
          { label: 'Market Reports', href: '/research/', sub: 'Quarterly outlooks' },
          { label: 'CRE Insights', href: '/insights-cre', sub: 'Sector commentary' },
        ],
      },
      {
        title: 'Leadership',
        links: [
          { label: 'Video Commentary', href: '/videos', sub: 'Market briefings' },
          { label: 'Murivest Team', href: '/team', sub: 'Cross-border' },
        ],
      },
    ],
  },
  {
    label: 'Markets',
    description: 'Global real estate mandates and opportunities',
    icon: Building2,
    columns: [
      {
        title: 'Markets',
        links: [
          { label: 'Kenya', href: '/kenya', sub: 'Kenya · 12 mandates' },
          { label: 'UAE', href: '/united-arab-emirates', sub: 'UAE · 8 mandates' },
          { label: 'UK', href: '/united-kingdom', sub: 'UK · 6 mandates' },
          { label: 'Singapore', href: '/singapore', sub: 'Singapore · 4 mandates' },
        ],
      },
    ],
  },
  {
    label: 'About',
    description: 'Firm profile, history, and governance',
    icon: Compass,
    columns: [
      {
        title: 'Firm',
        links: [
          { label: 'Our Story', href: '/about', sub: 'Heritage & philosophy' },
          { label: 'Leadership', href: '/leadership', sub: 'Advisory board' },
          { label: 'Compliance', href: '/compliance', sub: 'Regulatory' },
        ],
      },
      {
        title: 'Governance',
        links: [
          { label: 'ESG Commitment', href: '/esg-policy', sub: 'Sustainability' },
          { label: 'Investor Brief', href: '/investor-brief', sub: 'Partners' },
        ],
      },
    ],
  },
  {
    label: 'People & Office',
    description: 'Advisors, offices, and global presence',
    icon: Users,
    columns: [
      {
        title: 'Team',
        links: [
          { label: 'Advisors', href: '/people', sub: 'Senior team' },
          { label: 'Partners', href: '/people/partners', sub: 'Strategic alliances' },
        ],
      },
    ],
  },
  {
    label: 'Careers',
    href: '/careers',
    description: 'Join the Murivest Commercial Services team',
    icon: FileText,
  },
  {
    label: 'Contact',
    description: 'Private office and advisory inquiries',
    icon: Mail,
    href: '/contact',
  },
]

const MARKETS = [
  { slug: 'usa', label: 'United States', flag: '🇺🇸', sub: 'New York Office' },
  { slug: 'kenya', label: 'Kenya', flag: '🇰🇪', sub: 'Nairobi Office' },
  { slug: 'united-arab-emirates', label: 'UAE', flag: '🇦🇪', sub: 'Dubai Office' },
  { slug: 'united-kingdom', label: 'United Kingdom', flag: '🇬🇧', sub: 'London Office' },
  { slug: 'singapore', label: 'Singapore', flag: '🇸🇬', sub: 'Singapore Office' },
  { slug: 'south-africa', label: 'South Africa', flag: '🇿🇦', sub: 'Johannesburg Office' },
  { slug: 'thailand', label: 'Thailand', flag: '🇹🇭', sub: 'Bangkok Office' },
]

const FOCUS = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E1B32]'

function isCurrentPage(pathname: string, href: string) {
  const current = pathname !== '/' ? pathname.replace(/\/$/, '') : pathname
  const target = href !== '/' ? href.replace(/\/$/, '') : href
  return current === target
}

function isRouteActive(pathname: string, href: string) {
  const target = href !== '/' ? href.replace(/\/$/, '') : href
  return isCurrentPage(pathname, href) || (target !== '/' && pathname.startsWith(`${target}/`))
}

function itemIsActive(pathname: string, item: NavItem) {
  if (item.href && isRouteActive(pathname, item.href)) return true
  if (item.label === 'Markets') {
    return MARKETS.some((market) => isRouteActive(pathname, `/${market.slug}`))
  }
  return item.columns?.some((column) =>
    column.links.some((link) => isRouteActive(pathname, link.href))
  ) ?? false
}

function MarketsDropdown({
  id,
  pathname,
  onClose,
}: {
  id: string
  pathname: string
  onClose: () => void
}) {
  return (
    <div
      id={id}
      className="absolute right-0 top-full z-50 w-[290px] border border-[#D8D5CE] border-t-2 border-t-[#17251D] bg-[#FAF9F6] shadow-[0_8px_20px_rgba(0,0,0,0.08)]"
    >
      <p className="border-b border-[#D8D5CE] px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#66635E]">
        Global markets
      </p>
      <ul>
        {MARKETS.map((market) => {
          const href = `/${market.slug}`
          const active = isRouteActive(pathname, href)
          return (
            <li key={market.slug} className="border-b border-[#E5E2DC] last:border-b-0">
              <Link
                href={href}
                onClick={onClose}
                aria-current={isCurrentPage(pathname, href) ? 'page' : undefined}
                className={`flex items-center gap-3 px-5 py-3 text-left transition-colors hover:bg-white hover:text-[#9E1B32] ${FOCUS} ${
                  active ? 'text-[#9E1B32]' : 'text-[#252525]'
                }`}
              >
                <span aria-hidden="true" className="text-base">{market.flag}</span>
                <span>
                  <span className="block text-[13px] font-medium">{market.label}</span>
                  <span className="mt-0.5 block text-[11px] text-[#6B6862]">{market.sub}</span>
                </span>
              </Link>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

function MobileNavigation({
  pathname,
  onClose,
  panelRef,
  closeButtonRef,
}: {
  pathname: string
  onClose: () => void
  panelRef: React.RefObject<HTMLDivElement | null>
  closeButtonRef: React.RefObject<HTMLButtonElement | null>
}) {
  const [activeItem, setActiveItem] = useState<string | null>(null)

  return (
    <div
      className="fixed inset-x-0 bottom-0 top-16 z-[60] bg-black/25 lg:hidden"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        ref={panelRef}
        id="mobile-navigation"
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        className="ml-auto flex h-full w-full max-w-[400px] flex-col overflow-y-auto border-l border-[#D8D5CE] bg-[#FAF9F6] text-[#202020] shadow-[-8px_0_24px_rgba(0,0,0,0.08)]"
      >
        <div className="flex h-14 shrink-0 items-center justify-between border-b border-[#D8D5CE] px-5">
          <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5F5C57]">
            Navigate
          </span>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className={`flex min-h-11 items-center gap-2 px-2 text-[13px] font-medium hover:text-[#9E1B32] ${FOCUS}`}
          >
            Close
            <X size={18} strokeWidth={1.7} aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Mobile navigation" className="px-5">
          <ul>
            {GLOBAL_NAV.map((item) => {
              const active = itemIsActive(pathname, item)
              const expanded = activeItem === item.label
              const sectionId = `mobile-section-${item.label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`

              if (item.href && !item.columns) {
                return (
                  <li key={item.label} className="border-b border-[#D8D5CE]">
                    <Link
                      href={item.href}
                      onClick={onClose}
                      aria-current={isCurrentPage(pathname, item.href) ? 'page' : undefined}
                      className={`block py-4 text-[15px] font-medium underline-offset-4 hover:text-[#9E1B32] hover:underline ${FOCUS} ${
                        active ? 'text-[#9E1B32] underline' : ''
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                )
              }

              return (
                <li key={item.label} className="border-b border-[#D8D5CE]">
                  <button
                    type="button"
                    onClick={() => setActiveItem((current) => current === item.label ? null : item.label)}
                    aria-expanded={expanded}
                    aria-controls={sectionId}
                    className={`flex min-h-[52px] w-full items-center justify-between py-3 text-left text-[15px] font-medium hover:text-[#9E1B32] ${FOCUS} ${
                      active || expanded ? 'text-[#9E1B32]' : ''
                    }`}
                  >
                    {item.label}
                    <ChevronDown
                      size={16}
                      strokeWidth={1.6}
                      aria-hidden="true"
                      className={expanded ? 'rotate-180' : ''}
                    />
                  </button>

                  {expanded && (
                    <div id={sectionId} className="border-t border-[#E5E2DC] pb-4 pt-2">
                      {item.label === 'Markets' ? (
                        <ul>
                          {MARKETS.map((market) => {
                            const href = `/${market.slug}`
                            const marketActive = isRouteActive(pathname, href)
                            return (
                              <li key={market.slug}>
                                <Link
                                  href={href}
                                  onClick={onClose}
                                  aria-current={isCurrentPage(pathname, href) ? 'page' : undefined}
                                  className={`flex items-center gap-3 py-2.5 text-[14px] underline-offset-4 hover:text-[#9E1B32] hover:underline ${FOCUS} ${
                                    marketActive ? 'text-[#9E1B32] underline' : ''
                                  }`}
                                >
                                  <span aria-hidden="true">{market.flag}</span>
                                  {market.label}
                                </Link>
                              </li>
                            )
                          })}
                        </ul>
                      ) : (
                        item.columns?.map((column) => (
                          <div key={column.title} className="mt-3 first:mt-1">
                            <p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#6B6862]">
                              {column.title}
                            </p>
                            <ul>
                              {column.links.map((link) => {
                                const linkActive = isRouteActive(pathname, link.href)
                                return (
                                  <li key={link.href}>
                                    <Link
                                      href={link.href}
                                      onClick={onClose}
                                      aria-current={isCurrentPage(pathname, link.href) ? 'page' : undefined}
                                      className={`block py-2.5 text-[14px] underline-offset-4 hover:text-[#9E1B32] hover:underline ${FOCUS} ${
                                        linkActive ? 'text-[#9E1B32] underline' : ''
                                      }`}
                                    >
                                      {link.label}
                                    </Link>
                                  </li>
                                )
                              })}
                            </ul>
                          </div>
                        ))
                      )}
                    </div>
                  )}
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="mt-auto px-5 pb-7 pt-6">
          <div className="border-t border-[#D8D5CE] pt-5">
            <Link
              href="/underwriting"
              onClick={onClose}
              className={`block py-2 text-[14px] font-medium underline-offset-4 hover:text-[#9E1B32] hover:underline ${FOCUS}`}
            >
              Underwrite
            </Link>
            <a
              href="https://investors.murivest.com"
              className={`mt-2 flex items-center gap-2 py-2 text-[14px] font-medium hover:text-[#9E1B32] ${FOCUS}`}
            >
              <LogIn size={15} strokeWidth={1.6} aria-hidden="true" />
              Investor Portal
            </a>
          </div>
          <p className="mt-5 text-[11px] leading-5 text-[#6B6862]">
            Nairobi · Dubai · London · Singapore
          </p>
        </div>
      </div>
    </div>
  )
}

export default function GlobalHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [desktopMenu, setDesktopMenu] = useState<string | null>(null)
  const pathname = usePathname() ?? '/'
  const headerRef = useRef<HTMLElement>(null)
  const mobilePanelRef = useRef<HTMLDivElement>(null)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const mobileCloseRef = useRef<HTMLButtonElement>(null)

  const closeMobileMenu = useCallback(() => setMenuOpen(false), [])

  useEffect(() => {
    setMenuOpen(false)
    setDesktopMenu(null)
  }, [pathname])

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (desktopMenu && headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setDesktopMenu(null)
      }
    }
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setDesktopMenu(null)
    }
    document.addEventListener('mousedown', handleOutsideClick)
    document.addEventListener('keydown', handleEscape)
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [desktopMenu])

  useEffect(() => {
    if (!menuOpen) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const focusTimer = window.setTimeout(() => mobileCloseRef.current?.focus(), 0)

    const handleDialogKeys = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        setMenuOpen(false)
        return
      }
      if (event.key !== 'Tab' || !mobilePanelRef.current) return

      const focusable = Array.from(
        mobilePanelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      ).filter((element) => element.getClientRects().length > 0)
      if (!focusable.length) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleDialogKeys)
    return () => {
      window.clearTimeout(focusTimer)
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleDialogKeys)
      menuButtonRef.current?.focus()
    }
  }, [menuOpen])

  useEffect(() => {
    const media = window.matchMedia('(min-width: 1024px)')
    const closeOnDesktop = () => {
      if (media.matches) setMenuOpen(false)
    }
    media.addEventListener('change', closeOnDesktop)
    return () => media.removeEventListener('change', closeOnDesktop)
  }, [])

  return (
    <>
      <header ref={headerRef} className="fixed inset-x-0 top-0 z-50 h-16 border-b border-[#D8D5CE] bg-[#FAF9F6] lg:h-36">
        <div className="hidden h-8 border-b border-[#D8D5CE] lg:block">
          <div className="mx-auto flex h-full max-w-[1600px] items-center justify-between px-6 text-[10px] tracking-[0.04em] text-[#5F5C57] xl:px-10">
            <p>Global commercial real estate advisory</p>
            <div className="flex items-center gap-6">
              <Link href="/underwriting" className={`underline-offset-4 hover:text-[#9E1B32] hover:underline ${FOCUS}`}>
                Underwrite
              </Link>
              <a href="https://investors.murivest.com" className={`flex items-center gap-1.5 underline-offset-4 hover:text-[#9E1B32] hover:underline ${FOCUS}`}>
                <LogIn size={12} strokeWidth={1.6} aria-hidden="true" />
                Investor Portal
              </a>
            </div>
          </div>
        </div>

        <div className="mx-auto flex h-16 max-w-[1600px] items-center justify-between px-5 sm:px-6 lg:h-[68px] xl:px-10">
          <Link href="/" className={`group flex items-center gap-4 ${FOCUS}`} aria-label="Murivest home">
            <span className="font-serif text-[21px] tracking-[0.12em] text-[#17251D] transition-colors group-hover:text-[#9E1B32] lg:text-[27px]">
              MURIVEST
            </span>
            <span className="hidden h-6 w-px bg-[#D8D5CE] sm:block" aria-hidden="true" />
            <span className="hidden text-[9px] font-medium uppercase tracking-[0.16em] text-[#5F5C57] sm:block lg:text-[10px]">
              Global CRE Advisory
            </span>
          </Link>

          <div className="hidden items-center gap-5 lg:flex">
            <p className="text-[11px] text-[#5F5C57]">Nairobi · Dubai · London · Singapore</p>
            <Link
              href="/contact"
              aria-current={isCurrentPage(pathname, '/contact') ? 'page' : undefined}
              className={`inline-flex min-h-9 items-center bg-[#9E1B32] px-5 text-[12px] font-semibold text-white transition-colors hover:bg-[#821426] ${FOCUS}`}
            >
              Contact
            </Link>
          </div>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className={`flex min-h-11 items-center gap-2 px-2 text-[13px] font-medium text-[#202020] hover:text-[#9E1B32] lg:hidden ${FOCUS}`}
          >
            <span>Menu</span>
            {menuOpen ? <X size={20} strokeWidth={1.6} aria-hidden="true" /> : <Menu size={20} strokeWidth={1.6} aria-hidden="true" />}
          </button>
        </div>

        <div className="hidden h-11 border-t border-[#D8D5CE] lg:block">
          <nav aria-label="Primary navigation" className="mx-auto flex h-full max-w-[1600px] items-stretch px-6 xl:px-10">
            <ul className="flex h-full items-stretch gap-1">
              {GLOBAL_NAV.filter((item) => item.label !== 'Contact').map((item, index) => {
                const active = itemIsActive(pathname, item)
                const open = desktopMenu === item.label
                const menuId = `desktop-section-${item.label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`

                if (item.href && !item.columns) {
                  return (
                    <li key={item.label} className="flex">
                      <Link
                        href={item.href}
                        aria-current={isCurrentPage(pathname, item.href) ? 'page' : undefined}
                        className={`relative flex items-center px-4 text-[13px] font-medium underline-offset-4 transition-colors hover:text-[#9E1B32] hover:underline ${FOCUS} ${
                          active ? 'text-[#9E1B32] after:absolute after:inset-x-4 after:bottom-0 after:h-0.5 after:bg-[#9E1B32]' : 'text-[#252525]'
                        }`}
                      >
                        {item.label}
                      </Link>
                    </li>
                  )
                }

                return (
                  <li key={item.label} className="relative flex">
                    <button
                      type="button"
                      onClick={() => setDesktopMenu((current) => current === item.label ? null : item.label)}
                      aria-expanded={open}
                      aria-controls={menuId}
                      className={`relative flex items-center gap-1.5 px-4 text-[13px] font-medium underline-offset-4 transition-colors hover:text-[#9E1B32] hover:underline ${FOCUS} ${
                        active || open ? 'text-[#9E1B32]' : 'text-[#252525]'
                      } ${active ? 'after:absolute after:inset-x-4 after:bottom-0 after:h-0.5 after:bg-[#9E1B32]' : ''}`}
                    >
                      {item.label === 'Markets' && <Globe size={14} strokeWidth={1.6} aria-hidden="true" />}
                      {item.label}
                      <ChevronDown size={13} strokeWidth={1.6} aria-hidden="true" className={open ? 'rotate-180' : ''} />
                    </button>

                    {open && item.label === 'Markets' && (
                      <MarketsDropdown id={menuId} pathname={pathname} onClose={() => setDesktopMenu(null)} />
                    )}

                    {open && item.label !== 'Markets' && item.columns && (
                      <div
                        id={menuId}
                        className={`absolute top-full z-50 grid w-[min(560px,calc(100vw-3rem))] gap-7 border border-[#D8D5CE] border-t-2 border-t-[#17251D] bg-[#FAF9F6] p-6 shadow-[0_8px_20px_rgba(0,0,0,0.08)] ${
                          index >= 3 ? 'right-0' : 'left-0'
                        }`}
                        style={{ gridTemplateColumns: `repeat(${Math.min(item.columns.length, 2)}, minmax(0, 1fr))` }}
                      >
                        {item.columns.map((column) => (
                          <div key={column.title}>
                            <p className="border-b border-[#D8D5CE] pb-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#66635E]">
                              {column.title}
                            </p>
                            <ul>
                              {column.links.map((link) => {
                                const linkActive = isRouteActive(pathname, link.href)
                                return (
                                  <li key={link.href} className="border-b border-[#E5E2DC] last:border-b-0">
                                    <Link
                                      href={link.href}
                                      onClick={() => setDesktopMenu(null)}
                                      aria-current={isCurrentPage(pathname, link.href) ? 'page' : undefined}
                                      className={`block py-3 underline-offset-4 transition-colors hover:text-[#9E1B32] ${FOCUS} ${
                                        linkActive ? 'text-[#9E1B32]' : 'text-[#252525]'
                                      }`}
                                    >
                                      <span className="block text-[13px] font-medium">{link.label}</span>
                                      {link.sub && <span className="mt-0.5 block text-[11px] text-[#6B6862]">{link.sub}</span>}
                                    </Link>
                                  </li>
                                )
                              })}
                            </ul>
                          </div>
                        ))}
                      </div>
                    )}
                  </li>
                )
              })}
            </ul>
          </nav>
        </div>
      </header>

      {menuOpen && (
        <MobileNavigation
          pathname={pathname}
          onClose={closeMobileMenu}
          panelRef={mobilePanelRef}
          closeButtonRef={mobileCloseRef}
        />
      )}

      <div aria-hidden="true" className="h-16 lg:h-36" />
    </>
  )
}
