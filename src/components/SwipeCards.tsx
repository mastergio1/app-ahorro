import { useRef, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { cx } from './ui'

/**
 * Carrusel de tarjetas deslizables: se arrastra con el dedo o el mouse,
 * o se usan los botones y las flechas del teclado.
 */
export function SwipeCards({
  slides,
  index,
  onIndexChange,
  label,
}: {
  slides: ReactNode[]
  index: number
  onIndexChange: (i: number) => void
  label: string
}) {
  const start = useRef<{ x: number; id: number } | null>(null)
  const track = useRef<HTMLDivElement>(null)
  const last = slides.length - 1

  const go = (i: number) => onIndexChange(Math.max(0, Math.min(last, i)))

  const onPointerDown = (e: PointerEvent) => {
    if ((e.target as HTMLElement).closest('button')) return
    start.current = { x: e.clientX, id: e.pointerId }
    try {
      ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
    } catch {
      /* algunos navegadores no lo permiten; el gesto sigue funcionando */
    }
  }
  const onPointerMove = (e: PointerEvent) => {
    if (!start.current || !track.current) return
    const dx = e.clientX - start.current.x
    track.current.style.transition = 'none'
    track.current.style.transform = `translateX(calc(${-index * 100}% + ${dx * 0.9}px))`
  }
  const onPointerUp = (e: PointerEvent) => {
    if (!start.current || !track.current) return
    const dx = e.clientX - start.current.x
    start.current = null
    track.current.style.transition = ''
    track.current.style.transform = ''
    if (dx < -40) go(index + 1)
    else if (dx > 40) go(index - 1)
  }
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      e.stopPropagation()
      go(index + 1)
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      e.stopPropagation()
      go(index - 1)
    }
  }

  return (
    <div role="region" aria-roledescription="carrusel" aria-label={label} onKeyDown={onKeyDown}>
      <div
        className="touch-pan-y overflow-hidden rounded-3xl"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        <div
          ref={track}
          className="flex transition-transform duration-300 ease-out"
          style={{ transform: `translateX(${-index * 100}%)` }}
        >
          {slides.map((s, i) => (
            <div
              key={i}
              className="w-full shrink-0 px-0.5"
              role="group"
              aria-roledescription="tarjeta"
              aria-label={`${i + 1} de ${slides.length}`}
              aria-hidden={i !== index}
              inert={i !== index}
            >
              {s}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <button
          type="button"
          onClick={() => go(index - 1)}
          disabled={index === 0}
          aria-label="Tarjeta anterior"
          className="flex size-11 items-center justify-center rounded-full bg-surface text-ink ring-1 ring-line hover:bg-accent-50 disabled:opacity-35"
        >
          <ChevronLeft className="size-5" aria-hidden />
        </button>
        <div className="flex items-center gap-1.5" aria-hidden>
          {slides.map((_, i) => (
            <span
              key={i}
              className={cx('h-2 rounded-full transition-all duration-200', i === index ? 'w-6 bg-accent-600' : 'w-2 bg-accent-200')}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => go(index + 1)}
          disabled={index === last}
          aria-label="Tarjeta siguiente"
          className="flex size-11 items-center justify-center rounded-full bg-accent-600 text-white hover:bg-accent-700 disabled:opacity-35"
        >
          <ChevronRight className="size-5" aria-hidden />
        </button>
      </div>
    </div>
  )
}
