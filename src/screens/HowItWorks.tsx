import { ArrowDown, Building2, Check, Landmark, ShieldCheck, Smartphone, UserRound, type LucideIcon } from 'lucide-react'
import { NOMBRE_APP } from '../config'
import { ScreenHeader, Tag } from '../components/ui'
import { useDemo } from '../state/DemoContext'

interface Node {
  title: string
  detail: string
  Icon: LucideIcon
  emphasis?: boolean
}

const NODES: Node[] = [
  { title: 'Usuario', detail: 'Residente en Venezuela', Icon: UserRound },
  { title: `App ${NOMBRE_APP}`, detail: 'Educación, metas y órdenes', Icon: Smartphone, emphasis: true },
  { title: 'Casa de bolsa autorizada por SUNAVAL', detail: 'Modelo omnibus: una cuenta global a nombre de sus clientes', Icon: Landmark },
  { title: 'Socio de infraestructura en EE.UU.', detail: 'Custodia y ejecución · socio propuesto', Icon: Building2 },
]

const CONTROLS = ['KYC', 'SDN/PEP', 'Antilavado', 'Sin fondos vinculados al gobierno']

export function HowItWorks() {
  const { navigate } = useDemo()
  return (
    <div className="pb-6">
      <ScreenHeader title="¿Cómo funciona?" onBack={() => navigate({ screen: 'home' })} backLabel="Volver al inicio" />
      <div className="px-5">
        <Tag tone="warn" className="px-3 py-1 text-[13px]">
          Arquitectura propuesta, en evaluación legal
        </Tag>

        <figure className="mt-3" aria-label="Diagrama de la arquitectura propuesta" data-testid="diagrama">
          <div className="grid grid-cols-[44px_1fr] gap-3">
            {/* Capa transversal de cumplimiento */}
            <div className="flex flex-col items-center gap-3 rounded-2xl bg-accent-700 py-4 text-white" aria-hidden>
              <ShieldCheck className="size-6" />
              <span className="text-[13px] font-bold tracking-[0.18em] [writing-mode:vertical-rl] rotate-180">CUMPLIMIENTO</span>
            </div>

            {/* Flujo principal */}
            <ol className="flex flex-col">
              {NODES.map(({ title, detail, Icon, emphasis }, i) => (
                <li key={title} className="flex flex-col">
                  <div
                    className={
                      'relative flex items-center gap-3 rounded-2xl p-3 ring-1 ' +
                      (emphasis ? 'bg-accent-50 ring-accent-200' : 'bg-surface ring-line')
                    }
                  >
                    <span aria-hidden className="absolute top-1/2 -left-3 h-0.5 w-3 bg-accent-200" />
                    <span
                      className={
                        'flex size-11 shrink-0 items-center justify-center rounded-xl ' +
                        (emphasis ? 'bg-accent-600 text-white' : 'bg-[#eef2f0] text-ink')
                      }
                    >
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[16px] leading-snug font-bold text-ink">{title}</p>
                      <p className="text-[13px] leading-snug text-muted">{detail}</p>
                    </div>
                  </div>
                  {i < NODES.length - 1 && (
                    <div className="flex h-7 items-center justify-center text-accent-600" aria-hidden>
                      <ArrowDown className="size-5" strokeWidth={2.5} />
                    </div>
                  )}
                </li>
              ))}
            </ol>
          </div>

          <figcaption className="mt-3 rounded-2xl bg-surface p-3.5 ring-1 ring-line">
            <p className="flex items-center gap-2 font-bold text-ink">
              <ShieldCheck className="size-5 text-accent-600" aria-hidden />
              Cumplimiento en todo el flujo
            </p>
            <p className="sr-only">Cumplimiento: KYC · SDN/PEP · antilavado · sin fondos vinculados al gobierno</p>
            <ul className="mt-2.5 flex flex-wrap gap-1.5" aria-hidden>
              {CONTROLS.map((c) => (
                <li key={c} className="flex items-center gap-1 rounded-full bg-accent-50 px-2.5 py-1 text-[13px] leading-snug font-semibold text-accent-800">
                  <Check className="size-3.5 shrink-0" strokeWidth={3} />
                  {c}
                </li>
              ))}
            </ul>
          </figcaption>
        </figure>

        <p className="mt-3 text-xs leading-relaxed text-subtle">
          Los socios mencionados son propuestos. No existe aún una alianza firmada ni una licencia obtenida.
        </p>
      </div>
    </div>
  )
}
