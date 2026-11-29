import { BookOpen, ChartPie, House, PiggyBank, TrendingUp, TriangleAlert } from 'lucide-react'
import { BANNER_TEXTO } from '../config'
import { useDemo } from '../state/DemoContext'
import type { ScreenId } from '../state/types'
import { cx } from './ui'

/** Banner obligatorio de honestidad. Fijo arriba en todas las pantallas. */
export function DisclaimerBanner() {
  return (
    <div
      role="note"
      data-testid="disclaimer-banner"
      className="relative z-20 flex shrink-0 items-center justify-center gap-2 bg-banner px-4 py-2 text-center text-[11.5px] font-semibold leading-snug text-white"
    >
      <TriangleAlert className="size-4 shrink-0 text-[#ffd8b8]" aria-hidden />
      <span>{BANNER_TEXTO}</span>
    </div>
  )
}

/** Barra de estado decorativa del teléfono (solo en el marco de escritorio). */
export function StatusBar() {
  return (
    <div aria-hidden className="flex h-11 shrink-0 items-center justify-between bg-banner px-7 text-[15px] font-semibold text-white">
      <span className="tabular">9:41</span>
      <div className="flex items-center gap-1.5">
        <svg width="18" height="12" viewBox="0 0 18 12" fill="currentColor">
          <rect x="0" y="8" width="3" height="4" rx="1" />
          <rect x="5" y="5.5" width="3" height="6.5" rx="1" />
          <rect x="10" y="3" width="3" height="9" rx="1" />
          <rect x="15" y="0" width="3" height="12" rx="1" />
        </svg>
        <svg width="26" height="12" viewBox="0 0 26 12" fill="none">
          <rect x="0.5" y="0.5" width="22" height="11" rx="3.5" stroke="currentColor" opacity="0.5" />
          <rect x="2" y="2" width="17" height="8" rx="2" fill="currentColor" />
          <rect x="24" y="4" width="2" height="4" rx="1" fill="currentColor" opacity="0.5" />
        </svg>
      </div>
    </div>
  )
}

const TABS: Array<{ id: ScreenId; label: string; Icon: typeof House }> = [
  { id: 'home', label: 'Inicio', Icon: House },
  { id: 'learn', label: 'Aprende', Icon: BookOpen },
  { id: 'save', label: 'Ahorra', Icon: PiggyBank },
  { id: 'invest', label: 'Invierte', Icon: TrendingUp },
  { id: 'portfolio', label: 'Portafolio', Icon: ChartPie },
]

export function TabBar() {
  const { state, navigate } = useDemo()
  const current = state.route.screen
  return (
    <nav aria-label="Navegación principal" className="shrink-0 border-t border-line bg-surface/95 px-1 pt-1 pb-1 backdrop-blur">
      <ul className="grid grid-cols-5">
        {TABS.map(({ id, label, Icon }) => {
          const active = current === id
          return (
            <li key={id}>
              <button
                type="button"
                onClick={() => navigate(id === 'invest' ? { screen: 'invest', view: 'list' } : { screen: id })}
                aria-current={active ? 'page' : undefined}
                className={cx(
                  'flex min-h-13 w-full flex-col items-center justify-center gap-0.5 rounded-xl text-[11px] font-semibold transition-colors',
                  active ? 'text-accent-700' : 'text-subtle hover:text-ink',
                )}
              >
                <span className={cx('flex h-7 w-12 items-center justify-center rounded-full transition-colors', active && 'bg-accent-50')}>
                  <Icon className="size-[22px]" aria-hidden strokeWidth={active ? 2.4 : 2} />
                </span>
                {label}
              </button>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
