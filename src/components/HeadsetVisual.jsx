import { useEffect, useRef } from 'react'
import './Hero.css'
import { useReducedMotion } from '../hooks/useReducedMotion'

export default function HeadsetVisual() {
  const reduced = useReducedMotion()
  const visualRef = useRef(null)

  useEffect(() => {
    if (reduced) return undefined

    let target = { x: 0, y: 0 }
    let current = { x: 0, y: 0 }
    let raf = 0

    const onMove = (e) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1
      const ny = (e.clientY / window.innerHeight) * 2 - 1
      target = { x: ny * -9, y: nx * 11 }
    }

    const loop = () => {
      current.x += (target.x - current.x) * 0.055
      current.y += (target.y - current.y) * 0.055
      if (visualRef.current) {
        visualRef.current.style.transform = `rotateX(${current.x.toFixed(3)}deg) rotateY(${current.y.toFixed(3)}deg)`
      }
      raf = requestAnimationFrame(loop)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    raf = requestAnimationFrame(loop)

    return () => {
      window.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [reduced])

  return (
    <div
      role="img"
      aria-label="An original, generic mixed-reality headset floating in space, with three translucent glass interface panels drifting around it in indigo, coral, and mint light"
      className="hero-visual-frame"
    >
      <div ref={visualRef} className="hero-visual">
        <div aria-hidden="true" className="hero-glow" />

        <div className="headset-group">
          <div aria-hidden="true" className="headset-bridge" />
          <div aria-hidden="true" className="headset-temple headset-temple-left" />
          <div aria-hidden="true" className="headset-temple headset-temple-right" />
          <div aria-hidden="true" className="headset-visor">
            <span aria-hidden="true" className="headset-visor-seam" />
            <span aria-hidden="true" className="headset-visor-strip" />
            <span aria-hidden="true" className="headset-visor-sheen" />
          </div>
        </div>

        <div aria-hidden="true" className="hero-panel hero-panel--indigo">
          <div className="hero-panel-inner">
            <span className="block h-3 w-3 rounded" style={{ background: '#6D4BFF' }} />
            <span className="block h-[5px] w-[70%] rounded-sm" style={{ background: 'rgba(28,26,46,0.14)' }} />
            <span className="block h-[5px] w-[46%] rounded-sm" style={{ background: 'rgba(28,26,46,0.1)' }} />
          </div>
        </div>

        <div aria-hidden="true" className="hero-panel hero-panel--coral">
          <div className="hero-panel-inner">
            <span className="block h-[11px] w-[11px] rounded-full" style={{ background: '#FF7A5C' }} />
            <span className="block h-[5px] w-[60%] rounded-sm" style={{ background: 'rgba(28,26,46,0.14)' }} />
            <span className="block h-[5px] w-[40%] rounded-sm" style={{ background: 'rgba(28,26,46,0.1)' }} />
          </div>
        </div>

        <div aria-hidden="true" className="hero-panel hero-panel--mint">
          <div className="hero-panel-inner">
            <span className="block h-2 w-5 rounded" style={{ background: '#4ECDC4' }} />
            <span className="block h-[5px] w-[55%] rounded-sm" style={{ background: 'rgba(28,26,46,0.14)' }} />
          </div>
        </div>
      </div>

      <span aria-hidden="true" className="hero-particle" style={{ top: '6%', left: '10%', width: 10, height: 10, background: 'rgba(109,75,255,0.5)', animation: reduced ? 'none' : 'floatY 6s ease-in-out infinite' }} />
      <span aria-hidden="true" className="hero-particle" style={{ top: '18%', right: '4%', width: 7, height: 7, background: 'rgba(255,122,92,0.6)', animation: reduced ? 'none' : 'floatY2 5s ease-in-out infinite 0.8s' }} />
      <span aria-hidden="true" className="hero-particle" style={{ bottom: '12%', left: '2%', width: 8, height: 8, background: 'rgba(78,205,196,0.65)', animation: reduced ? 'none' : 'floatY 7.5s ease-in-out infinite 0.4s' }} />
      <span aria-hidden="true" className="hero-particle" style={{ bottom: '4%', right: '16%', width: 12, height: 12, borderRadius: 3, border: '2px solid rgba(109,75,255,0.4)', transform: 'rotate(24deg)', background: 'transparent', animation: reduced ? 'none' : 'floatY2 6.5s ease-in-out infinite 1.2s' }} />
      <span aria-hidden="true" className="hero-particle" style={{ top: '44%', left: '-4%', width: 6, height: 6, background: 'rgba(28,26,46,0.25)', animation: reduced ? 'none' : 'floatY 8s ease-in-out infinite 2s' }} />

      <div aria-hidden="true" className="hero-ground-shadow" />
    </div>
  )
}
