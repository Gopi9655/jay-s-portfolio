const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Scroll-reveal props for framer-motion, disabled when the user prefers reduced motion.
export function reveal(overrides = {}) {
  if (prefersReducedMotion()) {
    return { initial: false }
  }

  return {
    initial: { opacity: 0, y: 32 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: { duration: 0.7, ease: [0.2, 0.7, 0.2, 1] },
    ...overrides,
  }
}
