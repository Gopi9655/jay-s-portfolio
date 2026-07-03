import { useEffect, useState } from 'react'
import { navLinks } from '../data/portfolio'
import CvLink from './CvLink'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  return (
    <>
      <header className="fixed inset-x-0 top-[18px] z-50 flex justify-center px-4">
        <nav
          aria-label="Main"
          className="flex w-full max-w-[920px] items-center justify-between gap-5 rounded-full border border-white/80 bg-white/60 py-2.5 pl-[22px] pr-2.5 shadow-[0_12px_40px_-18px_rgba(28,26,46,0.22)] backdrop-blur-xl"
        >
          <a
            href="#top"
            className="whitespace-nowrap font-heading text-[17px] font-bold tracking-tight no-underline"
          >
            Jay <span className="text-purple">Prakash</span>
          </a>

          <div className="hidden items-center gap-1 nav:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-full px-3 py-2 text-[15px] font-medium text-ink no-underline transition-colors hover:bg-purple/10 hover:text-purple"
              >
                {link.label}
              </a>
            ))}
          </div>

          <CvLink className="hidden whitespace-nowrap rounded-full bg-purple px-5 py-2.5 text-[14.5px] font-semibold text-white no-underline shadow-[0_10px_24px_-10px_rgba(109,75,255,0.6)] nav:inline-block" />

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Open menu"
            aria-expanded={menuOpen}
            className="grid h-[42px] w-[42px] cursor-pointer place-items-center rounded-full border-none bg-purple/10 nav:hidden"
          >
            <span
              aria-hidden="true"
              className="block h-[2px] w-[18px] rounded-sm bg-ink shadow-[0_-5px_0_#1C1A2E,0_5px_0_#1C1A2E]"
            />
          </button>
        </nav>
      </header>

      {menuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-2 bg-cream/85 backdrop-blur-2xl nav:hidden"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="px-6 py-2.5 font-heading text-[28px] font-semibold no-underline"
            >
              {link.label}
            </a>
          ))}
          <CvLink
            onClick={() => setMenuOpen(false)}
            className="mt-3 rounded-full bg-purple px-8 py-3.5 text-base font-semibold text-white no-underline"
          />
        </div>
      )}
    </>
  )
}
