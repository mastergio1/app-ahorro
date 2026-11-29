import { useMemo } from 'react'
import { ChartPie, ChevronRight, Lightbulb, Workflow } from 'lucide-react'
import { MONTO_MINIMO } from '../config'
import { getAsset } from '../data/assets'
import { simulatedSeries } from '../data/chart'
import { formatShares, formatUSD } from '../lib/format'
import { Button, Card, Monogram, ScreenHeader, SectionTitle, Tag } from '../components/ui'
import { LineChart } from '../components/LineChart'
import { useDemo } from '../state/DemoContext'

export function Portfolio() {
  const { state, navigate } = useDemo()
  const positions = state.holdings.map((h) => {
    const asset = getAsset(h.ticker)
    return { ...h, asset, value: h.shares * asset.price }
  })
  const total = positions.reduce((s, p) => s + p.value, 0)
  const series = useMemo(() => (total > 0 ? simulatedSeries(7, total, 30, 0.01, 0.0012) : []), [total])

  return (
    <div className="pb-6">
      <ScreenHeader title="Portafolio" subtitle="Tus inversiones en esta demo" right={<Tag className="mt-2">Simulado</Tag>} />

      <div className="space-y-4 px-5">
        {positions.length === 0 ? (
          <Card className="flex flex-col items-center py-8 text-center">
            <span className="flex size-14 items-center justify-center rounded-full bg-accent-50 text-accent-700">
              <ChartPie className="size-7" aria-hidden />
            </span>
            <p className="mt-3 font-bold text-ink">Aún no tienes inversiones</p>
            <p className="mt-1 text-sm text-muted">Empieza con ${MONTO_MINIMO} en una fracción de acción o ETF.</p>
            <Button className="mt-4" onClick={() => navigate({ screen: 'invest', view: 'list' })}>
              Ir a Invierte
            </Button>
          </Card>
        ) : (
          <>
            <Card className="px-3 pb-3">
              <div className="px-1">
                <p className="text-sm text-muted">Valor total (simulado)</p>
                <p className="tabular text-[32px] font-bold tracking-tight text-ink" data-testid="portafolio-total">
                  {formatUSD(total)}
                </p>
              </div>
              <div className="mt-2">
                <LineChart data={series} label="Evolución simulada del portafolio en 30 días" height={120} />
              </div>
              <p className="mt-1 px-1 text-xs text-subtle">Evolución simulada de 30 días · no representa resultados reales</p>
            </Card>

            <section>
              <SectionTitle>Posiciones</SectionTitle>
              <ul className="overflow-hidden rounded-3xl bg-surface ring-1 ring-line">
                {positions.map((p, i) => (
                  <li key={p.ticker} className={i > 0 ? 'border-t border-line' : ''} data-testid={`posicion-${p.ticker}`}>
                    <div className="flex min-h-[68px] items-center gap-3 px-4 py-3">
                      <Monogram text={p.ticker} />
                      <div className="min-w-0 flex-1">
                        <p className="font-bold text-ink">{p.ticker}</p>
                        <p className="tabular text-sm text-muted">{formatShares(p.shares)} acciones</p>
                      </div>
                      <div className="tabular text-right">
                        <p className="font-bold text-ink">{formatUSD(p.value)}</p>
                        <p className="text-xs text-muted">Invertido {formatUSD(p.invested)}</p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          </>
        )}

        <div className="flex gap-3 rounded-2xl bg-accent-50 p-4 text-accent-800">
          <Lightbulb className="mt-0.5 size-5 shrink-0" aria-hidden />
          <p className="text-[15px] leading-relaxed">
            <b>Invertir es de largo plazo.</b> Los precios suben y bajan. Repartir tu dinero y aportar con constancia ayuda a manejar el riesgo.
          </p>
        </div>

        <button
          type="button"
          onClick={() => navigate({ screen: 'how' })}
          className="flex min-h-11 w-full items-center gap-3 rounded-2xl px-1 py-2 text-left text-sm font-semibold text-accent-700 hover:bg-accent-50"
        >
          <Workflow className="size-5" aria-hidden />
          <span className="flex-1">¿Cómo funciona por dentro?</span>
          <ChevronRight className="size-5" aria-hidden />
        </button>
      </div>
    </div>
  )
}
