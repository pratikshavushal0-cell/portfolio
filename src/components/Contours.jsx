export const CONTOUR_PATHS = (() => {
  const centers = [
    [260, 250, 1],
    [1180, 190, 0.8],
    [900, 760, 1.15],
  ]
  const paths = []
  centers.forEach(([cx, cy, scale], idx) => {
    for (let ring = 1; ring <= 7; ring++) {
      const base = ring * 46 * scale
      let d = ''
      for (let step = 0; step <= 64; step++) {
        const theta = (step / 64) * Math.PI * 2
        const r =
          base *
          (1 +
            0.16 * Math.sin(theta * 3 + idx * 2 + ring * 0.35) +
            0.08 * Math.cos(theta * 5 - idx))
        const x = (cx + Math.cos(theta) * r * 1.25).toFixed(1)
        const y = (cy + Math.sin(theta) * r).toFixed(1)
        d += `${step ? 'L' : 'M'}${x} ${y}`
      }
      paths.push(`${d}Z`)
    }
  })
  return paths
})()

export function Contours({ className = 'contours' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      {CONTOUR_PATHS.map((d, i) => (
        <path key={i} d={d} />
      ))}
    </svg>
  )
}
