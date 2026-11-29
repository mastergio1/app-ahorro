import { ArrowLeft, ArrowRight, Play, RotateCcw, X } from 'lucide-react'
import { NOMBRE_APP } from '../config'
import { useDemo } from '../state/DemoContext'
import { GUIDED_STEPS } from '../state/guided'
import { Button, cx } from './ui'

/** Controles del presentador, fuera del teléfono (escritorio). */
export function PresenterPanel() {
  const { state, startGuided, stopGuided, guidedNext, guidedPrev, reset } = useDemo()
  const step = state.guidedStep
  const current = step !== null ? GUIDED_STEPS[step] : null
  const isLast = step === GUIDED_STEPS.length - 1

  return (
    <aside aria-label="Controles de la presentación" className="w-[320px] shrink-0">
      <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-muted">
        <span className="flex size-7 items-center justify-center rounded-lg bg-accent-600 text-white">
          <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M5 15l5-5 4 4 5-6" />
          </svg>
        </span>
        {NOMBRE_APP} · Modo presentador
      </div>

      {!current && (
        <div className="space-y-3">
          <Button variant="secondary" onClick={startGuided} data-testid="start-guided">
            <Play className="size-4" aria-hidden />
            Demo guiada
          </Button>
          <p className="text-sm text-muted">Recorre las 8 pantallas en orden, en menos de 2 minutos.</p>
        </div>
      )}

      {current && step !== null && (
        <div className="rounded-3xl bg-surface p-5 shadow-[0_1px_2px_rgba(16,32,27,0.06)] ring-1 ring-line" data-testid="guided-panel">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-accent-700" data-testid="guided-counter">
              Pantalla {current.screen} de 8
            </p>
            <button
              type="button"
              onClick={stopGuided}
              aria-label="Salir de la demo guiada"
              className="-mr-2 flex size-11 items-center justify-center rounded-full text-muted hover:bg-[#eef2f0]"
            >
              <X className="size-5" aria-hidden />
            </button>
          </div>
          <h2 className="mt-0.5 text-xl font-bold text-ink" aria-live="polite">
            {current.title}
          </h2>
          <p className="mt-1.5 min-h-10 text-[15px] leading-snug text-muted">{current.hint}</p>

          <ol className="mt-4 flex gap-1" aria-label={`Paso ${step + 1} de ${GUIDED_STEPS.length}`}>
            {GUIDED_STEPS.map((s, i) => (
              <li
                key={i}
                aria-current={i === step ? 'step' : undefined}
                aria-label={s.title}
                className={cx(
                  'h-1.5 flex-1 rounded-full transition-colors',
                  i < step ? 'bg-accent-500' : i === step ? 'bg-accent-700' : 'bg-accent-100',
                )}
              />
            ))}
          </ol>

          <Button
            size="lg"
            block
            onClick={isLast ? stopGuided : guidedNext}
            className="mt-4 min-h-16 text-lg"
            data-testid="guided-next"
          >
            {isLast ? 'Terminar demo' : 'Siguiente'}
            {!isLast && <ArrowRight className="size-5" aria-hidden />}
          </Button>
          <Button variant="ghost" block onClick={guidedPrev} disabled={step === 0} className="mt-2 disabled:opacity-40">
            <ArrowLeft className="size-4" aria-hidden />
            Anterior
          </Button>
          <p className="mt-3 text-center text-xs text-subtle">Atajos de teclado: → siguiente · ← anterior</p>
        </div>
      )}

      <div className="mt-6 border-t border-line pt-4">
        <Button variant="ghost" onClick={reset} className="-ml-3 text-muted hover:text-ink" data-testid="reset-demo">
          <RotateCcw className="size-4" aria-hidden />
          Reiniciar demo
        </Button>
        <p className="mt-2 text-xs leading-relaxed text-subtle">
          Prototipo de demostración con datos simulados. No es una oferta de inversión ni existe una alianza o licencia obtenida.
        </p>
      </div>
    </aside>
  )
}

/** Versión compacta de los controles para pantallas pequeñas. */
export function PresenterBar() {
  const { state, startGuided, stopGuided, guidedNext, guidedPrev, reset } = useDemo()
  const step = state.guidedStep
  const current = step !== null ? GUIDED_STEPS[step] : null
  const isLast = step === GUIDED_STEPS.length - 1

  return (
    <div className="flex shrink-0 items-center gap-2 border-t border-line bg-[#e9efec] px-3 py-2" aria-label="Controles de la presentación">
      {!current ? (
        <>
          <Button variant="secondary" onClick={startGuided} className="flex-1">
            <Play className="size-4" aria-hidden />
            Demo guiada
          </Button>
          <Button variant="ghost" onClick={reset} aria-label="Reiniciar demo">
            <RotateCcw className="size-4" aria-hidden />
          </Button>
        </>
      ) : (
        <>
          <Button variant="ghost" onClick={guidedPrev} disabled={step === 0} aria-label="Anterior" className="disabled:opacity-40">
            <ArrowLeft className="size-5" aria-hidden />
          </Button>
          <span className="min-w-0 flex-1 truncate text-center text-xs font-semibold text-muted">
            {current.screen}/8 · {current.title}
          </span>
          <Button onClick={isLast ? stopGuided : guidedNext}>
            {isLast ? 'Terminar' : 'Siguiente'}
          </Button>
        </>
      )}
    </div>
  )
}
