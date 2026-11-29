/**
 * Series simuladas y deterministas (siempre iguales) para los gráficos.
 * No representan datos reales de mercado.
 */
const rng = (seed: number) => {
  let s = seed >>> 0
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0
    return s / 2 ** 32
  }
}

/** Serie que termina exactamente en `end`, con variaciones suaves. */
export function simulatedSeries(seed: number, end: number, points = 30, volatility = 0.012, drift = 0.002): number[] {
  const r = rng(seed)
  const raw: number[] = [1]
  for (let i = 1; i < points; i++) {
    const change = (r() - 0.5) * 2 * volatility + drift
    raw.push(raw[i - 1] * (1 + change))
  }
  const last = raw[raw.length - 1]
  return raw.map((v) => (v / last) * end)
}
