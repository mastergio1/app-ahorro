import { useId, useMemo } from 'react'
import { CircleCheck, Info, Lock, Scale, Wallet } from 'lucide-react'
import { COMISIONES, ETIQUETA_COMISION, ETIQUETA_PRECIO, MONTO_MINIMO } from '../config'
import { ASSETS, getAsset, type Asset } from '../data/assets'
import { simulatedSeries } from '../data/chart'
import { FUNDING_LABEL, FUNDING_METHODS } from '../data/funding'
import { appFee, fractionFor, traditionalFee, validateAmount, type AmountError } from '../lib/finance'
import { formatPct, formatShares, formatUSD, parseAmount } from '../lib/format'
import { Button, Card, Monogram, ScreenHeader, Tag, cx } from '../components/ui'
import { LineChart } from '../components/LineChart'
import { useDemo } from '../state/DemoContext'

export function Invest() {
  const { state } = useDemo()
  const { view = 'list', ticker } = state.route
  if (view === 'detail' && ticker) return <AssetDetail asset={getAsset(ticker)} />
  if (view === 'buy' && ticker) return <BuyFlow asset={getAsset(ticker)} />
  if (view === 'confirm') return <Confirmation />
  return <AssetList />
}

function AssetList() {
  const { state, navigate } = useDemo()
  return (
    <div className="pb-6">
      <ScreenHeader title="Invierte" subtitle={`Fracciones de acciones y ETF de EE.UU. desde $${MONTO_MINIMO}`} />
      <div className="space-y-4 px-5">
        <div className="flex items-center gap-2 rounded-2xl bg-warn-50 px-3 py-2.5 text-sm font-medium text-warn-700">
          <Info className="size-4 shrink-0" aria-hidden />
          Precios ilustrativos, no son datos de mercado.
        </div>
        <ul className="overflow-hidden rounded-3xl bg-surface ring-1 ring-line" aria-label="Activos disponibles">
          {ASSETS.map((a, i) => (
            <li key={a.ticker} className={cx(i > 0 && 'border-t border-line')}>
              <button
                type="button"
                onClick={() => navigate({ screen: 'invest', view: 'detail', ticker: a.ticker })}
                className="flex min-h-[72px] w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-accent-50"
                data-testid={`asset-${a.ticker}`}
              >
                <Monogram text={a.ticker} />
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-1.5">
                    <span className="font-bold text-ink">{a.ticker}</span>
                    <Tag>{a.kind}</Tag>
                  </span>
                  <span className="block text-sm leading-snug text-muted">{a.short}</span>
                </span>
                <span className="text-right">
                  <span className="tabular block font-bold text-ink">{formatUSD(a.price)}</span>
                  <span className="block text-[11px] font-medium text-subtle">ilustrativo</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
        <p className="flex items-center gap-2 px-1 text-sm text-muted">
          <Wallet className="size-4" aria-hidden />
          Saldo simulado disponible: <b className="tabular text-ink">{formatUSD(state.balance)}</b>
        </p>
      </div>
    </div>
  )
}

function AssetDetail({ asset }: { asset: Asset }) {
  const { navigate } = useDemo()
  const series = useMemo(() => simulatedSeries(asset.seed, asset.price, 40, 0.009, 0.0015), [asset])
  return (
    <div className="flex min-h-full flex-1 flex-col">
      <ScreenHeader
        title={asset.ticker}
        subtitle={asset.name}
        onBack={() => navigate({ screen: 'invest', view: 'list' })}
        backLabel="Volver a la lista"
        right={<Tag className="mt-2">{asset.kind}</Tag>}
      />
      <div className="space-y-4 px-5 pb-4">
        <div>
          <p className="tabular text-[36px] leading-none font-bold tracking-tight text-ink" data-testid="detail-price">
            {formatUSD(asset.price)}
          </p>
          <Tag tone="warn" className="mt-2">
            {ETIQUETA_PRECIO}
          </Tag>
        </div>
        <Card className="px-3 pb-3">
          <LineChart data={series} label={`Evolución simulada de ${asset.ticker}`} height={130} />
          <p className="mt-1 px-1 text-xs text-subtle">Evolución simulada · no son datos reales</p>
        </Card>
        <Card>
          <p className="text-xs font-semibold text-muted">¿Qué es {asset.ticker}?</p>
          <p className="mt-1 text-[17px] leading-relaxed font-medium text-ink" data-testid="detail-explain">
            {asset.explain}
          </p>
        </Card>
        <div className="flex items-center gap-2 px-1 text-sm text-muted">
          <CircleCheck className="size-4 text-accent-600" aria-hidden />
          Compra fracciones desde <b className="text-ink">${MONTO_MINIMO}</b>
        </div>
      </div>
      <div className="sticky bottom-0 mt-auto bg-gradient-to-t from-canvas via-canvas to-transparent px-5 pt-4 pb-5">
        <Button size="lg" block onClick={() => navigate({ screen: 'invest', view: 'buy', ticker: asset.ticker })} data-testid="btn-comprar">
          Comprar desde ${MONTO_MINIMO}
        </Button>
      </div>
    </div>
  )
}

const ERROR_TEXT: Record<Exclude<AmountError, null>, (balance: number) => string> = {
  vacio: () => 'Escribe un monto.',
  minimo: () => `El monto mínimo es ${formatUSD(MONTO_MINIMO)}.`,
  saldo: (b) => `Supera tu saldo simulado (${formatUSD(b)}).`,
}

function BuyFlow({ asset }: { asset: Asset }) {
  const { state, navigate, setBuyAmount, buy } = useDemo()
  const inputId = useId()
  const amount = parseAmount(state.buyAmount)
  const error = validateAmount(amount, state.balance)
  const ok = error === null
  const safe = ok ? amount : 0
  const shares = fractionFor(safe, asset.price)
  const fee = appFee(safe)
  const trad = traditionalFee(safe)

  return (
    <div className="flex min-h-full flex-1 flex-col">
      <ScreenHeader
        title={`Comprar ${asset.ticker}`}
        subtitle={
          <span className="tabular">
            {formatUSD(asset.price)} por acción · <span className="font-semibold text-warn-700">ilustrativo</span>
          </span>
        }
        onBack={() => navigate({ screen: 'invest', view: 'detail', ticker: asset.ticker })}
        backLabel={`Volver a ${asset.ticker}`}
      />

      <div className="space-y-3 px-5 pb-4">
        {/* Monto y fracción */}
        <Card className="overflow-hidden p-0">
          <div className="px-4 pt-3 pb-4">
            <label htmlFor={inputId} className="block text-center text-sm font-semibold text-muted">
              ¿Cuánto quieres invertir?
            </label>
            <div className="flex items-center justify-center">
              <span className="text-[36px] font-bold text-ink" aria-hidden>
                $
              </span>
              <input
                id={inputId}
                value={state.buyAmount}
                onChange={(e) => setBuyAmount(e.target.value.replace(/[^\d.,]/g, '').slice(0, 8))}
                inputMode="decimal"
                autoComplete="off"
                aria-describedby={`${inputId}-help`}
                aria-invalid={!ok}
                data-testid="input-monto"
                className="tabular min-w-0 rounded-xl bg-transparent text-center text-[42px] leading-tight font-bold tracking-tight text-ink focus:bg-accent-50 focus:outline-none"
                style={{ width: `${Math.max(2, state.buyAmount.length + 0.6)}ch` }}
              />
            </div>
            <p
              id={`${inputId}-help`}
              className={cx('text-center text-sm', ok ? 'text-muted' : 'font-semibold text-danger-700')}
              aria-live="polite"
            >
              {ok ? `Mínimo ${formatUSD(MONTO_MINIMO)} · Saldo simulado ${formatUSD(state.balance)}` : ERROR_TEXT[error](state.balance)}
            </p>
            <div className="mt-3 grid grid-cols-4 gap-2">
              {[5, 10, 25, 50].map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => setBuyAmount(String(v))}
                  aria-pressed={amount === v}
                  className={cx(
                    'min-h-11 rounded-xl text-sm font-semibold ring-1 transition-colors',
                    amount === v ? 'bg-accent-600 text-white ring-accent-600' : 'bg-surface text-ink ring-line hover:bg-accent-50',
                  )}
                >
                  ${v}
                </button>
              ))}
            </div>
          </div>
          <div className="bg-accent-700 px-4 py-3 text-white" data-testid="fraccion">
            <p className="text-sm text-white/85">Recibes aproximadamente</p>
            <p className="tabular text-[24px] leading-tight font-bold tracking-tight">
              {formatShares(shares)} <span className="text-base font-semibold">acciones de {asset.ticker}</span>
            </p>
            <p className="tabular mt-0.5 text-sm font-semibold text-white/90" data-testid="fraccion-ecuacion">
              {formatUSD(safe)} = {formatShares(shares)} acciones
            </p>
          </div>
        </Card>

        {/* Comparador de comisiones */}
        <Card id="comparador" className="scroll-mt-3" data-testid="comparador">
          <div className="flex items-center justify-between">
            <p className="flex items-center gap-2 font-bold text-ink">
              <Scale className="size-5 text-accent-600" aria-hidden />
              Comparador de comisiones
            </p>
            <Tag tone="warn">Ilustrativo</Tag>
          </div>
          <p className="mt-2 text-[15px] leading-relaxed text-ink" data-testid="comparador-texto">
            En una casa de bolsa tradicional ({formatPct(COMISIONES.tradicionalMin).replace('%', '')}–{formatPct(COMISIONES.tradicionalMax)} al comprar)
            pagarías{' '}
            <b className="tabular">
              entre {formatUSD(trad.min)} y {formatUSD(trad.max)}
            </b>
            . Aquí, <b className="tabular text-accent-700">{formatUSD(fee)}</b> (ilustrativo).
          </p>
          <div className="mt-3 space-y-2" aria-hidden>
            <div>
              <div className="mb-1 flex justify-between text-xs text-muted">
                <span>Casa de bolsa tradicional</span>
                <span className="tabular">hasta {formatUSD(trad.max)}</span>
              </div>
              <div className="h-2.5 rounded-full bg-[#c9d2ce]" />
            </div>
            <div>
              <div className="mb-1 flex justify-between text-xs text-muted">
                <span>Aquí ({formatPct(COMISIONES.app)})</span>
                <span className="tabular">{formatUSD(fee)}</span>
              </div>
              <div className="h-2.5 rounded-full bg-accent-100">
                <div className="h-full rounded-full bg-accent-600" style={{ width: `${(COMISIONES.app / COMISIONES.tradicionalMax) * 100}%` }} />
              </div>
            </div>
          </div>
          <p className="mt-2.5 text-xs text-subtle">Comisión de la app: {ETIQUETA_COMISION.toLowerCase()}.</p>
        </Card>

        {/* Métodos de fondeo */}
        <section aria-labelledby={`${inputId}-fondeo`}>
          <h2 id={`${inputId}-fondeo`} className="mb-2 px-1 text-[15px] font-bold text-ink">
            ¿Con qué pagas?
          </h2>
          <div role="radiogroup" aria-labelledby={`${inputId}-fondeo`} className="space-y-2">
            <label className="flex min-h-14 cursor-pointer items-center gap-3 rounded-2xl bg-surface px-4 py-2.5 ring-2 ring-accent-600">
              <input type="radio" name="fondeo" defaultChecked className="size-5 accent-[var(--color-accent-600)]" />
              <span className="flex-1">
                <span className="block font-semibold text-ink">Saldo simulado</span>
                <span className="tabular block text-sm text-muted">{formatUSD(state.balance)} disponibles</span>
              </span>
              <Wallet className="size-5 text-accent-600" aria-hidden />
            </label>
            <div className="grid grid-cols-3 gap-2">
              {FUNDING_METHODS.map((m) => (
                <label
                  key={m.id}
                  title={FUNDING_LABEL}
                  className="relative flex min-h-16 cursor-not-allowed flex-col justify-center rounded-2xl bg-[#eef2f0] px-3 py-2 text-muted"
                  data-testid={`fondeo-${m.id}`}
                >
                  <input type="radio" name="fondeo" disabled className="sr-only" />
                  <Lock className="absolute top-2 right-2 size-3.5 text-subtle" aria-hidden />
                  <span className="pr-4 text-[15px] leading-tight font-bold text-ink/70">{m.name}</span>
                  <span className="text-xs leading-snug">{m.detail}</span>
                  <span className="sr-only">. {FUNDING_LABEL}</span>
                </label>
              ))}
            </div>
            <p className="flex items-center gap-1.5 px-1 text-[13px] font-semibold text-warn-700" data-testid="fondeo-etiqueta">
              <Lock className="size-3.5" aria-hidden />
              {FUNDING_LABEL}
            </p>
          </div>
        </section>
      </div>

      <div className="sticky bottom-0 mt-auto border-t border-line bg-canvas/95 px-5 pt-2.5 pb-5 backdrop-blur">
        <p className="tabular mb-2 flex justify-between text-sm">
          <span className="text-muted">Total con comisión ilustrativa</span>
          <b className="text-ink" data-testid="total">
            {formatUSD(safe + fee)}
          </b>
        </p>
        <Button size="lg" block disabled={!ok} onClick={() => buy(asset.ticker, amount)} data-testid="btn-confirmar-compra">
          Confirmar compra simulada
        </Button>
      </div>
    </div>
  )
}

function Confirmation() {
  const { state, navigate } = useDemo()
  const order = state.orders.find((o) => o.id === state.route.orderId) ?? state.orders[state.orders.length - 1]

  if (!order) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center p-6 text-center">
        <p className="text-muted">Aún no hay compras en esta demo.</p>
        <Button className="mt-4" onClick={() => navigate({ screen: 'invest', view: 'list' })}>
          Ir a Invierte
        </Button>
      </div>
    )
  }

  return (
    <div className="flex min-h-full flex-1 flex-col px-5 pt-8 pb-6" data-testid="confirmacion">
      <div className="text-center">
        <span className="mx-auto flex size-20 animate-pop items-center justify-center rounded-full bg-accent-600 text-white shadow-lg shadow-accent-800/25">
          <CircleCheck className="size-10" aria-hidden />
        </span>
        <h1 className="mt-5 text-[24px] font-bold tracking-tight text-ink">¡Compra simulada realizada!</h1>
        <p className="tabular mt-2 text-[17px] text-muted">
          Recibiste <b className="text-ink">{formatShares(order.shares)} acciones</b> de {order.ticker} por{' '}
          <b className="text-ink">{formatUSD(order.amount)}</b>.
        </p>
      </div>

      <Card className="tabular mt-6 space-y-2 text-[15px]">
        {[
          ['Activo', `${order.ticker} · ${getAsset(order.ticker).name}`],
          ['Monto', formatUSD(order.amount)],
          ['Precio (ilustrativo)', formatUSD(order.price)],
          ['Fracción', `${formatShares(order.shares)} acciones`],
          ['Comisión (ilustrativa)', formatUSD(order.fee)],
        ].map(([k, v]) => (
          <div key={k} className="flex justify-between gap-3">
            <span className="text-muted">{k}</span>
            <span className="text-right font-semibold text-ink">{v}</span>
          </div>
        ))}
      </Card>

      <p className="mt-4 flex gap-2 rounded-2xl bg-warn-50 p-3 text-sm text-warn-700">
        <Info className="mt-0.5 size-4 shrink-0" aria-hidden />
        Esto es una simulación: no se movió dinero real ni se envió ninguna orden.
      </p>

      <div className="mt-auto space-y-2 pt-6">
        <Button size="lg" block onClick={() => navigate({ screen: 'portfolio' })} data-testid="btn-ver-portafolio">
          Ver mi portafolio
        </Button>
        <Button variant="ghost" block onClick={() => navigate({ screen: 'invest', view: 'list' })}>
          Seguir invirtiendo
        </Button>
      </div>
    </div>
  )
}
