import { useEffect, useState } from 'react'
import { Check, FileSearch, Globe, LoaderCircle, ScanFace, ShieldCheck, Wallet } from 'lucide-react'
import { Button, Card, ScreenHeader, cx } from '../components/ui'
import { useDemo } from '../state/DemoContext'

const CHECKS = [
  {
    id: 'kyc',
    title: 'Identidad (KYC)',
    detail: 'Documento de identidad y selfie',
    done: 'Identidad verificada',
    Icon: ScanFace,
  },
  {
    id: 'sdn',
    title: 'Listas SDN y PEP',
    detail: 'Sancionados (SDN) y personas expuestas políticamente (PEP)',
    done: 'Sin coincidencias',
    Icon: FileSearch,
  },
  {
    id: 'fondos',
    title: 'Origen de fondos',
    detail: 'Declaración de dónde proviene tu dinero',
    done: 'Aprobado',
    Icon: Wallet,
  },
]

const STEP_MS = 1100
const START_MS = 500

export function Onboarding() {
  const { state, navigate, completeOnboarding } = useDemo()
  // Cuántos pasos ya están en ✓. Si la cuenta ya se verificó antes, se muestran todos listos.
  const [doneCount, setDoneCount] = useState(state.onboardingDone ? CHECKS.length : 0)
  const [started, setStarted] = useState(state.onboardingDone)

  useEffect(() => {
    if (state.onboardingDone) return
    const timers: number[] = []
    timers.push(window.setTimeout(() => setStarted(true), START_MS))
    CHECKS.forEach((_, i) => {
      timers.push(window.setTimeout(() => setDoneCount(i + 1), START_MS + STEP_MS * (i + 1)))
    })
    return () => timers.forEach(clearTimeout)
  }, [state.onboardingDone])

  const allDone = doneCount === CHECKS.length

  const finish = () => {
    completeOnboarding()
    navigate({ screen: 'home' })
  }

  return (
    <div className="flex min-h-full flex-1 flex-col">
      <ScreenHeader title="Crea tu cuenta" subtitle="Verificación simulada en 3 pasos" />

      <div className="space-y-3 px-5 pb-4">
        <Card className="flex items-center gap-3">
          <span className="flex size-11 items-center justify-center rounded-2xl bg-accent-50 text-accent-700">
            <Globe className="size-5" aria-hidden />
          </span>
          <div className="flex-1">
            <p className="text-xs font-semibold text-muted">País de residencia</p>
            <p className="text-[17px] font-bold text-ink" data-testid="pais">
              Venezuela
            </p>
          </div>
          <Check className="size-5 text-accent-600" aria-label="Seleccionado" />
        </Card>

        <Card className="p-2">
          <ol aria-label="Pasos de verificación" aria-live="polite">
            {CHECKS.map(({ id, title, detail, done, Icon }, i) => {
              const isDone = i < doneCount
              const isRunning = started && i === doneCount
              return (
                <li key={id} className="relative flex gap-3 rounded-2xl px-3 py-2.5" data-testid={`check-${id}`} data-done={isDone}>
                  {i < CHECKS.length - 1 && (
                    <span
                      aria-hidden
                      className={cx(
                        'absolute top-[56px] bottom-[-6px] left-[33px] w-0.5 rounded-full transition-colors duration-300',
                        isDone ? 'bg-accent-500' : 'bg-line',
                      )}
                    />
                  )}
                  <span
                    className={cx(
                      'relative z-10 flex size-11 shrink-0 items-center justify-center rounded-full transition-colors duration-300',
                      isDone ? 'bg-accent-600 text-white' : isRunning ? 'bg-accent-50 text-accent-700' : 'bg-[#eef2f0] text-subtle',
                    )}
                  >
                    {isDone ? (
                      <Check className="size-5 animate-pop" strokeWidth={3} aria-hidden />
                    ) : isRunning ? (
                      <LoaderCircle className="size-5 animate-spin" aria-hidden />
                    ) : (
                      <Icon className="size-5" aria-hidden />
                    )}
                  </span>
                  <div className="min-w-0 flex-1 pt-0.5">
                    <p className="font-bold text-ink">{title}</p>
                    <p className="text-sm leading-snug text-muted">{detail}</p>
                    <p
                      className={cx(
                        'mt-1 text-sm font-semibold',
                        isDone ? 'text-accent-700' : isRunning ? 'text-ink' : 'text-subtle',
                      )}
                    >
                      {isDone ? `✓ ${done}` : isRunning ? 'Verificando…' : 'En espera'}
                    </p>
                  </div>
                </li>
              )
            })}
          </ol>
        </Card>

        <div className="flex gap-3 rounded-2xl bg-accent-50 p-4 text-accent-800">
          <ShieldCheck className="mt-0.5 size-5 shrink-0" aria-hidden />
          <div>
            <p className="font-semibold">La verificación la realiza un socio regulado.</p>
            <p className="mt-1 text-sm">En esta demo no se pide ni se guarda ningún dato personal.</p>
          </div>
        </div>
      </div>

      <div className="sticky bottom-0 mt-auto bg-canvas/95 px-5 pt-2 pb-5 backdrop-blur">
        <Button size="lg" block onClick={finish} disabled={!allDone} data-testid="btn-continuar-registro">
          {allDone ? 'Continuar' : 'Verificando…'}
        </Button>
      </div>
    </div>
  )
}
