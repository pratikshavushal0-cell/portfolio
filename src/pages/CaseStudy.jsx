import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Contours } from '../components/Contours'
import { ArrowIcon, BackArrowIcon, CASE_ICON_PATHS, SvgIcon } from '../components/Icons'
import '../styles/CaseStudy.css'

export function CaseLayout({ title, accent, crumb, children, end }) {
  useEffect(() => {
    window.scrollTo(0, 0)
    document.title = `${title} | Pratiksha Bhusal`
  }, [title])

  return (
    <div className="case" style={{ '--accent': accent }}>
      <Contours />
      <header className="case-bar">
        <div className="case-wrap">
          <Link to="/" className="case-back">
            <BackArrowIcon />
            Portfolio
          </Link>
          <Link to="/" className="cond case-brand">
            Pratiksha Bhusal
          </Link>
          <span className="case-crumb">{crumb}</span>
        </div>
      </header>
      <main className="case-wrap">{children}</main>
      {end && (
        <section className="case-end tone tone-ink" style={{ '--accent': '#ffd43b' }}>
          <div className="case-wrap">
            <div>
              <h2 className="cond">{end.title}</h2>
              {end.sub && <p>{end.sub}</p>}
            </div>
            <div className="case-actions">{end.actions}</div>
          </div>
        </section>
      )}
    </div>
  )
}

export function CaseHero({ eyebrow, title, lede, tags, actions, media }) {
  return (
    <section className="case-hero">
      <div className="case-in">
        <p className="hud-label case-eyebrow" style={{ '--i': 0 }}>
          {eyebrow}
        </p>
        <h1 className="cond case-title" style={{ '--i': 1 }}>
          {title}
        </h1>
        <p className="case-lede" style={{ '--i': 2 }}>
          {lede}
        </p>
        {tags && (
          <ul className="tags" style={{ '--i': 3 }}>
            {tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        )}
        {actions && (
          <div className="case-actions" style={{ '--i': 4 }}>
            {actions}
          </div>
        )}
      </div>
      <div className="case-in">
        <div style={{ '--i': 2 }}>{media}</div>
      </div>
    </section>
  )
}

export function CaseSection({ label, title, sub, children }) {
  return (
    <section className="case-sec">
      <div className="case-sec-head">
        <div>
          <p className="hud-label">{label}</p>
          <h2 className="cond">{title}</h2>
        </div>
        {sub && <p>{sub}</p>}
      </div>
      {children}
    </section>
  )
}

export function CaseStats({ items }) {
  return (
    <div className="case-stats" style={{ '--n': items.length }}>
      {items.map((item) => (
        <div key={item.label} className="hud case-stat">
          <b className="cond">{item.value}</b>
          <span>{item.label}</span>
        </div>
      ))}
    </div>
  )
}

export function CaseCards({ items, cols = 3 }) {
  return (
    <div className="case-grid" style={{ '--cols': cols }}>
      {items.map((item) => (
        <article key={item.title} className="hud case-card">
          {item.icon && (
            <span className="case-card-icon">
              <SvgIcon d={CASE_ICON_PATHS[item.icon]} />
            </span>
          )}
          <h3 className="cond">{item.title}</h3>
          <p>{item.desc}</p>
        </article>
      ))}
    </div>
  )
}

export function ExternalCutBtn({ href, children, solid }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`cut-btn${solid ? ' is-solid' : ''}`}
    >
      {children} <ArrowIcon />
    </a>
  )
}

export function InternalCutBtn({ to, children, solid }) {
  return (
    <Link to={to} className={`cut-btn${solid ? ' is-solid' : ''}`}>
      {children} <ArrowIcon />
    </Link>
  )
}
