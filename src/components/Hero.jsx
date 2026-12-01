import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Contours } from './Contours'
import { ArrowIcon, HERO_ICON_PATHS, SvgIcon } from './Icons'
import { PROJECTS, SKILLS } from '../data/portfolioData'

const SPARK_DATA = [26.6, 27.8, 29.2, 30.1, 29.9, 29, 28.5, 28.4, 28.1, 27.7, 27.1, 26.3]

const portraitSrc = (name) => ({
  src: `/img/${name}-933.webp`,
  srcSet: `/img/${name}-600.webp 600w, /img/${name}-933.webp 933w`,
})

const PORTRAIT_SIZES = '(max-width: 1024px) 100vw, 90vh'

function HeroMeta({ where }) {
  return (
    <ul className={`hero-meta hero-meta-${where}`}>
      <li>
        <SvgIcon d={HERO_ICON_PATHS.pin} />
        Kathmandu, Nepal
      </li>
      <li>
        <SvgIcon d={HERO_ICON_PATHS.cap} />
        BSc CSIT student at Academia International College
      </li>
      <li>
        <SvgIcon d={HERO_ICON_PATHS.code} />
        Web development &amp; AI
      </li>
    </ul>
  )
}

export function Hero() {
  const [isRevealing, setIsRevealing] = useState(false)

  // Move only the alternate image's CSS mask. The original photograph is
  // always rendered as a normal img element underneath it.
  const handlePortraitPointerMove = (event) => {
    const bounds = event.currentTarget.getBoundingClientRect()
    const x = Math.max(0, Math.min(bounds.width, event.clientX - bounds.left))
    const y = Math.max(0, Math.min(bounds.height, event.clientY - bounds.top))
    event.currentTarget.style.setProperty('--reveal-x', `${x}px`)
    event.currentTarget.style.setProperty('--reveal-y', `${y}px`)
    setIsRevealing(true)
  }

  const handlePortraitPointerLeave = () => {
    setIsRevealing(false)
  }

  const maxSpark = Math.max(...SPARK_DATA)
  const minSpark = Math.min(...SPARK_DATA)
  const sparkPoints = SPARK_DATA.map(
    (val, idx) =>
      `${(idx / (SPARK_DATA.length - 1)) * 100}, ${
        28 - ((val - minSpark) / (maxSpark - minSpark)) * 24
      }`
  ).join(' ')

  return (
    <section id="top" className="hero">
      <Contours className="hero-contours" />
      <div className="hero-intro">
        <h1 className="hero-name">
          <span>Pratiksha</span> <span>Bhusal</span>
        </h1>
        <HeroMeta where="top" />
      </div>

      <div className="hero-stage">
        <div
          className={`hero-portrait${isRevealing ? ' is-revealing' : ''}`}
          onPointerMove={handlePortraitPointerMove}
          onPointerLeave={handlePortraitPointerLeave}
          onPointerCancel={handlePortraitPointerLeave}
        >
          <img
            className="layer-photo"
            {...portraitSrc('hero-photo')}
            sizes={PORTRAIT_SIZES}
            width="933"
            height="1400"
            alt="Portrait of Pratiksha Bhusal"
            fetchPriority="high"
            draggable="false"
          />
          <img
            className="layer-alt"
            {...portraitSrc('hero-chrome')}
            sizes={PORTRAIT_SIZES}
            width="933"
            height="1400"
            alt=""
            aria-hidden="true"
            draggable="false"
          />
        </div>
      </div>

      <aside className="hero-panels" aria-label="At a glance">
        <div className="hud">
          <p className="hud-label">Currently</p>
          <p className="hud-title">BSc CSIT student</p>
          <p className="hud-sub">Academia International College, Kathmandu</p>
        </div>

        <Link to="/project/notice_board" className="hud hud-link">
          <p className="hud-label">Latest project</p>
          <p className="hud-title">Digital Notice Board</p>
          <p className="hud-sub">React · 2026</p>
          <svg
            className="hud-spark"
            viewBox="0 0 100 30"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <polyline points={sparkPoints} />
          </svg>
        </Link>

        <div className="hud">
          <p className="hud-label">At a glance</p>
          <dl className="hud-stats">
            <div>
              <dt>Projects</dt>
              <dd>{PROJECTS.length}</dd>
            </div>
            <div>
              <dt>Skills</dt>
              <dd>{SKILLS.length}</dd>
            </div>
            <div>
              <dt>Interests</dt>
              <dd>3</dd>
            </div>
          </dl>
        </div>
      </aside>

      <div className="hero-bar">
        <HeroMeta where="bar" />
        <div style={{ gridColumn: 3, justifySelf: 'end' }}>
          <a href="#projects" className="hero-cta">
            View projects <ArrowIcon />
          </a>
        </div>
      </div>
    </section>
  )
}
