export function SvgIcon({ d }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d={d} />
    </svg>
  )
}

export function ArrowIcon() {
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  )
}

export function BackArrowIcon() {
  return <SvgIcon d="M19 12H5m6-6-6 6 6 6" />
}

export function ChevronIcon({ dir }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d={dir === 'left' ? 'm15 5-7 7 7 7' : 'm9 5 7 7-7 7'} />
    </svg>
  )
}

export function MenuIcon({ open }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d={open ? 'M6 6l12 12M18 6 6 18' : 'M4 7h16M4 12h16M4 17h16'} />
    </svg>
  )
}

export function CloseIcon() {
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  )
}

export function MedalIcon() {
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M8 3h8l-2 6h-4L8 3Zm4 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12Z" />
    </svg>
  )
}

export function CheckIcon() {
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="m5 13 4 4 10-10" />
    </svg>
  )
}

export const HERO_ICON_PATHS = {
  pin: 'M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Zm0-9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z',
  cap: 'M2 9l10-5 10 5-10 5L2 9Zm4 2.5V16c0 1.7 2.7 3 6 3s6-1.3 6-3v-4.5M22 9v6',
  code: 'm8 8-4 4 4 4m8-8 4 4-4 4m-2-11-4 14',
}

export const CASE_ICON_PATHS = {
  plan: 'M4 5h16M4 12h10M4 19h7m8-4 2 2-5 5-3-3',
  quiz: 'M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3m.1 4h0M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z',
  cards: 'M3 7h14v12H3zM7 3h14v12',
  timer: 'M12 13V9m-3-7h6M12 22a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z',
  target: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Zm0-5a5 5 0 1 0 0-10 5 5 0 0 0 0 10Zm0-4a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z',
  paper: 'M14 3H6v18h12V7l-4-4Zm0 0v4h4M9 13h6M9 17h4',
  mentor: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 9a7 7 0 0 1 14 0',
  news: 'M4 5h13v14H6a2 2 0 0 1-2-2V5Zm13 4h3v8a2 2 0 0 1-4 0M8 9h5M8 13h5',
  chart: 'M4 20V10m6 10V4m6 16v-7m4 7H2',
  lang: 'M4 5h8M8 3v2m2 0c0 4-3 7-6 8m2-4c1 2 3 3 5 3m3 9 4-10 4 10m-7-3h6',
  flag: 'M5 21V4m0 0h11l-2 4 2 4H5',
  hand: 'M9 11V5a2 2 0 0 1 4 0v6m0-2a2 2 0 0 1 4 0v4a7 7 0 0 1-7 7 6 6 0 0 1-5-3l-2-4a2 2 0 0 1 3-2l2 2',
  queue: 'M4 6h16M4 12h16M4 18h10',
  game: 'M6 9h4M8 7v4m7-1h.01M18 12h.01M7 5h10a5 5 0 0 1 5 5v2a5 5 0 0 1-9 3h-2a5 5 0 0 1-9-3v-2a5 5 0 0 1 5-5Z',
  code: 'm8 8-4 4 4 4m8-8 4 4-4 4m-2-11-4 14',
  book: 'M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2V5Zm0 14a2 2 0 0 1 2-2h13',
  robot: 'M12 3v3m-6 3h12v10H6zm3 4h.01M15 13h.01M9 17h6M3 12v3m18-3v3',
  cart: 'M3 4h2l2.4 11h11L21 8H6.5M9 20h.01M18 20h.01',
  lock: 'M6 11h12v10H6zm2 0V8a4 4 0 0 1 8 0v3',
  terminal: 'M4 5h16v14H4zm3 4 3 3-3 3m5 0h5',
  sound: 'M4 10v4h4l5 4V6L8 10H4Zm12-1a4 4 0 0 1 0 6',
  moon: 'M20 14A8 8 0 1 1 10 4a7 7 0 0 0 10 10Z',
  down: 'M12 4v14m-6-6 6 6 6-6M5 21h14',
  pause: 'M8 5v14m8-14v14',
  users: 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 10a7 7 0 0 1 14 0m1-10a3 3 0 1 0 0-6m2 16a6 6 0 0 0-3-5',
  signal: 'M5 12a10 10 0 0 1 14 0M8.5 15.5a5 5 0 0 1 7 0M12 19h.01',
}
