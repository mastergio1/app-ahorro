import { Award, BookOpen, ChevronRight, Info, PiggyBank, TrendingUp, Workflow } from 'lucide-react'
import { MONTO_MINIMO } from '../config'
import { BADGE, LESSONS } from '../data/lessons'
import { weeklyContribution } from '../lib/finance'
import { formatPct, formatUSD } from '../lib/format'
import { Button, Card, ProgressBar, Tag } from '../components/ui'
import { useDemo } from '../state/DemoContext'

export function Home() {
  const { state, navigate } = useDemo()
  const goal = state.goals[0]
  const invested = state.holdings.reduce((s, h) => s + h.invested, 0)
  const nextLesson = LESSONS.find((l) => !state.completedLessons.includes(l.id))
  const lessonsDone = state.completedLessons.length

  return (
    <div className="space-y-4 px-5 pt-4 pb-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-[22px] font-bold tracking-tight">Hola</h1>
          <p className="text-sm text-muted">Tu camino: Aprende → Ahorra → Invierte</p>
        </div>
        <button
          type="button"
          onClick={() => navigate({ screen: 'how' })}
          aria-label="¿Cómo funciona?"
          className="-mr-1 flex size-11 items-center justify-center rounded-full text-accent-700 hover:bg-accent-50"
        >
          <Info className="size-6" aria-hidden />
        </button>
      </div>

      {/* Saldo simulado */}
      <div className="rounded-3xl bg-accent-700 p-5 text-white shadow-lg shadow-accent-800/20" data-testid="saldo">
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium text-white/90">Saldo disponible</p>
          <span className="rounded-full bg-white/15 px-2 py-0.5 text-[11px] font-semibold">Simulado</span>
        </div>
        <p className="tabular mt-1 text-[34px] font-bold tracking-tight">
          {formatUSD(state.balance)} <span className="text-base font-semibold text-white/85">USD</span>
        </p>
        <div className="mt-3 flex gap-6 text-sm">
          <div>
            <p className="text-white/80">Invertido</p>
            <p className="tabular font-semibold">{formatUSD(invested)}</p>
          </div>
          <div>
            <p className="text-white/80">Ahorrado en metas</p>
            <p className="tabular font-semibold">{formatUSD(state.goals.reduce((s, g) => s + g.saved, 0))}</p>
          </div>
        </div>
      </div>

      {/* Accesos: el camino de 3 pasos */}
      <nav aria-label="Tu camino" className="grid grid-cols-3 gap-2.5">
        {[
          { n: 1, label: 'Aprende', sub: `${lessonsDone}/${LESSONS.length} lecciones`, Icon: BookOpen, go: () => navigate({ screen: 'learn' }) },
          { n: 2, label: 'Ahorra', sub: goal ? `${formatPct(goal.saved / goal.target)} de la meta` : 'Crea una meta', Icon: PiggyBank, go: () => navigate({ screen: 'save' }) },
          { n: 3, label: 'Invierte', sub: `Desde $${MONTO_MINIMO}`, Icon: TrendingUp, go: () => navigate({ screen: 'invest', view: 'list' }) },
        ].map(({ n, label, sub, Icon, go }) => (
          <button
            key={n}
            type="button"
            onClick={go}
            className="flex min-h-24 flex-col items-start rounded-2xl bg-surface p-3 text-left ring-1 ring-line transition-colors hover:bg-accent-50"
          >
            <span className="flex w-full items-center justify-between">
              <Icon className="size-5 text-accent-600" aria-hidden />
              <span className="text-[11px] font-bold text-subtle">{n}</span>
            </span>
            <span className="mt-auto font-bold text-ink">{label}</span>
            <span className="text-xs leading-tight text-muted">{sub}</span>
          </button>
        ))}
      </nav>

      {/* Meta de ahorro */}
      {goal && (
        <Card>
          <button type="button" onClick={() => navigate({ screen: 'save' })} className="block w-full text-left" aria-label={`Meta: ${goal.name}. Ver detalle`}>
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold text-muted">Meta de ahorro</p>
              <ChevronRight className="size-5 text-subtle" aria-hidden />
            </div>
            <p className="mt-0.5 font-bold text-ink">{goal.name}</p>
            <ProgressBar value={goal.saved / goal.target} label={`Progreso de ${goal.name}`} className="mt-3" />
            <div className="tabular mt-2 flex justify-between text-sm">
              <span className="text-ink">
                <b>{formatUSD(goal.saved)}</b> <span className="text-muted">de {formatUSD(goal.target)}</span>
              </span>
              <span className="text-muted">
                Sugerido: <b className="text-accent-700">{formatUSD(weeklyContribution(goal.target, goal.saved, goal.targetDate))}</b>/sem.
              </span>
            </div>
          </button>
        </Card>
      )}

      {/* Lección del día */}
      <Card className="flex items-center gap-3">
        <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-accent-50 text-accent-700">
          {nextLesson ? <BookOpen className="size-6" aria-hidden /> : <Award className="size-6" aria-hidden />}
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <p className="text-xs font-semibold text-muted">Lección del día</p>
            {nextLesson && <Tag tone="accent">{nextLesson.minutes} min</Tag>}
          </div>
          <p className="font-bold text-ink">{nextLesson ? nextLesson.title : `Insignia: ${BADGE.title}`}</p>
        </div>
        {nextLesson && (
          <Button variant="secondary" onClick={() => navigate({ screen: 'learn', lessonId: nextLesson.id })}>
            Empezar
          </Button>
        )}
      </Card>

      <button
        type="button"
        onClick={() => navigate({ screen: 'how' })}
        className="flex min-h-11 w-full items-center gap-3 rounded-2xl px-1 py-2 text-left text-sm font-semibold text-accent-700 hover:bg-accent-50"
      >
        <Workflow className="size-5" aria-hidden />
        <span className="flex-1">¿Cómo funciona? Ver la arquitectura propuesta</span>
        <ChevronRight className="size-5" aria-hidden />
      </button>
    </div>
  )
}
