import { motion } from 'framer-motion'
import { about } from '../data/portfolio'
import { reveal } from '../lib/motion'

const tagStyles = [
  'bg-purple/10 text-purple-deep',
  'bg-coral/13 text-coral-deep',
  'bg-mint/16 text-mint-deep',
]

export default function About() {
  return (
    <section id="about" aria-label="About" className="mx-auto max-w-[1240px] scroll-mt-[110px] px-6 py-24">
      <motion.div {...reveal()} className="mb-11 flex flex-col gap-2.5">
        <span className="text-[13px] font-bold uppercase tracking-[0.16em] text-purple">{about.eyebrow}</span>
        <h2 className="m-0 font-heading text-[clamp(30px,3.6vw,46px)] font-bold tracking-tight">{about.heading}</h2>
      </motion.div>

      <div className="flex flex-wrap items-stretch gap-6">
        <motion.div
          {...reveal()}
          className="flex min-w-[min(460px,100%)] flex-[1.4_1_460px] flex-col gap-[18px] rounded-3xl border border-white/85 bg-white/60 p-9 shadow-[0_24px_60px_-30px_rgba(28,26,46,0.18)] backdrop-blur-md"
        >
          <p className="m-0 text-[17px] leading-[1.7] text-ink/80">{about.paragraph}</p>
          <div className="flex flex-wrap gap-2.5">
            {about.tags.map((tag, i) => (
              <span key={tag} className={`rounded-full px-4 py-2 text-sm font-semibold ${tagStyles[i % tagStyles.length]}`}>
                {tag}
              </span>
            ))}
          </div>
        </motion.div>

        <div className="flex min-w-[min(380px,100%)] flex-1 basis-[380px] flex-col gap-[18px]">
          {about.education.map((item) => (
            <motion.div
              key={item.title}
              {...reveal()}
              className="flex flex-col gap-1 rounded-[20px] border border-white/85 bg-white/60 px-7 py-6 shadow-[0_18px_44px_-26px_rgba(28,26,46,0.18)] backdrop-blur-md"
            >
              <span className={`text-[12.5px] font-bold uppercase tracking-[0.12em] ${item.periodColor}`}>{item.period}</span>
              <strong className="font-heading text-[17.5px] font-semibold">{item.title}</strong>
              <span className="text-[15px] text-ink/65">{item.place}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
