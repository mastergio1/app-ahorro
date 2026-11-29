import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, type ReactNode } from 'react'
import { getAsset } from '../data/assets'
import { META_EJEMPLO, SALDO_INICIAL, type Goal } from '../data/user'
import { appFee, fractionFor, toCents, validateAmount } from '../lib/finance'
import { parseAmount } from '../lib/format'
import { MONTO_MINIMO } from '../config'
import { GUIDED_STEPS } from './guided'
import type { DemoState, Order, Route } from './types'

const STORAGE_KEY = 'demo-progreso-v1'

const initialState = (): DemoState => ({
  route: { screen: 'welcome' },
  onboardingDone: false,
  completedLessons: [],
  goals: [META_EJEMPLO()],
  balance: SALDO_INICIAL,
  holdings: [],
  orders: [],
  buyAmount: String(MONTO_MINIMO),
  guidedStep: null,
})

/** Lee el progreso guardado. Si algo falla (modo privado, datos corruptos), arranca de cero. */
const loadState = (): DemoState => {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return initialState()
    const parsed = JSON.parse(raw) as Partial<DemoState>
    const base = initialState()
    const merged: DemoState = { ...base, ...parsed }
    if (!merged.route || typeof merged.route.screen !== 'string') merged.route = base.route
    if (!Array.isArray(merged.goals)) merged.goals = base.goals
    if (!Array.isArray(merged.holdings)) merged.holdings = []
    if (!Array.isArray(merged.orders)) merged.orders = []
    if (!Array.isArray(merged.completedLessons)) merged.completedLessons = []
    if (typeof merged.balance !== 'number') merged.balance = base.balance
    if (merged.guidedStep !== null && (typeof merged.guidedStep !== 'number' || !GUIDED_STEPS[merged.guidedStep])) {
      merged.guidedStep = null
    }
    return merged
  } catch {
    return initialState()
  }
}

const saveState = (state: DemoState) => {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    /* Sin almacenamiento disponible: la demo sigue funcionando en memoria. */
  }
}

const clearState = () => {
  try {
    window.localStorage.removeItem(STORAGE_KEY)
  } catch {
    /* nada que hacer */
  }
}

type Action =
  | { type: 'navigate'; route: Route }
  | { type: 'completeOnboarding' }
  | { type: 'completeLesson'; id: string }
  | { type: 'addGoal'; goal: Goal }
  | { type: 'updateGoal'; id: string; patch: Partial<Goal> }
  | { type: 'contribute'; id: string; amount: number }
  | { type: 'setBuyAmount'; value: string }
  | { type: 'buy'; ticker: string; amount: number }
  | { type: 'guided'; step: number | null }
  | { type: 'reset' }

let orderSeq = 0

const applyBuy = (state: DemoState, ticker: string, amount: number): DemoState => {
  const asset = getAsset(ticker)
  const fee = appFee(amount)
  const shares = fractionFor(amount, asset.price)
  orderSeq += 1
  const order: Order = {
    id: `ord-${Date.now().toString(36)}-${orderSeq}`,
    ticker,
    amount,
    fee,
    price: asset.price,
    shares,
  }
  const existing = state.holdings.find((h) => h.ticker === ticker)
  const holdings = existing
    ? state.holdings.map((h) =>
        h.ticker === ticker ? { ...h, shares: h.shares + shares, invested: toCents(h.invested + amount) } : h,
      )
    : [...state.holdings, { ticker, shares, invested: amount }]
  return {
    ...state,
    holdings,
    orders: [...state.orders, order],
    balance: toCents(state.balance - amount - fee),
    route: { screen: 'invest', view: 'confirm', ticker, orderId: order.id },
  }
}

function reducer(state: DemoState, action: Action): DemoState {
  switch (action.type) {
    case 'navigate':
      return { ...state, route: action.route }
    case 'completeOnboarding':
      return { ...state, onboardingDone: true }
    case 'completeLesson':
      return state.completedLessons.includes(action.id)
        ? state
        : { ...state, completedLessons: [...state.completedLessons, action.id] }
    case 'addGoal':
      return { ...state, goals: [...state.goals, action.goal] }
    case 'updateGoal':
      return { ...state, goals: state.goals.map((g) => (g.id === action.id ? { ...g, ...action.patch } : g)) }
    case 'contribute':
      return {
        ...state,
        goals: state.goals.map((g) =>
          g.id === action.id ? { ...g, saved: toCents(Math.min(g.target, g.saved + action.amount)) } : g,
        ),
      }
    case 'setBuyAmount':
      return { ...state, buyAmount: action.value }
    case 'buy':
      return applyBuy(state, action.ticker, action.amount)
    case 'guided': {
      if (action.step === null) return { ...state, guidedStep: null }
      const step = GUIDED_STEPS[action.step]
      if (!step) return state
      let next: DemoState = { ...state, guidedStep: action.step }
      // A partir de "Inicio", la cuenta ya está verificada.
      if (step.route.screen !== 'welcome' && step.route.screen !== 'onboarding') next.onboardingDone = true
      const alreadyBuying = state.route.screen === 'invest' && state.route.view === 'buy'
      if (step.route.view === 'buy' && alreadyBuying) {
        // Sub-paso dentro de la misma pantalla de compra: se conserva el monto y la ruta.
        return next
      }
      if (step.route.view === 'buy') {
        // Al llegar a la compra en la demo guiada se muestra el ejemplo de $5.
        next.buyAmount = String(MONTO_MINIMO)
      }
      if (step.route.view === 'confirm') {
        const ticker = state.route.ticker ?? step.route.ticker ?? 'VOO'
        if (state.route.screen === 'invest' && state.route.view === 'buy') {
          // Se confirma la compra que está en pantalla.
          const typed = parseAmount(state.buyAmount)
          const amount = validateAmount(typed, state.balance) === null ? typed : MONTO_MINIMO
          return { ...applyBuy(next, ticker, amount), guidedStep: action.step }
        }
        if (state.route.screen === 'invest' && state.route.view === 'confirm') return next
        const last = state.orders[state.orders.length - 1]
        if (last) return { ...next, route: { screen: 'invest', view: 'confirm', ticker: last.ticker, orderId: last.id } }
        return { ...applyBuy(next, 'VOO', MONTO_MINIMO), guidedStep: action.step }
      }
      next = { ...next, route: step.route }
      return next
    }
    case 'reset':
      return initialState()
  }
}

interface DemoContextValue {
  state: DemoState
  navigate: (route: Route) => void
  completeOnboarding: () => void
  completeLesson: (id: string) => void
  addGoal: (goal: Goal) => void
  updateGoal: (id: string, patch: Partial<Goal>) => void
  contribute: (id: string, amount: number) => void
  setBuyAmount: (value: string) => void
  buy: (ticker: string, amount: number) => void
  startGuided: () => void
  stopGuided: () => void
  guidedNext: () => void
  guidedPrev: () => void
  goToGuided: (step: number) => void
  reset: () => void
}

/** Si el presentador navega por su cuenta durante la demo guiada, el contador de pasos lo sigue. */
const matchGuidedStep = (route: Route, current: number): number => {
  const matches = GUIDED_STEPS.map((step, i) => ({ step, i })).filter(({ step }) => {
    const r = step.route
    if (r.screen !== route.screen) return false
    if (r.screen === 'invest') return (r.view ?? 'list') === (route.view ?? 'list')
    if (r.screen === 'learn') return Boolean(r.lessonId) === Boolean(route.lessonId)
    return true
  })
  if (matches.length === 0) return current
  return matches.reduce((best, m) => (Math.abs(m.i - current) < Math.abs(best.i - current) ? m : best)).i
}

const reducerWithGuide = (state: DemoState, action: Action): DemoState => {
  const next = reducer(state, action)
  if (action.type === 'guided' || action.type === 'reset' || next.guidedStep === null || next.route === state.route) return next
  return { ...next, guidedStep: matchGuidedStep(next.route, next.guidedStep) }
}

const DemoContext = createContext<DemoContextValue | null>(null)

export function DemoProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducerWithGuide, undefined, loadState)

  useEffect(() => {
    saveState(state)
  }, [state])

  const navigate = useCallback((route: Route) => dispatch({ type: 'navigate', route }), [])
  const goToGuided = useCallback((step: number) => dispatch({ type: 'guided', step }), [])

  const value = useMemo<DemoContextValue>(
    () => ({
      state,
      navigate,
      completeOnboarding: () => dispatch({ type: 'completeOnboarding' }),
      completeLesson: (id) => dispatch({ type: 'completeLesson', id }),
      addGoal: (goal) => dispatch({ type: 'addGoal', goal }),
      updateGoal: (id, patch) => dispatch({ type: 'updateGoal', id, patch }),
      contribute: (id, amount) => dispatch({ type: 'contribute', id, amount }),
      setBuyAmount: (v) => dispatch({ type: 'setBuyAmount', value: v }),
      buy: (ticker, amount) => dispatch({ type: 'buy', ticker, amount }),
      startGuided: () => {
        dispatch({ type: 'reset' })
        dispatch({ type: 'guided', step: 0 })
      },
      stopGuided: () => dispatch({ type: 'guided', step: null }),
      guidedNext: () => {
        const cur = state.guidedStep ?? -1
        if (cur < GUIDED_STEPS.length - 1) goToGuided(cur + 1)
      },
      guidedPrev: () => {
        const cur = state.guidedStep ?? 0
        if (cur > 0) goToGuided(cur - 1)
      },
      goToGuided,
      reset: () => {
        clearState()
        dispatch({ type: 'reset' })
      },
    }),
    [state, navigate, goToGuided],
  )

  return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>
}

export function useDemo(): DemoContextValue {
  const ctx = useContext(DemoContext)
  if (!ctx) throw new Error('useDemo debe usarse dentro de DemoProvider')
  return ctx
}
