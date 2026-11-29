import { useState } from 'react'
import { Award, ChartPie, Check, ChevronRight, CircleCheck, CircleX, Lock, PiggyBank, TrendingUp, type LucideIcon } from 'lucide-react'
import { BADGE, LESSONS, type Lesson } from '../data/lessons'
import { Button, Card, ProgressBar, ScreenHeader, Tag, cx } from '../components/ui'
import { SwipeCards } from '../components/SwipeCards'
import { useDemo } from '../state/DemoContext'

export function Learn() {
  const { state } = useDemo()
  const lesson = LESSONS.find((l) => l.id === state.route.lessonId)
  return lesson ? <LessonPlayer key={lesson.id} lesson={lesson} /> : <LessonList />
}

function BadgeCard({ unlocked }: { unlocked: boolean }) {
  return (
    <div
      className={cx(
        'flex items-center gap-3 rounded-2xl p-3',
        unlocked ? 'bg-accent-700 text-white' : 'bg-[#eef2f0] text-muted',
      )}
      data-testid="badge"
      data-unlocked={unlocked}
    >
      <span
        className={cx(
          'flex size-12 shrink-0 items-center justify-center rounded-full',
          unlocked ? 'animate-pop bg-white text-accent-700' : 'bg-white/70 text-subtle',
        )}
      >
        {unlocked ? <Award className="size-6" aria-hidden /> : <Lock className="size-5" aria-hidden />}
      </span>
      <div>
        <p className={cx('text-xs font-semibold', unlocked ? 'text-white/85' : 'text-muted')}>
          {unlocked ? 'Insignia desbloqueada' : 'Insignia bloqueada'}
        </p>
        <p className={cx('font-bold', unlocked ? 'text-white' : 'text-ink')}>{BADGE.title}</p>
        <p className={cx('text-xs', unlocked ? 'text-white/85' : 'text-muted')}>
          {unlocked ? BADGE.description : 'Completa las 3 lecciones para ganarla.'}
        </p>
      </div>
    </div>
  )
}

function LessonList() {
  const { state, navigate } = useDemo()
  const done = state.completedLessons.length
  return (
    <div className="pb-6">
      <ScreenHeader title="Aprende" subtitle="Lecciones de 1 minuto, en lenguaje simple" />
      <div className="space-y-4 px-5">
        <Card>
          <div className="mb-2 flex items-center justify-between text-sm">
            <span className="font-semibold text-ink">Tu progreso</span>
            <span className="tabular text-muted">
              {done} de {LESSONS.length} lecciones
            </span>
          </div>
          <ProgressBar value={done / LESSONS.length} label="Progreso de lecciones" />
          <div className="mt-4">
            <BadgeCard unlocked={done === LESSONS.length} />
          </div>
        </Card>

        <ul className="space-y-2.5">
          {LESSONS.map((l, i) => {
            const completed = state.completedLessons.includes(l.id)
            return (
              <li key={l.id}>
                <button
                  type="button"
                  onClick={() => navigate({ screen: 'learn', lessonId: l.id })}
                  className="flex min-h-[72px] w-full items-center gap-3 rounded-2xl bg-surface p-3 text-left ring-1 ring-line transition-colors hover:bg-accent-50"
                  data-testid={`lesson-${l.id}`}
                >
                  <span
                    className={cx(
                      'flex size-11 shrink-0 items-center justify-center rounded-full text-[15px] font-bold',
                      completed ? 'bg-accent-600 text-white' : 'bg-accent-50 text-accent-700',
                    )}
                  >
                    {completed ? <Check className="size-5" strokeWidth={3} aria-label="Completada" /> : i + 1}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-bold text-ink">{l.title}</span>
                    <span className="block text-sm text-muted">
                      {l.cards.length} tarjetas · 1 pregunta · {l.minutes} min
                    </span>
                  </span>
                  {completed && <Tag tone="accent">Completada</Tag>}
                  <ChevronRight className="size-5 shrink-0 text-subtle" aria-hidden />
                </button>
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}

const LESSON_ICON: Record<string, LucideIcon> = { ahorrar: PiggyBank, accion: TrendingUp, etf: ChartPie }

function LessonPlayer({ lesson }: { lesson: Lesson }) {
  const LessonIcon = LESSON_ICON[lesson.id] ?? Award
  const { state, navigate, completeLesson } = useDemo()
  const [index, setIndex] = useState(0)
  const [answer, setAnswer] = useState<number | null>(null)
  const [celebrate, setCelebrate] = useState(false)
  const total = lesson.cards.length + 1
  const isQuiz = index === lesson.cards.length
  const correct = answer === lesson.quiz.correct

  const finish = () => {
    const willHaveAll = new Set([...state.completedLessons, lesson.id]).size === LESSONS.length
    const wasAll = state.completedLessons.length === LESSONS.length
    completeLesson(lesson.id)
    if (willHaveAll && !wasAll) setCelebrate(true)
    else navigate({ screen: 'learn' })
  }

  if (celebrate) {
    return (
      <div className="flex min-h-full flex-1 flex-col items-center justify-center px-6 text-center" data-testid="badge-celebration">
        <span className="flex size-28 animate-pop items-center justify-center rounded-full bg-accent-600 text-white shadow-xl shadow-accent-800/30">
          <Award className="size-14" aria-hidden />
        </span>
        <p className="mt-6 text-sm font-semibold text-accent-700">¡Insignia desbloqueada!</p>
        <h1 className="mt-1 text-[26px] font-bold tracking-tight text-ink">{BADGE.title}</h1>
        <p className="mt-2 text-muted">{BADGE.description} Ya conoces lo básico para empezar.</p>
        <div className="mt-8 w-full space-y-2">
          <Button size="lg" block onClick={() => navigate({ screen: 'save' })}>
            Siguiente paso: Ahorra
          </Button>
          <Button variant="ghost" block onClick={() => navigate({ screen: 'learn' })}>
            Volver a Aprende
          </Button>
        </div>
      </div>
    )
  }

  const slides = [
    ...lesson.cards.map((c, i) => (
      <div key={i} className="relative flex min-h-[340px] flex-col overflow-hidden rounded-3xl bg-surface p-6 ring-1 ring-line">
        <LessonIcon aria-hidden className="absolute -right-6 -bottom-6 size-40 text-accent-50" strokeWidth={1.5} />
        <span className="relative flex size-12 items-center justify-center rounded-2xl bg-accent-100 text-lg font-bold text-accent-800">
          {i + 1}
        </span>
        <h2 className="relative mt-6 text-[24px] leading-tight font-bold tracking-tight text-ink">{c.title}</h2>
        <p className="relative mt-3 text-[17px] leading-relaxed text-muted">{c.body}</p>
        {i === lesson.cards.length - 1 && <p className="relative mt-auto pt-4 text-sm font-semibold text-accent-700">Sigue para la pregunta →</p>}
      </div>
    )),
    <div key="quiz" className="flex min-h-[340px] flex-col rounded-3xl bg-surface p-6 ring-1 ring-line" data-testid="quiz">
      <Tag tone="accent" className="self-start">
        Pregunta rápida
      </Tag>
      <h2 className="mt-3 text-[20px] leading-snug font-bold text-ink">{lesson.quiz.question}</h2>
      <div role="radiogroup" aria-label={lesson.quiz.question} className="mt-4 space-y-2">
        {lesson.quiz.options.map((opt, i) => {
          const selected = answer === i
          const isRight = i === lesson.quiz.correct
          return (
            <button
              key={opt}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => setAnswer(i)}
              disabled={correct}
              className={cx(
                'flex min-h-12 w-full items-center gap-3 rounded-2xl px-4 py-2.5 text-left text-[15px] font-semibold ring-1 transition-colors',
                selected && isRight && 'bg-accent-50 text-accent-800 ring-2 ring-accent-600',
                selected && !isRight && 'bg-danger-50 text-danger-700 ring-2 ring-danger-700',
                !selected && 'bg-surface text-ink ring-line hover:bg-accent-50',
                correct && !selected && 'opacity-60',
              )}
            >
              <span className="flex-1">{opt}</span>
              {selected && isRight && <CircleCheck className="size-5 shrink-0" aria-hidden />}
              {selected && !isRight && <CircleX className="size-5 shrink-0" aria-hidden />}
            </button>
          )
        })}
      </div>
      <div aria-live="polite" className="mt-3 min-h-10 text-sm">
        {answer !== null && (correct ? <p className="font-semibold text-accent-700">¡Correcto! {lesson.quiz.explain}</p> : <p className="font-semibold text-danger-700">Casi. Intenta otra vez.</p>)}
      </div>
    </div>,
  ]

  return (
    <div className="flex min-h-full flex-1 flex-col pb-6">
      <ScreenHeader
        title={lesson.title}
        subtitle={isQuiz ? 'Pregunta final' : `Tarjeta ${index + 1} de ${lesson.cards.length}`}
        onBack={() => navigate({ screen: 'learn' })}
        backLabel="Volver a Aprende"
      />
      <div className="px-5">
        <ProgressBar value={(index + 1) / total} label="Avance de la lección" className="mb-4 h-1.5" />
        <SwipeCards slides={slides} index={index} onIndexChange={setIndex} label={`Lección: ${lesson.title}`} />
      </div>
      <div className="mt-auto px-5 pt-6">
        {isQuiz ? (
          <Button size="lg" block onClick={finish} disabled={!correct} data-testid="btn-terminar-leccion">
            Terminar lección
          </Button>
        ) : (
          <Button size="lg" block variant="secondary" onClick={() => setIndex(index + 1)}>
            {index === lesson.cards.length - 1 ? 'Ir a la pregunta' : 'Siguiente tarjeta'}
          </Button>
        )}
      </div>
    </div>
  )
}
