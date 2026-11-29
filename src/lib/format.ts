/** Formato numérico en español (Venezuela): 1.234,56 */
const fmt = (min: number, max: number) =>
  new Intl.NumberFormat('es-VE', { minimumFractionDigits: min, maximumFractionDigits: max })

const usd2 = fmt(2, 2)
const shares4 = fmt(4, 4)
const pct = fmt(0, 1)

export const formatUSD = (n: number): string => `${n < 0 ? '−' : ''}$${usd2.format(Math.abs(n))}`
export const formatShares = (n: number): string => shares4.format(n)
export const formatPct = (ratio: number): string => `${pct.format(ratio * 100)}%`

export const formatDate = (iso: string): string =>
  new Intl.DateTimeFormat('es-VE', { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(`${iso}T12:00:00`))

/** Convierte lo que escribe el usuario ("5", "5,50", "5.5") a número. */
export const parseAmount = (raw: string): number => {
  const clean = raw.replace(/\s/g, '').replace(/\$/g, '')
  if (!clean) return NaN
  // Acepta coma o punto como separador decimal.
  const normalized = clean.includes(',') ? clean.replace(/\./g, '').replace(',', '.') : clean
  return Number(normalized)
}
