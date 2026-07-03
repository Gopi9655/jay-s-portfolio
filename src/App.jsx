import About from './components/About'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Media from './components/Media'
import Navbar from './components/Navbar'
import Skills from './components/Skills'
import Work from './components/Work'

function AmbientBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div
        className="absolute -left-[8%] -top-[12%] h-[55vw] w-[55vw] rounded-full blur-[60px]"
        style={{
          background: 'radial-gradient(circle at 40% 40%, rgba(109,75,255,0.16), rgba(109,75,255,0) 70%)',
          animation: 'blobDrift 26s ease-in-out infinite',
        }}
      />
      <div
        className="absolute -right-[14%] top-[18%] h-[48vw] w-[48vw] rounded-full blur-[60px]"
        style={{
          background: 'radial-gradient(circle at 60% 40%, rgba(255,122,92,0.14), rgba(255,122,92,0) 70%)',
          animation: 'blobDrift2 30s ease-in-out infinite',
        }}
      />
      <div
        className="absolute -bottom-[18%] left-[22%] h-[50vw] w-[50vw] rounded-full blur-[60px]"
        style={{
          background: 'radial-gradient(circle at 50% 50%, rgba(78,205,196,0.14), rgba(78,205,196,0) 70%)',
          animation: 'blobDrift 34s ease-in-out infinite reverse',
        }}
      />
    </div>
  )
}

function App() {
  return (
    <>
      <a
        href="#top"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-cream"
      >
        Skip to content
      </a>

      <AmbientBackground />
      <Navbar />

      <main id="top" className="relative z-[1]">
        <Hero />
        <About />
        <Work />
        <Media />
        <Skills />
        <Contact />
      </main>

      <Footer />
    </>
  )
}

export default App
