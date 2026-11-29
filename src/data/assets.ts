/** Activos de la demo. Todos los precios son ILUSTRATIVOS, no son datos de mercado. */
export type AssetKind = 'ETF' | 'Acción'

export interface Asset {
  ticker: string
  name: string
  kind: AssetKind
  /** Precio ilustrativo en USD. */
  price: number
  /** Una línea simple: qué es. */
  short: string
  /** Explicación en una frase para el detalle. */
  explain: string
  /** Semilla para la serie simulada del gráfico. */
  seed: number
}

export const ASSETS: Asset[] = [
  {
    ticker: 'VOO',
    name: 'Vanguard S&P 500 ETF',
    kind: 'ETF',
    price: 540,
    short: 'Las 500 empresas más grandes de EE.UU.',
    explain: 'Con una sola compra tienes un pedacito de las 500 empresas más grandes de Estados Unidos.',
    seed: 11,
  },
  {
    ticker: 'QQQ',
    name: 'Invesco QQQ Trust',
    kind: 'ETF',
    price: 495,
    short: '100 grandes empresas, con mucha tecnología',
    explain: 'Reúne a 100 de las empresas más grandes del índice Nasdaq, con mucho peso en tecnología.',
    seed: 23,
  },
  {
    ticker: 'VTI',
    name: 'Vanguard Total Stock Market ETF',
    kind: 'ETF',
    price: 290,
    short: 'Casi todo el mercado de EE.UU.',
    explain: 'Incluye miles de empresas de Estados Unidos, grandes y pequeñas, en un solo fondo.',
    seed: 37,
  },
  {
    ticker: 'AAPL',
    name: 'Apple',
    kind: 'Acción',
    price: 230,
    short: 'Fabricante del iPhone y la Mac',
    explain: 'Al comprarla eres dueño de una parte muy pequeña de Apple, la empresa del iPhone.',
    seed: 41,
  },
  {
    ticker: 'MSFT',
    name: 'Microsoft',
    kind: 'Acción',
    price: 420,
    short: 'Programas, nube e inteligencia artificial',
    explain: 'Al comprarla eres dueño de una parte muy pequeña de Microsoft, la empresa de Windows y Office.',
    seed: 53,
  },
  {
    ticker: 'KO',
    name: 'Coca-Cola',
    kind: 'Acción',
    price: 68,
    short: 'Bebidas en más de 200 países',
    explain: 'Al comprarla eres dueño de una parte muy pequeña de Coca-Cola, que vende bebidas en todo el mundo.',
    seed: 67,
  },
]

export const getAsset = (ticker: string): Asset =>
  ASSETS.find((a) => a.ticker === ticker) ?? ASSETS[0]
