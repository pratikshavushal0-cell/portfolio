import { Navigate, useParams } from 'react-router-dom'
import { ArrowIcon } from '../components/Icons'
import {
  CaseCards,
  CaseHero,
  CaseLayout,
  CaseSection,
  CaseStats,
  ExternalCutBtn,
  InternalCutBtn,
} from './CaseStudy'

const GH = 'https://github.com/pratikshabhusal/'

const PROJECT_DETAILS = {
  notice_board: {
    name: 'Academia Digital Notice Board',
    eyebrow: 'Web App · React · 2026',
    title: (
      <>
        Academia
        <br />
        <em>Digital Notice Board</em>
      </>
    ),
    lede: 'A digital notice board for Academia International College, Kathmandu. Students and staff can view college announcements in real time, all in one place.',
    tags: ['React', 'Vite', 'Vercel'],
    img: 'noticeboard',
    imgExt: 'jpg',
    alt: 'Academia Digital Notice Board interface',
    live: 'https://noticeboard-blush.vercel.app',
    sections: [
      {
        label: 'What it does',
        title: 'Key features',
        cards: [
          {
            icon: 'paper',
            title: 'Real-time notices',
            desc: 'Announcements are displayed as they are posted, so students always see the latest information.',
          },
          {
            icon: 'users',
            title: 'College-focused',
            desc: 'Built specifically for Academia International College and its students.',
          },
          {
            icon: 'code',
            title: 'React & Vite',
            desc: 'A fast, modern front-end stack that keeps load times low.',
          },
        ],
      },
    ],
    stack: ['React', 'Vite', 'Vercel'],
  },
  c_coursework: {
    name: 'C Programming Coursework',
    eyebrow: 'Academic · C · 2026',
    title: (
      <>
        C Programming
        <br />
        <em>Coursework</em>
      </>
    ),
    lede: 'A collection of beginner-level C programming exercises completed as part of my BSc CSIT coursework, practising input and output, conditional statements, loops and basic problem-solving.',
    tags: ['C', 'Academic', 'BSc CSIT'],
    img: 'c-coursework',
    alt: 'Illustrated C programming coursework code preview',
    sections: [
      {
        label: 'Topics covered',
        title: 'What I practised',
        cards: [
          {
            icon: 'code',
            title: 'Input & output',
            desc: 'Reading values from the user and displaying clear program results.',
          },
          {
            icon: 'terminal',
            title: 'Conditions & decisions',
            desc: 'Using if/else statements to solve even/odd, leap-year and greatest-number problems.',
          },
          {
            icon: 'paper',
            title: 'Loops & calculations',
            desc: 'Applying repetition and arithmetic to beginner-level programming exercises.',
          },
        ],
      },
    ],
    stack: ['C', 'GCC'],
  },
}

export default function ProjectDetail() {
  const { slug } = useParams()
  const project = PROJECT_DETAILS[slug]
  if (!project) return <Navigate to="/#projects" replace />

  const heroActions = (
    <>
      {project.live && (
        <ExternalCutBtn href={project.live} solid>
          {project.liveLabel || 'Live site'}
        </ExternalCutBtn>
      )}
      {project.code && !project.live && (
        <ExternalCutBtn href={project.code} solid>
          Source code
        </ExternalCutBtn>
      )}
      {project.related && (
        <InternalCutBtn to={project.related.to} solid={!project.live && !project.code}>
          {project.related.label}
        </InternalCutBtn>
      )}
    </>
  )

  return (
    <CaseLayout
      key={slug}
      title={project.name}
      accent="#0a7a8c"
      crumb={`Project · ${project.name}`}
      end={{
        title: (
          <>
            More
            <br />
            projects.
          </>
        ),
        sub:
          project.live || project.code
            ? 'Try it yourself, read the code, or head back for the rest of my work.'
            : 'Head back to the portfolio for the rest of my work.',
        actions: (
          <>
            {project.live && (
              <ExternalCutBtn href={project.live} solid>
                {project.liveLabel || 'Live site'}
              </ExternalCutBtn>
            )}
            <a href="/#projects" className={`cut-btn${project.live ? '' : ' is-solid'}`}>
              All projects <ArrowIcon />
            </a>
          </>
        ),
      }}
    >
      <CaseHero
        eyebrow={project.eyebrow}
        title={project.title}
        lede={project.lede}
        tags={project.tags}
        actions={project.live || project.code || project.related ? heroActions : null}
        media={
          <figure className="case-media">
            <div className="case-frame">
              <img
                src={`/img/${project.img}-1200.${project.imgExt || 'webp'}`}
                srcSet={`/img/${project.img}-640.${project.imgExt || 'webp'} 640w, /img/${project.img}-1200.${project.imgExt || 'webp'} 1200w`}
                sizes="(max-width: 960px) 92vw, 45vw"
                width="1200"
                height="630"
                alt={project.alt}
                fetchPriority="high"
              />
            </div>
          </figure>
        }
      />

      {project.stats && <CaseStats items={project.stats} />}

      {project.embed && (
        <CaseSection
          label={project.embed.label}
          title={project.embed.title}
          sub={project.embed.sub}
        >
          <div
            className="case-frame case-embed"
            style={{
              aspectRatio: project.embed.ratio,
              maxWidth: project.embed.maxWidth,
            }}
          >
            <iframe
              src={project.embed.src}
              title={project.embed.frameTitle}
              loading="lazy"
              allowFullScreen
              allow="fullscreen"
            />
          </div>
        </CaseSection>
      )}

      {project.sections.map((sec) => (
        <CaseSection key={sec.title} label={sec.label} title={sec.title} sub={sec.sub}>
          <CaseCards items={sec.cards} cols={sec.cols} />
        </CaseSection>
      ))}

      <CaseSection label="Stack" title="Built with">
        <ul className="case-stack">
          {project.stack.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>
      </CaseSection>
    </CaseLayout>
  )
}
