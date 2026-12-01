import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { Hero } from '../components/Hero'
import { Nav } from '../components/Nav'
import {
  About,
  Achievements,
  Contact,
  Projects,
  Skills,
} from '../components/Sections'
import { prefersReducedMotion } from '../data/portfolioData'

function useReveal() {
  useEffect(() => {
    if (prefersReducedMotion() || !('IntersectionObserver' in window)) return
    const root = document.documentElement
    root.classList.add('reveal-ready')
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            io.unobserve(entry.target)
          }
        })
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 }
    )
    document.querySelectorAll('[data-reveal]:not(.is-visible)').forEach((el) => io.observe(el))
    return () => {
      io.disconnect()
      root.classList.remove('reveal-ready')
    }
  }, [])
}

function useHashScroll() {
  const { hash } = useLocation()
  useEffect(() => {
    if (hash) {
      document
        .getElementById(decodeURIComponent(hash.slice(1)))
        ?.scrollIntoView({ behavior: 'instant', block: 'start' })
    }
  }, [hash])
}

export default function Home() {
  useEffect(() => {
    document.title = 'Pratiksha Bhusal | CSIT Student & Aspiring Developer'
  }, [])

  useReveal()
  useHashScroll()

  return (
    <div className="portfolio">
      <a href="#about" className="skip-link">
        Skip to content
      </a>
      <Nav />
      <main>
        <Hero />
        <div className="paper">
          <About />
          <Achievements />
          <Skills />
          <Projects />
          <Contact />
          <footer className="footer tone tone-ink">
            <span className="cond footer-name">Pratiksha Bhusal</span>
            <span>Built with React and Vite in Kathmandu</span>
          </footer>
        </div>
      </main>
    </div>
  )
}
