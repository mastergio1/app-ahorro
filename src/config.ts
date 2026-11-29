/**
 * Configuración central del prototipo.
 * Cambia aquí el nombre de la app, el color de acento y las comisiones ilustrativas.
 */

/** {{NOMBRE_APP}}: nombre visible de la app en todas las pantallas y en la pestaña del navegador. */
export const NOMBRE_APP = 'Prototipo'

export const LEMA = 'Aprende · Ahorra · Invierte'

/** Texto del banner obligatorio, visible en todas las pantallas. */
export const BANNER_TEXTO = 'Prototipo de demostración · Datos simulados · No es una oferta de inversión'

/** Etiquetas de honestidad reutilizadas en toda la app. */
export const ETIQUETA_PRECIO = 'Precio ilustrativo'
export const ETIQUETA_COMISION = 'Ilustrativa, sujeta a definición'

/** Comisiones (todas ilustrativas). */
export const COMISIONES = {
  /** Rango de una casa de bolsa tradicional al comprar (4–5%). */
  tradicionalMin: 0.04,
  tradicionalMax: 0.05,
  /** Comisión ilustrativa de la app, sujeta a definición. */
  app: 0.005,
} as const

/** Monto mínimo de compra en USD. */
export const MONTO_MINIMO = 5

/**
 * Color de acento (verde jade). Contraste verificado AA:
 * 600 sobre blanco = 6,2:1 · 700 sobre 50 = 7,3:1.
 */
export const ACENTO = {
  50: '#EAF5F1',
  100: '#D2EBE3',
  200: '#A8D7C8',
  500: '#14876F',
  600: '#0B6E5B',
  700: '#085A4A',
  800: '#06463A',
} as const
