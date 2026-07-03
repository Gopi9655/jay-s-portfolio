import { siteMeta } from '../data/portfolio'

export default function CvLink({ className = '', onClick, children = 'Download CV' }) {
  if (!siteMeta.cvHref) {
    return (
      <span
        className={`${className} cursor-not-allowed opacity-60`}
        title="Add cv.pdf to the project's /public folder and set siteMeta.cvHref to activate this download"
        aria-disabled="true"
      >
        {children}
      </span>
    )
  }

  return (
    <a href={siteMeta.cvHref} download={siteMeta.cvFileName} onClick={onClick} className={className}>
      {children}
    </a>
  )
}
