import { COMISIONES, MONTO_MINIMO } from '../config'

/** Redondeo a centavos. */
export const toCents = (n: number): number => Math.round(n * 100) / 100

/** Fracción de acción que se obtiene con un monto. */
export const fractionFor = (amount: number, price: number): number => amount / price

/** Comisión en una casa de bolsa tradicional (rango 4–5%). */
export const traditionalFee = (amount: number) => ({
  min: toCents(amount * COMISIONES.tradicionalMin),
  max: toCents(amount * COMISIONES.tradicionalMax),
})

/** Comisión ilustrativa de la app (sujeta a definición). */
export const appFee = (amount: number): number => toCents(amount * COMISIONES.app)

export type AmountError = 'vacio' | 'minimo' | 'saldo' | null

export const validateAmount = (amount: number, balance: number): AmountError => {
  if (!Number.isFinite(amount) || amount <= 0) return 'vacio'
  if (amount < MONTO_MINIMO) return 'minimo'
  if (amount + appFee(amount) > balance + 1e-9) return 'saldo'
  return null
}

/** Semanas restantes hasta la fecha objetivo (mínimo 1). */
export const weeksUntil = (isoDate: string, from: Date = new Date()): number => {
  const target = new Date(`${isoDate}T12:00:00`)
  const today = new Date(from.getFullYear(), from.getMonth(), from.getDate(), 12)
  const days = Math.round((target.getTime() - today.getTime()) / (24 * 60 * 60 * 1000))
  return Math.max(1, Math.ceil(days / 7))
}

/** Aporte semanal sugerido para llegar a la meta en la fecha objetivo. */
export const weeklyContribution = (target: number, saved: number, isoDate: string, from?: Date): number => {
  const remaining = Math.max(0, target - saved)
  if (remaining === 0) return 0
  return Math.ceil((remaining / weeksUntil(isoDate, from)) * 100) / 100
}
