import { BookOpen, PiggyBank, TrendingUp } from 'lucide-react'
import { LEMA, MONTO_MINIMO, NOMBRE_APP } from '../config'
import { Button } from '../components/ui'
import { useDemo } from '../state/DemoContext'

const STEPS = [
  { n: 1, label: 'Aprende', text: 'Lecciones de 1 minuto', Icon: BookOpen },
  { n: 2, label: 'Ahorra', text: 'Metas con aporte semanal', Icon: PiggyBank },
  { n: 3, label: 'Invierte', text: `Acciones y ETF desde $${MONTO_MINIMO}`, Icon: TrendingUp },
]

export function Welcome() {
  const { navigate } = useDemo()
  return (
    <div className="flex min-h-full flex-1 flex-col px-6 pt-8 pb-6">
      <div className="flex items-center gap-2.5">
        <span className="flex size-10 items-center justify-center rounded-2xl bg-accent-600 text-white shadow-md shadow-accent-800/20">
          <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M4 16l5-5 4 4 7-8" />
          </svg>
        </span>
        <span className="text-sm font-semibold text-muted">Ahorro e inversión</span>
      </div>

      <div className="mt-10">
        <h1 className="text-[40px] leading-[1.05] font-extrabold tracking-tight text-ink" data-testid="app-name">
          {NOMBRE_APP}
        </h1>
        <p className="mt-3 text-xl font-semibold text-accent-700">{LEMA}</p>
        <p className="mt-3 text-[16px] leading-relaxed text-muted">
          Fracciones de acciones y ETF de Estados Unidos desde ${MONTO_MINIMO}, con comisiones bajas y educación financiera simple.
        </p>
      </div>

      <ol className="relative mt-8 space-y-3" aria-label="Tu camino en tres pasos">
        <span aria-hidden className="absolute top-6 bottom-6 left-[27px] w-0.5 bg-accent-100" />
        {STEPS.map(({ n, label, text, Icon }, i) => (
          <li
            key={n}
            className="relative flex animate-fade-up items-center gap-4 rounded-2xl bg-surface p-3 ring-1 ring-line"
            style={{ animationDelay: `${120 + i * 90}ms` }}
          >
            <span className="relative z-10 flex size-8 shrink-0 items-center justify-center rounded-full bg-accent-600 text-sm font-bold text-white">
              {n}
            </span>
            <div className="min-w-0 flex-1">
              <p className="font-bold text-ink">{label}</p>
              <p className="text-sm text-muted">{text}</p>
            </div>
            <Icon className="size-6 shrink-0 text-accent-600" aria-hidden />
          </li>
        ))}
      </ol>

      <div className="mt-auto pt-8">
        <Button size="lg" block onClick={() => navigate({ screen: 'onboarding' })} data-testid="btn-comenzar">
          Comenzar
        </Button>
        <p className="mt-3 text-center text-xs leading-relaxed text-subtle">
          Pensado para operar mediante un socio regulado.
        </p>
      </div>
    </div>
  )
}
