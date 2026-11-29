/** Métodos de fondeo. Todos deshabilitados en la demo. */
export interface FundingMethod {
  id: string
  name: string
  detail: string
}

export const FUNDING_METHODS: FundingMethod[] = [
  { id: 'pago-movil', name: 'Pago Móvil', detail: 'Bolívares (Bs)' },
  { id: 'usdt', name: 'USDT', detail: 'Dólar digital' },
  { id: 'zinli', name: 'Zinli', detail: 'Billetera en dólares' },
]

export const FUNDING_LABEL = 'Próximamente, mediante socio autorizado'
