import { motion } from 'framer-motion'
import { contact, siteMeta } from '../data/portfolio'
import { reveal } from '../lib/motion'
import CvLink from './CvLink'

export default function Contact() {
  return (
    <section id="contact" aria-label="Contact" className="relative scroll-mt-[110px] overflow-hidden px-6 py-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute left-[14%] top-[10%] h-[40vw] w-[40vw] rounded-full bg-[radial-gradient(circle,rgba(109,75,255,0.14),rgba(109,75,255,0)_70%)] blur-3xl" />
        <div className="absolute bottom-0 right-[10%] h-[34vw] w-[34vw] rounded-full bg-[radial-gradient(circle,rgba(255,122,92,0.13),rgba(255,122,92,0)_70%)] blur-3xl" />
      </div>

      <motion.div
        {...reveal()}
        className="relative mx-auto flex max-w-[760px] flex-col items-center gap-[22px] rounded-[30px] border border-white/90 bg-white/65 p-[clamp(36px,6vw,64px)] text-center shadow-[0_34px_80px_-36px_rgba(28,26,46,0.25)] backdrop-blur-2xl"
      >
        <span className="text-[13px] font-bold uppercase tracking-[0.16em] text-purple">{contact.eyebrow}</span>
        <h2 className="m-0 text-balance font-heading text-[clamp(30px,4vw,44px)] font-bold tracking-tight">{contact.heading}</h2>
        <p className="m-0 max-w-[46ch] text-[16.5px] leading-[1.65] text-ink/70">{contact.subheading}</p>

        <div className="flex flex-wrap justify-center gap-3">
          <a
            href={`mailto:${siteMeta.email}`}
            className="inline-block rounded-full bg-purple px-[30px] py-[15px] text-[15.5px] font-semibold text-white no-underline shadow-[0_16px_34px_-14px_rgba(109,75,255,0.65)] transition-transform hover:-translate-y-0.5"
          >
            {siteMeta.email}
          </a>
          <CvLink className="inline-block rounded-full bg-ink px-[30px] py-[15px] text-[15.5px] font-semibold text-cream no-underline transition-transform hover:-translate-y-0.5" />
          {siteMeta.linkedinUrl ? (
            <a
              href={siteMeta.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-block rounded-full border-[1.5px] border-purple/50 bg-purple/4 px-[26px] py-3.5 text-[15px] font-semibold text-ink no-underline transition-transform hover:-translate-y-0.5"
            >
              LinkedIn
            </a>
          ) : (
            <span
              title="Add the real LinkedIn profile URL in src/data/portfolio.js to activate this link"
              aria-disabled="true"
              className="inline-block cursor-not-allowed rounded-full border-[1.5px] border-dashed border-purple/50 bg-purple/4 px-[26px] py-3.5 text-[15px] font-semibold text-ink/55"
            >
              Add LinkedIn URL
            </span>
          )}
        </div>
      </motion.div>
    </section>
  )
}
