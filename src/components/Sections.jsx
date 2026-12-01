import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Contours } from './Contours'
import { ArrowIcon, ChevronIcon, MedalIcon } from './Icons'
import {
  ACHIEVEMENTS,
  CONTACTS,
  PROJECTS,
  SKILLS,
  prefersReducedMotion,
  stagger,
} from '../data/portfolioData'

function SectionHead({ title, label, sub }) {
  return (
    <div className="sec-head" data-reveal="wipe">
      <h2 className="cond sec-title">{title}</h2>
      <div className="sec-meta" data-reveal="" style={stagger(1)}>
        <p className="hud-label">{label}</p>
        {sub && <p className="sec-sub">{sub}</p>}
      </div>
    </div>
  )
}

export function About() {
  return (
    <section id="about" className="section tone tone-ink">
      <Contours />
      <SectionHead title="About" label="Who I am" sub="Kathmandu, Nepal" />
      <div className="about">
        <div className="about-text">
          <p data-reveal="">
            I'm a BSc CSIT student at Academia International College in Kathmandu. I'm drawn to
            web development, artificial intelligence, and the broader world of computer science.
          </p>
          <p data-reveal="" style={stagger(1)}>
            I enjoy building things for the web and learning how technology works from the ground
            up. Right now I'm focused on growing as a developer, one project at a time.
          </p>
        </div>
        <dl className="facts">
          <div className="hud" data-reveal="" style={stagger(1)}>
            <dt className="hud-label">Studying</dt>
            <dd>BSc CSIT, Academia International College</dd>
          </div>
          <div className="hud" data-reveal="" style={stagger(2)}>
            <dt className="hud-label">Based in</dt>
            <dd>Kathmandu, Nepal</dd>
          </div>
          <div className="hud" data-reveal="" style={stagger(3)}>
            <dt className="hud-label">Interested in</dt>
            <dd>Web development &amp; AI</dd>
          </div>
          <div className="hud" data-reveal="" style={stagger(4)}>
            <dt className="hud-label">Looking for</dt>
            <dd>Internships &amp; collaborations</dd>
          </div>
        </dl>
      </div>
    </section>
  )
}

function Carousel({ images }) {
  const [current, setCurrent] = useState(0)
  const [paused, setPaused] = useState(false)
  const count = images.length

  useEffect(() => {
    if (count <= 1 || paused || prefersReducedMotion()) return
    const timer = setTimeout(() => setCurrent((c) => (c + 1) % count), 4500)
    return () => clearTimeout(timer)
  }, [current, paused, count])

  const step = (delta) => setCurrent((c) => (c + delta + count) % count)

  return (
    <div
      className="carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {images.map((img, idx) => (
        <img
          key={img.name}
          src={`/img/${img.name}-1080.${img.ext || 'webp'}`}
          srcSet={`/img/${img.name}-480.${img.ext || 'webp'} 480w, /img/${img.name}-1080.${img.ext || 'webp'} 1080w`}
          sizes="(max-width: 900px) 92vw, 46vw"
          alt={img.alt}
          aria-hidden={idx !== current}
          className={idx === current ? 'is-current' : undefined}
          style={img.pos ? { objectPosition: img.pos } : undefined}
          loading={idx === 0 ? undefined : 'lazy'}
          decoding="async"
        />
      ))}
      {count > 1 && (
        <div className="carousel-ui">
          <button
            type="button"
            className="carousel-btn"
            onClick={() => step(-1)}
            aria-label="Previous photo"
          >
            <ChevronIcon dir="left" />
          </button>
          <div className="carousel-dots">
            {images.map((img, idx) => (
              <button
                key={img.name}
                type="button"
                onClick={() => setCurrent(idx)}
                aria-label={`Photo ${idx + 1} of ${count}`}
                aria-current={idx === current}
                className={idx === current ? 'is-current' : undefined}
              />
            ))}
          </div>
          <button
            type="button"
            className="carousel-btn"
            onClick={() => step(1)}
            aria-label="Next photo"
          >
            <ChevronIcon dir="right" />
          </button>
        </div>
      )}
    </div>
  )
}

export function Achievements() {
  return (
    <section id="achievements" className="section">
      <Contours />
      <SectionHead title="Achievements" label="Project milestones" sub="Work built and deployed" />
      <ul className="achievements">
        {ACHIEVEMENTS.map((item) => (
          <li key={item.key} className="hud achievement" data-reveal="">
            <div className="achievement-media">
              <Carousel images={item.images} />
              <span className="achievement-badge">
                <MedalIcon />
                {item.badge}
              </span>
            </div>
            <div className="achievement-body">
              <p className="hud-label">{item.kicker}</p>
              <h3 className="cond">
                {item.place}
                <span>{item.event}</span>
              </h3>
              <p className="achievement-desc">{item.desc}</p>
              <dl className="achievement-facts">
                {item.facts.map((fact) => (
                  <div key={fact.label}>
                    <dt>{fact.label}</dt>
                    <dd>{fact.value}</dd>
                  </div>
                ))}
              </dl>
              <ul className="tags">
                {item.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
              <div className="achievement-actions">
                <Link to={item.link} className="cut-btn is-solid">
                  Read the story <ArrowIcon />
                </Link>
                {item.related && (
                  <Link to={item.related.url} className="venture-detail">
                    {item.related.label}
                  </Link>
                )}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

const SKILL_LABELS = { data: 'Data', build: 'Build', tools: 'Tools' }

export function Skills() {
  return (
    <section id="skills" className="section" data-reveal-style="scan">
      <Contours />
      <SectionHead title="Skills" label="What I work with" sub={`${SKILLS.length} areas`} />
      <div className="skills-grid">
        {SKILLS.map((skill, idx) => (
          <article key={skill.key} className="hud skill" data-reveal="" style={stagger(idx)}>
            <p className="hud-label">{SKILL_LABELS[skill.key]}</p>
            <h3 className="cond">{skill.title}</h3>
            <p className="skill-desc">{skill.desc}</p>
            <ul className="logos">
              {skill.tools.map(([name, iconSrc]) => (
                <li key={name}>
                  <img src={iconSrc} alt="" width="20" height="20" loading="lazy" decoding="async" />
                  <span>{name}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}

function ProjectCard({ project, index }) {
  return (
    <li className="project" data-reveal="" style={stagger(index % 2)}>
      <div className="project-media burn">
        <img
          src={project.img.src}
          srcSet={project.img.srcSet}
          sizes="(max-width: 900px) 92vw, 46vw"
          width="1200"
          height="630"
          alt={project.imgAlt}
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="project-row">
        <p className="hud-label">
          {project.type} · {project.year}
        </p>
        <h3 className="cond">{project.name}</h3>
      </div>
      <p className="project-desc">{project.desc}</p>
      {(project.path || project.url) && (
        <div className="project-actions">
          {project.path && (
            <Link to={project.path} className="cut-btn project-btn">
              Details <ArrowIcon />
            </Link>
          )}
          {project.url && (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="cut-btn"
            >
              Live site <ArrowIcon />
            </a>
          )}
        </div>
      )}
    </li>
  )
}

export function Projects() {
  return (
    <section id="projects" className="section">
      <Contours />
      <SectionHead title="Projects" />
      <ul className="projects-grid">
        {PROJECTS.map((project, idx) => (
          <ProjectCard key={project.name} project={project} index={idx} />
        ))}
      </ul>
    </section>
  )
}

export function Contact() {
  return (
    <section id="contact" className="section contact tone tone-ink" data-reveal-style="scan">
      <Contours />
      <div data-reveal="wipe">
        <h2 className="cond contact-title">
          Let's
          <br />
          work.
        </h2>
        <p className="contact-sub" data-reveal="" style={stagger(1)}>
          I'm open to internships, collaborations and learning opportunities.
        </p>
      </div>
      <ul className="contact-list">
        {CONTACTS.map((item, idx) => (
          <li key={item.label} data-reveal="" style={stagger(idx)}>
            <a
              className="hud"
              href={item.href}
              target={item.href.startsWith('http') ? '_blank' : undefined}
              rel="noopener noreferrer"
            >
              <span className="hud-label">{item.label}</span>
              <span className="contact-value">{item.value}</span>
              <ArrowIcon />
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
