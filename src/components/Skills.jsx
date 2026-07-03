import { motion } from 'framer-motion'
import { skills } from '../data/portfolio'
import { reveal } from '../lib/motion'

const accentBorder = {
  purple: 'border-t-purple',
  coral: 'border-t-coral',
  mint: 'border-t-mint',
}

const pillTone = {
  purple: 'bg-purple/9 text-[#3E28B0]',
  coral: 'bg-coral/11 text-[#A63D24]',
  mint: 'bg-mint/13 text-[#0F6B64]',
}

export default function Skills() {
  return (
    <section
      id="skills"
      aria-label="Skills"
      className="scroll-mt-[110px] bg-gradient-to-b from-[#F0EEF7]/0 via-[#F0EEF7]/85 to-[#F0EEF7]/0 px-6 py-24"
    >
      <div className="mx-auto flex max-w-[1240px] flex-col gap-11">
        <motion.div {...reveal()} className="flex flex-col gap-2.5">
          <span className="text-[13px] font-bold uppercase tracking-[0.16em] text-purple">Skills</span>
          <h2 className="m-0 font-heading text-[clamp(30px,3.6vw,46px)] font-bold tracking-tight">Craft across the stack</h2>
        </motion.div>

        <div className="grid gap-6 [grid-template-columns:repeat(auto-fit,minmax(min(320px,100%),1fr))]">
          {skills.map((group) => (
            <motion.div
              key={group.title}
              {...reveal()}
              className={`flex flex-col gap-[18px] rounded-[22px] border border-white/90 border-t-[3px] bg-white/62 p-7 shadow-[0_22px_54px_-28px_rgba(28,26,46,0.2)] backdrop-blur-md ${accentBorder[group.accent]}`}
            >
              <h3 className="m-0 font-heading text-lg font-bold">{group.title}</h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span key={item} className={`rounded-full px-[15px] py-2 text-[13.5px] font-semibold ${pillTone[group.accent]}`}>
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
