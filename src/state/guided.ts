import type { Route } from './types'

/** Pasos de la demo guiada: recorre las 8 pantallas en orden (algunas con sub-pasos). */
export interface GuidedStep {
  /** Número de pantalla (1–8) que se muestra al presentador. */
  screen: number
  title: string
  /** Qué destacar en voz alta (guía para el presentador). */
  hint: string
  route: Route
  /** Elemento al que se desplaza la pantalla (id), para mostrar lo que queda más abajo. */
  focus?: string
}

export const GUIDED_STEPS: GuidedStep[] = [
  {
    screen: 1,
    title: 'Bienvenida',
    hint: 'Un camino de tres pasos: Aprende, Ahorra, Invierte.',
    route: { screen: 'welcome' },
  },
  {
    screen: 2,
    title: 'Registro simulado',
    hint: 'Residente en Venezuela: KYC, revisión SDN/PEP y origen de fondos, hechos por un socio regulado.',
    route: { screen: 'onboarding' },
  },
  {
    screen: 3,
    title: 'Inicio',
    hint: 'Saldo en USD, meta de ahorro y lección del día.',
    route: { screen: 'home' },
  },
  {
    screen: 4,
    title: 'Aprende',
    hint: '3 micro-lecciones con quiz; al completarlas se gana una insignia.',
    route: { screen: 'learn' },
  },
  {
    screen: 4,
    title: 'Aprende · lección',
    hint: 'Tarjetas cortas que se deslizan, en lenguaje simple.',
    route: { screen: 'learn', lessonId: 'accion' },
  },
  {
    screen: 5,
    title: 'Ahorra',
    hint: 'Meta con progreso y aporte semanal sugerido según la fecha.',
    route: { screen: 'save' },
  },
  {
    screen: 6,
    title: 'Invierte · activos',
    hint: '6 ETF y acciones de EE.UU., con precios ilustrativos.',
    route: { screen: 'invest', view: 'list' },
  },
  {
    screen: 6,
    title: 'Invierte · detalle',
    hint: 'Cada activo se explica en una frase.',
    route: { screen: 'invest', view: 'detail', ticker: 'VOO' },
  },
  {
    screen: 6,
    title: 'Invierte · compra desde $5',
    hint: 'Escribe el monto (mínimo $5) y ve al instante la fracción que obtienes.',
    route: { screen: 'invest', view: 'buy', ticker: 'VOO' },
  },
  {
    screen: 6,
    title: 'Invierte · comisiones y fondeo',
    hint: 'Comparador frente a una casa de bolsa tradicional y métodos de fondeo futuros.',
    route: { screen: 'invest', view: 'buy', ticker: 'VOO' },
    focus: 'comparador',
  },
  {
    screen: 6,
    title: 'Invierte · confirmación',
    hint: 'Compra simulada: no se mueve dinero real.',
    route: { screen: 'invest', view: 'confirm' },
  },
  {
    screen: 7,
    title: 'Portafolio',
    hint: 'Posiciones de la demo y evolución simulada.',
    route: { screen: 'portfolio' },
  },
  {
    screen: 8,
    title: '¿Cómo funciona?',
    hint: 'Arquitectura propuesta, en evaluación legal.',
    route: { screen: 'how' },
  },
]
