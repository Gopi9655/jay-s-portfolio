import { motion } from 'framer-motion'
import { projects } from '../data/portfolio'
import { reveal } from '../lib/motion'

const badgeTone = {
  purple: 'bg-purple/10 text-purple-deep',
  neutral: 'bg-ink/6 text-ink/70',
  'coral-solid': 'bg-coral text-white',
  mint: 'bg-mint/16 text-mint-deep',
}

function ProjectMedia({ project }) {
  const { media, title } = project

  return (
    <div className="relative w-full aspect-video overflow-hidden rounded-[1.5rem] bg-[#1C1A2E]">
      {media.type === 'video' ? (
        <video
          src={media.src}
          className="absolute inset-0 h-full w-full object-cover object-center"
          controls
          muted
          playsInline
          preload="metadata"
        >
          Your browser does not support embedded video.
        </video>
      ) : (
        <img
          src={media.src}
          alt={`${title} preview`}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
      )}
    </div>
  )
}

function TagPill({ children, className = '' }) {
  return (
    <span className={`rounded-full border border-ink/14 px-3 py-1.5 text-[13px] font-medium text-ink/75 ${className}`}>
      {children}
    </span>
  )
}

function ProjectCard({ project, index }) {
  const mediaFirst = index % 2 === 0

  return (
    <motion.article
      {...reveal()}
      className={`glass-card rounded-[2rem] p-4 sm:p-5 lg:p-6 ${
        project.variant === 'client' ? 'border-coral/45 shadow-[0_30px_70px_-34px_rgba(255,122,92,0.35)]' : ''
      }`}
    >
      <div className="grid items-center gap-8 lg:grid-cols-[1.2fr_0.9fr] lg:gap-10">
        <div className={mediaFirst ? '' : 'lg:order-2'}>
          <ProjectMedia project={project} />
        </div>
        <div className={`flex flex-col gap-4 ${mediaFirst ? '' : 'lg:order-1'}`}>
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-heading text-sm font-bold text-ink/40">{project.index}</span>
            {project.badges.map((b) => (
              <span key={b.label} className={`rounded-full px-3.5 py-1.5 text-[13px] font-semibold ${badgeTone[b.tone]}`}>
                {b.label}
              </span>
            ))}
          </div>
          <h3 className="m-0 font-heading text-[clamp(24px,2.4vw,32px)] font-bold tracking-tight">{project.title}</h3>
          <p className="m-0 text-base leading-[1.65] text-ink/75">{project.description}</p>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <TagPill key={tag}>{tag}</TagPill>
            ))}
          </div>
        </div>
      </div>
    </motion.article>
  )
}

export default function Work() {
  return (
    <section
      id="work"
      aria-label="Selected Work"
      className="scroll-mt-[110px] bg-gradient-to-b from-[#F0EEF7]/0 via-[#F0EEF7]/85 to-[#F0EEF7]/0 px-6 py-24"
    >
      <div className="mx-auto flex max-w-[1240px] flex-col gap-11">
        <motion.div {...reveal()} className="flex flex-col gap-2.5">
          <span className="text-[13px] font-bold uppercase tracking-[0.16em] text-purple">Selected Work</span>
          <h2 className="m-0 font-heading text-[clamp(30px,3.6vw,46px)] font-bold tracking-tight">Five worlds, built end to end</h2>
        </motion.div>

        <div className="flex flex-col gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
