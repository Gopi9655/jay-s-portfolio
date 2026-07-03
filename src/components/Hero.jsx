import { useEffect, useState } from 'react'
import { roles } from '../data/portfolio'
import { useReducedMotion } from '../hooks/useReducedMotion'
import CvLink from './CvLink'
import HeadsetVisual from './HeadsetVisual'

export default function Hero() {
  const reduced = useReducedMotion()
  const [roleIndex, setRoleIndex] = useState(0)
  const [roleVisible, setRoleVisible] = useState(true)

  useEffect(() => {
    if (reduced) return undefined

    const timer = setInterval(() => {
      setRoleVisible(false)
      const swap = setTimeout(() => {
        setRoleIndex((i) => (i + 1) % roles.length)
        setRoleVisible(true)
      }, 340)
      return () => clearTimeout(swap)
    }, 3400)

    return () => clearInterval(timer)
  }, [reduced])

  return (
    <section
      aria-label="Hero"
      className="mx-auto flex min-h-screen max-w-[1240px] items-center px-6 pb-20 pt-[140px]"
    >
      <div className="flex w-full flex-wrap items-center gap-12">
        <div className="flex min-w-[min(480px,100%)] flex-1 basis-[480px] flex-col items-start gap-[22px]">
          <span className="inline-flex items-center gap-2 rounded-full border border-ink/8 bg-white/70 px-4 py-[7px] text-[13.5px] font-semibold tracking-wide">
            <span aria-hidden="true" className="inline-block h-2 w-2 rounded-full bg-mint" style={{ animation: reduced ? 'none' : 'pulseDot 2.6s ease-in-out infinite' }} />
            Coventry, UK
          </span>

          <h1 className="m-0 font-heading text-[clamp(44px,6.4vw,82px)] font-extrabold leading-[1.02] tracking-tight">
            Jay Prakash
            <br />
            Chakara
          </h1>

          <p aria-live="polite" className="m-0 min-h-[1.4em] font-heading text-[clamp(19px,2.2vw,26px)] font-semibold text-purple">
            <span
              style={{
                display: 'inline-block',
                opacity: roleVisible ? 1 : 0,
                transform: roleVisible ? 'translateY(0)' : 'translateY(10px)',
                transition: 'opacity 0.32s ease, transform 0.32s ease',
              }}
            >
              {roles[roleIndex]}
            </span>
          </p>

          <p className="m-0 max-w-[56ch] text-[clamp(16px,1.6vw,18.5px)] leading-relaxed text-ink/75">
            An emotional, human-centred XR designer-developer building immersive experiences for wellbeing, memory, and human connection — combining storytelling, world-building, and user-centred design across VR and AR.
          </p>

          <div className="mt-2 flex flex-wrap gap-3">
            <a
              href="#work"
              className="inline-block rounded-full bg-ink px-7 py-3.5 text-[15.5px] font-semibold text-cream no-underline shadow-[0_14px_30px_-14px_rgba(28,26,46,0.5)] transition-transform hover:-translate-y-0.5"
            >
              View Work
            </a>
            <a
              href="#media"
              className="inline-block rounded-full bg-purple px-7 py-3.5 text-[15.5px] font-semibold text-white no-underline shadow-[0_14px_30px_-14px_rgba(109,75,255,0.6)] transition-transform hover:-translate-y-0.5"
            >
              Showreel
            </a>
            <CvLink className="inline-block rounded-full border border-ink/12 bg-white/75 px-7 py-3.5 text-[15.5px] font-semibold text-ink no-underline transition-transform hover:-translate-y-0.5" />
            <a
              href="#contact"
              className="inline-block rounded-full border border-ink/18 bg-transparent px-7 py-3.5 text-[15.5px] font-semibold text-ink no-underline transition-transform hover:-translate-y-0.5"
            >
              Contact
            </a>
          </div>
        </div>

        <div className="flex min-w-[min(420px,100%)] flex-1 basis-[420px] justify-center">
          <HeadsetVisual />
        </div>
      </div>
    </section>
  )
}
