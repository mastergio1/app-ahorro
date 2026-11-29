/** Micro-lecciones de educación financiera (contenido de ejemplo). */
export interface LessonCard {
  title: string
  body: string
}

export interface Quiz {
  question: string
  options: string[]
  correct: number
  /** Explicación que se muestra después de responder. */
  explain: string
}

export interface Lesson {
  id: string
  title: string
  minutes: number
  cards: LessonCard[]
  quiz: Quiz
}

export const LESSONS: Lesson[] = [
  {
    id: 'ahorrar',
    title: '¿Qué es ahorrar?',
    minutes: 1,
    cards: [
      {
        title: 'Guardar para después',
        body: 'Ahorrar es separar una parte de lo que recibes hoy para usarla en el futuro.',
      },
      {
        title: 'Primero tú',
        body: 'Aparta tu ahorro apenas recibes tu dinero. No esperes a ver qué sobra al final del mes.',
      },
      {
        title: 'Un fondo para imprevistos',
        body: 'Lo ideal es tener guardado lo que gastas en 3 a 6 meses, por si surge una emergencia.',
      },
      {
        title: 'Poco a poco suma',
        body: '$5 a la semana son $260 en un año. Lo importante es la constancia, no el monto.',
      },
    ],
    quiz: {
      question: '¿Cuándo conviene apartar el ahorro?',
      options: ['Apenas recibo mi dinero', 'Al final del mes, si sobra algo', 'Solo cuando gane más'],
      correct: 0,
      explain: 'Si ahorras primero, el ahorro no depende de lo que sobre.',
    },
  },
  {
    id: 'accion',
    title: '¿Qué es una acción?',
    minutes: 1,
    cards: [
      {
        title: 'Un pedacito de una empresa',
        body: 'Una acción te hace dueño de una pequeña parte de una empresa, como Apple o Coca-Cola.',
      },
      {
        title: '¿Cómo puedes ganar?',
        body: 'Si a la empresa le va bien, tu acción puede valer más. Algunas también reparten parte de sus ganancias.',
      },
      {
        title: 'También puede bajar',
        body: 'El precio sube y baja todos los días. Invertir siempre tiene riesgo: puedes perder dinero.',
      },
      {
        title: 'No necesitas una entera',
        body: 'Con fracciones puedes empezar con $5 y tener solo una parte de una acción.',
      },
    ],
    quiz: {
      question: 'Si compras una acción de una empresa, ¿qué eres?',
      options: ['Dueño de una pequeña parte', 'Alguien que le prestó dinero', 'Empleado de la empresa'],
      correct: 0,
      explain: 'Una acción es una parte de la propiedad de la empresa.',
    },
  },
  {
    id: 'etf',
    title: '¿Qué es un ETF?',
    minutes: 1,
    cards: [
      {
        title: 'Una canasta de inversiones',
        body: 'Un ETF es un fondo que reúne muchas acciones en un solo producto que puedes comprar.',
      },
      {
        title: 'No pones todo en un solo lugar',
        body: 'Con una compra repartes tu dinero entre cientos de empresas. Si a una le va mal, pesa menos.',
      },
      {
        title: 'Un ejemplo',
        body: 'VOO reúne a las 500 empresas más grandes de Estados Unidos en un solo fondo.',
      },
    ],
    quiz: {
      question: '¿Cuál es la principal ventaja de un ETF?',
      options: ['Reparte tu dinero en muchas empresas', 'Garantiza ganancias', 'No tiene ningún riesgo'],
      correct: 0,
      explain: 'Un ETF diversifica tu dinero, pero ninguna inversión garantiza ganancias.',
    },
  },
]

export const BADGE = {
  title: 'Inversionista en formación',
  description: 'Completaste las 3 lecciones básicas.',
}
