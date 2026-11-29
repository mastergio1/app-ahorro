import { useId } from 'react'

/** Gráfico de línea simple en SVG, sin librerías. Se usa solo con series simuladas. */
export function LineChart({
  data,
  height = 120,
  label,
}: {
  data: number[]
  height?: number
  /** Descripción accesible del gráfico. */
  label: string
}) {
  const id = useId().replace(/:/g, '')
  const width = 320
  const pad = 6
  const min = Math.min(...data)
  const max = Math.max(...data)
  const span = max - min || 1
  const pts = data.map((v, i) => {
    const x = pad + (i / (data.length - 1)) * (width - pad * 2)
    const y = pad + (1 - (v - min) / span) * (height - pad * 2)
    return [x, y] as const
  })
  const line = pts.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`).join(' ')
  const area = `${line} L${pts[pts.length - 1][0].toFixed(1)},${height} L${pts[0][0].toFixed(1)},${height} Z`
  const [lx, ly] = pts[pts.length - 1]

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="block h-auto w-full" role="img" aria-label={label}>
      <defs>
        <linearGradient id={`g-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--color-accent-500)" stopOpacity="0.22" />
          <stop offset="100%" stopColor="var(--color-accent-500)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={area} fill={`url(#g-${id})`} />
      <path
        d={line}
        fill="none"
        stroke="var(--color-accent-600)"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={1}
        className="chart-line"
      />
      <circle cx={lx} cy={ly} r="4.5" fill="var(--color-accent-600)" stroke="white" strokeWidth="2" />
    </svg>
  )
}
