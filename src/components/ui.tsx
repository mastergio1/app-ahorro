import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from 'react'
import { ChevronLeft } from 'lucide-react'

const cx = (...c: Array<string | false | null | undefined>) => c.filter(Boolean).join(' ')
export { cx }

type Variant = 'primary' | 'secondary' | 'ghost'
type Size = 'md' | 'lg'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  size?: Size
  block?: boolean
}

/** Botón accesible: mínimo 44px de alto, foco visible, estados claros. */
export function Button({ variant = 'primary', size = 'md', block, className, children, ...rest }: ButtonProps) {
  return (
    <button
      type="button"
      className={cx(
        'inline-flex items-center justify-center gap-2 rounded-2xl font-semibold transition-[background-color,transform,box-shadow] duration-150 active:scale-[0.98] select-none',
        size === 'md' ? 'min-h-11 px-4 text-[15px]' : 'min-h-13 px-5 text-base',
        variant === 'primary' &&
          'bg-accent-600 text-white shadow-sm shadow-accent-800/20 hover:bg-accent-700 disabled:bg-[#c5cfcb] disabled:text-[#3d4a46] disabled:shadow-none',
        variant === 'secondary' && 'bg-accent-50 text-accent-800 hover:bg-accent-100 disabled:opacity-60',
        variant === 'ghost' && 'text-accent-700 hover:bg-accent-50',
        block && 'w-full',
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  )
}

export function Card({ className, children, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cx('rounded-3xl bg-surface p-4 shadow-[0_1px_2px_rgba(16,32,27,0.06)] ring-1 ring-line', className)} {...rest}>
      {children}
    </div>
  )
}

/** Etiqueta pequeña para marcar datos ilustrativos o simulados. */
export function Tag({ children, tone = 'neutral', className }: { children: ReactNode; tone?: 'neutral' | 'accent' | 'warn'; className?: string }) {
  return (
    <span
      className={cx(
        'inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold leading-4 whitespace-nowrap',
        tone === 'neutral' && 'bg-[#eef2f0] text-muted',
        tone === 'accent' && 'bg-accent-50 text-accent-700',
        tone === 'warn' && 'bg-warn-50 text-warn-700',
        className,
      )}
    >
      {children}
    </span>
  )
}

export function ProgressBar({ value, label, className }: { value: number; label: string; className?: string }) {
  const pct = Math.max(0, Math.min(1, value)) * 100
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(pct)}
      className={cx('h-2.5 w-full overflow-hidden rounded-full bg-accent-100', className)}
    >
      <div className="h-full rounded-full bg-accent-600 transition-[width] duration-500 ease-out" style={{ width: `${pct}%` }} />
    </div>
  )
}

/** Encabezado de pantalla con botón de volver opcional. */
export function ScreenHeader({
  title,
  subtitle,
  onBack,
  backLabel = 'Volver',
  right,
}: {
  title: string
  subtitle?: ReactNode
  onBack?: () => void
  backLabel?: string
  right?: ReactNode
}) {
  return (
    <div className="flex items-start gap-2 px-5 pt-4 pb-3">
      {onBack && (
        <button
          type="button"
          onClick={onBack}
          aria-label={backLabel}
          className="-ml-2 flex size-11 shrink-0 items-center justify-center rounded-full text-ink hover:bg-[#e8eeeb]"
        >
          <ChevronLeft className="size-6" aria-hidden />
        </button>
      )}
      <div className={cx('min-w-0 flex-1', onBack && 'pt-1.5')}>
        <h1 className="text-[22px] font-bold leading-tight tracking-tight text-ink">{title}</h1>
        {subtitle && <div className="mt-1 text-sm text-muted">{subtitle}</div>}
      </div>
      {right}
    </div>
  )
}

export function SectionTitle({ children, right }: { children: ReactNode; right?: ReactNode }) {
  return (
    <div className="mb-2 flex items-center justify-between px-1">
      <h2 className="text-[15px] font-bold text-ink">{children}</h2>
      {right}
    </div>
  )
}

/** Círculo con las iniciales del activo (sin logos de marcas). */
export function Monogram({ text, className }: { text: string; className?: string }) {
  return (
    <div
      aria-hidden
      className={cx(
        'flex size-11 shrink-0 items-center justify-center rounded-2xl bg-[#eef2f0] text-[13px] font-bold tracking-tight text-ink',
        className,
      )}
    >
      {text.slice(0, 4)}
    </div>
  )
}
