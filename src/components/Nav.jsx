import { useEffect, useState } from 'react'
import { ArrowIcon, MenuIcon } from './Icons'

const NAV_ITEMS = [
  { href: '#about', label: 'About' },
  { href: '#achievements', label: 'Achievements' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
]

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    let prevY = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 40)
      if (Math.abs(y - prevY) > 4) {
        const hide = y > 120 && y > prevY
        setHidden(hide)
        if (hide) setOpen(false)
      }
      prevY = y
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    const onPointerDown = (e) => {
      if (!e.target.closest('.nav')) setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('pointerdown', onPointerDown)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('pointerdown', onPointerDown)
    }
  }, [open])

  return (
    <header
      className={`nav${scrolled ? ' is-scrolled' : ''}${hidden ? ' is-hidden' : ''}${
        open ? ' is-open' : ''
      }`}
    >
      <a href="#top" className="nav-brand">
        Pratiksha Bhusal
      </a>
      <nav aria-label="Sections">
        <ul className="nav-links">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <a href={item.href} onClick={() => setOpen(false)}>
                {item.label}
              </a>
            </li>
          ))}
          <li className="nav-links-contact">
            <a href="#contact" onClick={() => setOpen(false)}>
              Contact <ArrowIcon />
            </a>
          </li>
        </ul>
      </nav>
      <div className="nav-end">
        <a href="#contact" className="nav-cta" onClick={() => setOpen(false)}>
          Contact <ArrowIcon />
        </a>
        <button
          type="button"
          className="nav-menu-btn"
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          <MenuIcon open={open} />
        </button>
      </div>
    </header>
  )
}
