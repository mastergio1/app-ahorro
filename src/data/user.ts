/** Datos simulados del usuario de la demo. No se recolectan datos personales. */
export interface Goal {
  id: string
  name: string
  target: number
  saved: number
  /** Fecha objetivo en formato ISO (AAAA-MM-DD). */
  targetDate: string
}

/** Saldo simulado disponible en USD. */
export const SALDO_INICIAL = 120

/** Fecha local (AAAA-MM-DD) dentro de N semanas. */
const addWeeks = (weeks: number): string => {
  const d = new Date()
  d.setDate(d.getDate() + weeks * 7)
  const mm = String(d.getMonth() + 1).padStart(2, '0')
  const dd = String(d.getDate()).padStart(2, '0')
  return `${d.getFullYear()}-${mm}-${dd}`
}

export const META_EJEMPLO = (): Goal => ({
  id: 'meta-emergencia',
  name: 'Fondo de emergencia',
  target: 300,
  saved: 60,
  targetDate: addWeeks(12),
})

/** Opciones rápidas de plazo para una meta. */
export const PLAZOS = [
  { label: '8 semanas', weeks: 8 },
  { label: '12 semanas', weeks: 12 },
  { label: '6 meses', weeks: 26 },
]

export { addWeeks }
