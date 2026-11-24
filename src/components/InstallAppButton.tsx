'use client'

/* ─────────────────────────────────────────────────────────────────────────────
   MURIVEST — PRIVATE INVESTOR APPLICATION (PWA install affordance)

   The "download" for investors.murivest.com — installs the private workspace
   onto a phone or desktop as a full-screen application.

   Functional logic is preserved VERBATIM from the previous revision:
     • Desktop Chrome/Edge + Android Chrome: captures beforeinstallprompt and
       triggers the native install flow ("Install app").
     • iPhone/iPad Safari (iOS 16.4+): Web Push and install both live behind
       Add to Home Screen, which cannot be scripted — the button opens short
       instructions instead.
     • Already running installed (display-mode: standalone) → renders nothing.
     • Two renderings: variant="compact" for shell headers and the homepage
       Private Workspace panel; variant="full" for notification settings.

   Design system revision (styling only — no logic changes):
     • Palette tokens (text-gold / border-border / bg-card / text-primary /
       text-muted-foreground …) are replaced with the Murivest literals:
       ivory #F8F7F4 · hairline #E5E2DC · ink #2C2C2C · muted #5A5A5A ·
       bronze #8B7355 · gold #C9A87C · hero dark #17251D.
     • tone="dark" renders the compact button for dark surfaces (the Private
       Workspace entrance panel); tone="light" for light surfaces. The iOS
       hint popover always presents on ivory so it stays readable everywhere.
     • Square corners, hairline borders, quiet uppercase tracking — aligned
       with the global homepage and leadership page.
─────────────────────────────────────────────────────────────────────────────── */

import { useEffect, useState } from 'react'
import { Download, MonitorSmartphone, Smartphone, X } from 'lucide-react'

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>
}

function isStandalone(): boolean {
  if (typeof window === 'undefined') return false
  const iosStandalone = (window.navigator as Navigator & { standalone?: boolean }).standalone === true
  return window.matchMedia?.('(display-mode: standalone)').matches || iosStandalone
}

function isIos(): boolean {
  if (typeof navigator === 'undefined') return false
  // iPadOS masquerades as macOS Safari — catch it via touch support.
  const ua = navigator.userAgent
  return /iphone|ipad|ipod/i.test(ua) || (/macintosh/i.test(ua) && navigator.maxTouchPoints > 1)
}

function IosInstructions({ onClose }: { onClose?: () => void }) {
  return (
    <div className="flex items-start gap-3">
      <Smartphone className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#8B7355]" strokeWidth={1.5} />
      <div className="min-w-0 flex-1">
        <p className="text-[11px] font-medium leading-snug tracking-[0.06em] text-[#2C2C2C]">
          Add to your Home Screen
        </p>
        <ol className="tnr mt-2 space-y-1 text-[11px] leading-relaxed text-[#5A5A5A]">
          <li>1. Tap the Share button in Safari&apos;s toolbar.</li>
          <li>2. Choose &ldquo;Add to Home Screen&rdquo;.</li>
          <li>3. Open Murivest from your Home Screen.</li>
        </ol>
        <p className="tnr mt-2 text-[10px] italic leading-relaxed text-[#5A5A5A]/80">
          Installed on iOS 16.4 or later, notifications reach this device even when the portal is closed.
        </p>
      </div>
      {onClose ? (
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="text-[#5A5A5A]/60 transition-colors hover:text-[#2C2C2C]"
        >
          <X className="h-3 w-3" />
        </button>
      ) : null}
    </div>
  )
}

export default function InstallAppButton({
  variant = 'compact',
  tone = 'light',
}: {
  variant?: 'compact' | 'full'
  tone?: 'dark' | 'light'
}) {
  const [deferred, setDeferred] = useState<BeforeInstallPromptEvent | null>(null)
  const [ios, setIos] = useState(false)
  const [installed, setInstalled] = useState(false)
  const [hintOpen, setHintOpen] = useState(false)
  const [dismissed, setDismissed] = useState(false)
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    if (isStandalone()) {
      setInstalled(true)
      return
    }
    setIos(isIos())
    const onPrompt = (e: Event) => {
      e.preventDefault() // keep the browser's own mini-infobar out of the way
      setDeferred(e as BeforeInstallPromptEvent)
    }
    const onInstalled = () => {
      setInstalled(true)
      setDeferred(null)
    }
    window.addEventListener('beforeinstallprompt', onPrompt)
    window.addEventListener('appinstalled', onInstalled)
    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt)
      window.removeEventListener('appinstalled', onInstalled)
    }
  }, [])

  async function install() {
    if (!deferred) {
      setHintOpen((v) => !v)
      return
    }
    setBusy(true)
    try {
      await deferred.prompt()
      const choice = await deferred.userChoice
      if (choice.outcome === 'accepted') setInstalled(true)
    } catch {
      /* browser refused the prompt — user can still install from the menu */
    } finally {
      setBusy(false)
      setDeferred(null)
    }
  }

  if (installed || dismissed) return null
  const offerInstall = deferred !== null || ios

  if (variant === 'compact') {
    if (!offerInstall && !hintOpen) return null
    const compactTone =
      tone === 'dark'
        ? 'border-white/30 text-[#F8F7F4] hover:border-[#C9A87C] hover:text-[#C9A87C] focus-visible:outline-[#C9A87C]'
        : 'border-[#E5E2DC] text-[#2C2C2C] hover:border-[#8B7355] hover:text-[#8B7355] focus-visible:outline-[#8B7355]'
    return (
      <div>
        <button
          type="button"
          onClick={install}
          disabled={busy}
          aria-label={
            deferred
              ? 'Install the Murivest Private Investor application'
              : 'How to install the Private Investor application on this device'
          }
          className={`relative inline-flex h-10 items-center gap-2.5 border px-4 transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${compactTone}`}
        >
          <Download className="h-4 w-4" strokeWidth={1.25} />
          <span className="hidden text-[10px] font-medium uppercase tracking-[0.2em] sm:inline">
            {busy ? 'Installing…' : 'Install app'}
          </span>
        </button>
        {ios && hintOpen ? (
          <div className="absolute right-5 top-[4.5rem] z-50 w-80 max-w-[calc(100vw-2.5rem)] border border-[#E5E2DC] bg-[#F8F7F4] p-5 shadow-[0_24px_60px_rgba(23,37,29,0.25)]">
            <IosInstructions onClose={() => setHintOpen(false)} />
          </div>
        ) : null}
      </div>
    )
  }

  // variant === 'full' — notification settings page row.
  return (
    <div className="relative flex items-start gap-3 px-4 py-3">
      <MonitorSmartphone className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#8B7355]" strokeWidth={1.5} />
      <div className="min-w-0 flex-1">
        <p className="text-[11px] font-medium tracking-[0.06em] text-[#2C2C2C]">
          Install on this device
        </p>
        <p className="tnr mt-0.5 text-[12px] leading-relaxed text-[#5A5A5A]">
          {offerInstall
            ? 'Add the portal to your phone or desktop home screen — a full-screen app whose notifications reach you even when it is closed.'
            : 'This browser installs apps from its own menu (Chrome/Edge: address-bar install icon; Safari: File → Add to Dock).'}
        </p>
        {offerInstall ? (
          <div className="mt-2 flex items-center gap-3">
            <button
              type="button"
              onClick={install}
              disabled={busy}
              className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#8B7355] transition-colors duration-300 hover:text-[#2C2C2C] hover:underline disabled:opacity-50"
            >
              {ios ? 'How to install' : busy ? 'Installing…' : 'Install app'}
            </button>
          </div>
        ) : null}
        {ios && hintOpen ? (
          <div className="mt-3 border border-[#E5E2DC] bg-[#F8F7F4] p-3">
            <IosInstructions />
          </div>
        ) : null}
      </div>
    </div>
  )
}