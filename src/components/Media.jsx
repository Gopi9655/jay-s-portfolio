import { motion } from 'framer-motion'
import { media, mediaAssets } from '../data/portfolio'
import { reveal } from '../lib/motion'

export default function Media() {
  return (
    <section id="media" aria-label="Media Gallery" className="mx-auto flex max-w-[1240px] scroll-mt-[110px] flex-col gap-14 px-6 py-24">
      <motion.div {...reveal()} className="flex flex-col gap-2.5">
        <span className="text-[13px] font-bold uppercase tracking-[0.16em] text-purple">{media.eyebrow}</span>
        <h2 className="m-0 font-heading text-[clamp(30px,3.6vw,46px)] font-bold tracking-tight">{media.heading}</h2>
        <p className="m-0 max-w-[62ch] text-base text-ink/60">{media.subheading}</p>
      </motion.div>

      {/* Photos */}
      <motion.div {...reveal()} className="flex flex-col gap-[18px]">
        <h3 className="m-0 flex items-center gap-2.5 font-heading text-xl font-semibold">
          <span aria-hidden="true" className="inline-block h-2.5 w-2.5 rounded-[3px] bg-purple" />
          Photos
        </h3>
        <div className="grid gap-[18px] [grid-template-columns:repeat(auto-fit,minmax(min(260px,100%),1fr))]">
          {mediaAssets.photos.map((photo) => (
            <div
              key={photo.id}
              className="relative aspect-video w-full overflow-hidden rounded-[1.5rem] bg-[#1C1A2E] shadow-[0_18px_40px_-24px_rgba(28,26,46,0.25)] transition-transform hover:-translate-y-1"
            >
              <img
                src={photo.src}
                alt={photo.label}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover object-center"
              />
            </div>
          ))}
        </div>
      </motion.div>

      {/* Videos */}
      <motion.div {...reveal()} className="flex flex-col gap-[18px]">
        <h3 className="m-0 flex items-center gap-2.5 font-heading text-xl font-semibold">
          <span aria-hidden="true" className="inline-block h-2.5 w-2.5 rounded-full bg-coral" />
          Videos
        </h3>
        <div className="grid gap-[18px] [grid-template-columns:repeat(auto-fit,minmax(min(420px,100%),1fr))]">
          {mediaAssets.videos.map((video) => (
            <div key={video.id} className="flex flex-col gap-2">
              <div className="relative aspect-video w-full overflow-hidden rounded-[1.5rem] bg-[#1C1A2E] shadow-[0_18px_40px_-24px_rgba(28,26,46,0.3)]">
                <video
                  src={video.src}
                  controls
                  muted
                  playsInline
                  preload="metadata"
                  className="absolute inset-0 h-full w-full object-cover object-center"
                >
                  Your browser does not support embedded video.
                </video>
              </div>
              <span className="px-1.5 text-[13px] font-semibold text-ink/60">{video.label}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
