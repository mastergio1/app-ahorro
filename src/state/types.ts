import type { Goal } from '../data/user'

export type ScreenId = 'welcome' | 'onboarding' | 'home' | 'learn' | 'save' | 'invest' | 'portfolio' | 'how'

export type InvestView = 'list' | 'detail' | 'buy' | 'confirm'

export interface Route {
  screen: ScreenId
  /** Aprende: lección abierta. */
  lessonId?: string
  /** Invierte: sub-vista y activo. */
  view?: InvestView
  ticker?: string
  orderId?: string
}

export interface Holding {
  ticker: string
  shares: number
  invested: number
}

export interface Order {
  id: string
  ticker: string
  amount: number
  fee: number
  price: number
  shares: number
}

export interface DemoState {
  route: Route
  onboardingDone: boolean
  completedLessons: string[]
  goals: Goal[]
  balance: number
  holdings: Holding[]
  orders: Order[]
  /** Monto escrito en la pantalla de compra. */
  buyAmount: string
  /** Paso actual de la demo guiada (null = demo guiada apagada). */
  guidedStep: number | null
}
