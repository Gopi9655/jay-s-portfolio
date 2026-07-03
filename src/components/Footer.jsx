import { siteMeta } from '../data/portfolio'

export default function Footer() {
  return (
    <footer className="flex flex-col items-center gap-3 px-6 pb-11 pt-9 text-center">
      <p className="m-0 text-sm leading-[1.7] text-ink/55">
        © 2026 Jay Prakash Chakara · Coventry, UK · MA Virtual and Augmented Reality, Coventry University
      </p>
      <nav aria-label="Social links" className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-sm font-medium">
        <a href={`mailto:${siteMeta.email}`} className="text-ink/60 no-underline hover:text-purple">
          Email
        </a>
        {siteMeta.linkedinUrl && (
          <a href={siteMeta.linkedinUrl} target="_blank" rel="noreferrer" className="text-ink/60 no-underline hover:text-purple">
            LinkedIn
          </a>
        )}
      </nav>
    </footer>
  )
}
