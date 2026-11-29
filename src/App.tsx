import { useEffect, useRef, useState } from 'react'
import { GUIDED_STEPS } from './state/guided'
import { DisclaimerBanner, StatusBar, TabBar } from './components/Chrome'
import { PhoneFrame } from './components/PhoneFrame'
import { PresenterBar, PresenterPanel } from './components/PresenterPanel'
import { useDemo } from './state/DemoContext'
import type { Route } from './state/types'
import { Welcome } from './screens/Welcome'
import { Onboarding } from './screens/Onboarding'
import { Home } from './screens/Home'
import { Learn } from './screens/Learn'
import { Save } from './screens/Save'
import { Invest } from './screens/Invest'
import { Portfolio } from './screens/Portfolio'
import { HowItWorks } from './screens/HowItWorks'

const routeKey = (r: Route) => [r.screen, r.view, r.ticker, r.lessonId, r.orderId].filter(Boolean).join('/')

const showsTabBar = (r: Route) => {
  if (r.screen === 'welcome' || r.screen === 'onboarding' || r.screen === 'how') return false
  if (r.screen === 'learn' && r.lessonId) return false
  if (r.screen === 'invest' && (r.view === 'buy' || r.view === 'confirm')) return false
  return true
}

function CurrentScreen({ route }: { route: Route }) {
  switch (route.screen) {
    case 'welcome':
      return <Welcome />
    case 'onboarding':
      return <Onboarding />
    case 'home':
      return <Home />
    case 'learn':
      return <Learn />
    case 'save':
      return <Save />
    case 'invest':
      return <Invest />
    case 'portfolio':
      return <Portfolio />
    case 'how':
      return <HowItWorks />
  }
}

/** La app dentro del teléfono: banner fijo, contenido con scroll y barra de pestañas. */
function AppScreen({ framed }: { framed: boolean }) {
  const { state } = useDemo()
  const route = state.route
  const mainRef = useRef<HTMLElement>(null)

  // En la demo guiada, cada paso empieza arriba o se desplaza a lo que hay que mostrar.
  useEffect(() => {
    if (state.guidedStep === null) return
    const focus = GUIDED_STEPS[state.guidedStep]?.focus
    const main = mainRef.current
    if (!main) return
    if (focus) {
      const el = document.getElementById(focus)
      if (el) main.scrollTo({ top: el.offsetTop - 12, behavior: 'smooth' })
    } else {
      main.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }, [state.guidedStep])

  return (
    <div className="flex h-full flex-col bg-canvas">
      {framed && <StatusBar />}
      <DisclaimerBanner />
      <main
        key={routeKey(route)}
        ref={mainRef}
        id="app-main"
        data-screen={route.screen}
        data-view={route.view ?? ''}
        className="no-scrollbar relative flex min-h-0 flex-1 animate-fade-up flex-col overflow-y-auto"
      >
        <CurrentScreen route={route} />
      </main>
      {showsTabBar(route) && <TabBar />}
      {framed && (
        <div aria-hidden className="flex h-6 shrink-0 items-start justify-center bg-surface">
          <span className="mt-1.5 h-[5px] w-[134px] rounded-full bg-ink/80" />
        </div>
      )}
    </div>
  )
}

const useIsSmall = () => {
  const query = '(max-width: 760px)'
  const [small, setSmall] = useState(() => window.matchMedia(query).matches)
  useEffect(() => {
    const mq = window.matchMedia(query)
    const onChange = () => setSmall(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])
  return small
}

export default function App() {
  const { state, guidedNext, guidedPrev, stopGuided } = useDemo()
  const small = useIsSmall()

  // Atajos de teclado durante la demo guiada.
  useEffect(() => {
    if (state.guidedStep === null) return
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return
      if (e.altKey || e.ctrlKey || e.metaKey) return
      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault()
        guidedNext()
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault()
        guidedPrev()
      } else if (e.key === 'Escape') {
        stopGuided()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [state.guidedStep, guidedNext, guidedPrev, stopGuided])

  if (small) {
    return (
      <div className="flex h-dvh flex-col">
        <div className="min-h-0 flex-1">
          <AppScreen framed={false} />
        </div>
        <PresenterBar />
      </div>
    )
  }

  return (
    <div className="flex min-h-full flex-wrap content-center items-center justify-center gap-12 bg-[radial-gradient(1200px_600px_at_30%_20%,#e3f0eb_0%,transparent_60%),radial-gradient(900px_500px_at_80%_90%,#eef3f1_0%,transparent_60%)] px-6 py-4">
      <PhoneFrame>
        <AppScreen framed />
      </PhoneFrame>
      <PresenterPanel />
    </div>
  )
}
