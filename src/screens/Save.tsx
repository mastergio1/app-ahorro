import { useId, useState } from 'react'
import { CalendarDays, Plus, Target } from 'lucide-react'
import { PLAZOS, addWeeks, type Goal } from '../data/user'
import { weeklyContribution, weeksUntil } from '../lib/finance'
import { formatDate, formatPct, formatUSD, parseAmount } from '../lib/format'
import { Button, Card, ProgressBar, ScreenHeader, SectionTitle, Tag, cx } from '../components/ui'
import { useDemo } from '../state/DemoContext'

function PlazoChips({ weeks, onPick, label }: { weeks: number; onPick: (w: number) => void; label: string }) {
  return (
    <div role="radiogroup" aria-label={label} className="flex gap-2">
      {PLAZOS.map((p) => {
        const active = p.weeks === weeks
        return (
          <button
            key={p.weeks}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onPick(p.weeks)}
            className={cx(
              'min-h-11 flex-1 rounded-xl px-2 text-sm font-semibold ring-1 transition-colors',
              active ? 'bg-accent-600 text-white ring-accent-600' : 'bg-surface text-ink ring-line hover:bg-accent-50',
            )}
          >
            {p.label}
          </button>
        )
      })}
    </div>
  )
}

function GoalCard({ goal }: { goal: Goal }) {
  const { updateGoal, contribute } = useDemo()
  const weeks = weeksUntil(goal.targetDate)
  const weekly = weeklyContribution(goal.target, goal.saved, goal.targetDate)
  const complete = goal.saved >= goal.target

  return (
    <Card className="space-y-4" data-testid={`goal-${goal.id}`}>
      <div className="flex items-start gap-3">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-accent-50 text-accent-700">
          <Target className="size-5" aria-hidden />
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-bold text-ink">
            {goal.name} — {formatUSD(goal.target)}
          </p>
          <p className="flex items-center gap-1 text-sm text-muted">
            <CalendarDays className="size-4" aria-hidden />
            Fecha objetivo: {formatDate(goal.targetDate)}
          </p>
        </div>
      </div>

      <div>
        <ProgressBar value={goal.saved / goal.target} label={`Progreso de ${goal.name}`} className="h-3" />
        <div className="tabular mt-2 flex justify-between text-sm">
          <span>
            <b className="text-ink">{formatUSD(goal.saved)}</b> <span className="text-muted">ahorrados</span>
          </span>
          <span className="font-semibold text-accent-700">{formatPct(goal.saved / goal.target)}</span>
        </div>
      </div>

      <div>
        <p className="mb-2 text-xs font-semibold text-muted">¿Para cuándo?</p>
        <PlazoChips weeks={weeks} onPick={(w) => updateGoal(goal.id, { targetDate: addWeeks(w) })} label={`Plazo para ${goal.name}`} />
      </div>

      <div className="rounded-2xl bg-accent-50 p-4" data-testid="aporte-sugerido">
        {complete ? (
          <p className="font-semibold text-accent-800">¡Meta cumplida!</p>
        ) : (
          <>
            <p className="text-sm text-accent-800">Aporte semanal sugerido</p>
            <p className="tabular text-[28px] font-bold tracking-tight text-accent-800">
              {formatUSD(weekly)} <span className="text-base font-semibold">por semana</span>
            </p>
            <p className="text-sm text-accent-800">
              Durante {weeks} semanas para completar {formatUSD(goal.target - goal.saved)}.
            </p>
          </>
        )}
      </div>

      {!complete && (
        <Button block variant="secondary" onClick={() => contribute(goal.id, weekly)}>
          <Plus className="size-4" aria-hidden />
          Aportar {formatUSD(weekly)} (simulado)
        </Button>
      )}
    </Card>
  )
}

function NewGoalForm() {
  const { addGoal } = useDemo()
  const nameId = useId()
  const amountId = useId()
  const [name, setName] = useState('')
  const [amount, setAmount] = useState('')
  const [weeks, setWeeks] = useState(12)
  const target = parseAmount(amount)
  const valid = name.trim().length > 0 && Number.isFinite(target) && target >= 1

  const create = () => {
    if (!valid) return
    addGoal({ id: `meta-${Date.now().toString(36)}`, name: name.trim(), target, saved: 0, targetDate: addWeeks(weeks) })
    setName('')
    setAmount('')
  }

  return (
    <Card className="space-y-3">
      <div className="grid grid-cols-[1fr_120px] gap-2">
        <div>
          <label htmlFor={nameId} className="mb-1 block text-xs font-semibold text-muted">
            Nombre de la meta
          </label>
          <input
            id={nameId}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ej.: Estudios"
            maxLength={40}
            className="min-h-11 w-full rounded-xl bg-canvas px-3 text-[15px] text-ink ring-1 ring-line placeholder:text-subtle focus:ring-2 focus:ring-accent-600 focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor={amountId} className="mb-1 block text-xs font-semibold text-muted">
            Monto (USD)
          </label>
          <input
            id={amountId}
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="500"
            inputMode="decimal"
            className="tabular min-h-11 w-full rounded-xl bg-canvas px-3 text-[15px] text-ink ring-1 ring-line placeholder:text-subtle focus:ring-2 focus:ring-accent-600 focus:outline-none"
          />
        </div>
      </div>
      <PlazoChips weeks={weeks} onPick={setWeeks} label="Plazo de la nueva meta" />
      <p className="min-h-5 text-sm text-muted" aria-live="polite">
        {valid ? (
          <>
            Necesitarías aportar <b className="text-accent-700">{formatUSD(Math.ceil((target / weeks) * 100) / 100)}</b> por semana.
          </>
        ) : (
          'Escribe un nombre y un monto para ver el aporte sugerido.'
        )}
      </p>
      <Button block onClick={create} disabled={!valid}>
        Crear meta
      </Button>
    </Card>
  )
}

export function Save() {
  const { state } = useDemo()
  return (
    <div className="pb-6">
      <ScreenHeader title="Ahorra" subtitle="Metas simples y aportes constantes" right={<Tag className="mt-2">Simulado</Tag>} />
      <div className="space-y-5 px-5">
        <section>
          <SectionTitle>Tus metas</SectionTitle>
          <div className="space-y-3">
            {state.goals.map((g) => (
              <GoalCard key={g.id} goal={g} />
            ))}
          </div>
        </section>
        <section>
          <SectionTitle>Crear una meta</SectionTitle>
          <NewGoalForm />
        </section>
      </div>
    </div>
  )
}
