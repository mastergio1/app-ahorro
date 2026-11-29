# app-ahorro · Prototipo de demostración

Una app para aprender, ahorrar e invertir. **Esto es una demo visual del concepto, no un producto real:** todos los datos son simulados y no es una oferta de inversión.

Camino de tres pasos: **Aprende → Ahorra → Invierte**. Fracciones de acciones y ETF de EE.UU. desde $5, comisiones bajas (ilustrativas), educación financiera simple y una arquitectura propuesta con un socio regulado.

## Cómo correrlo

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # compila a /dist
npm run preview  # sirve /dist en http://localhost:4173
```

## Dónde cambiar las cosas

| Qué | Archivo |
| --- | --- |
| Nombre de la app (`NOMBRE_APP`, por defecto "Prototipo"), lema, banner, comisiones, monto mínimo y color de acento | `src/config.ts` |
| Activos y precios ilustrativos | `src/data/assets.ts` |
| Lecciones y preguntas | `src/data/lessons.ts` |
| Saldo simulado y meta de ejemplo | `src/data/user.ts` |
| Métodos de fondeo (deshabilitados) | `src/data/funding.ts` |
| Pasos y textos de la demo guiada | `src/state/guided.ts` |

## Modo presentación

- **Demo guiada**: botón a la derecha del teléfono. Recorre las 8 pantallas con un botón grande "Siguiente" (o las flechas → y ← del teclado; Esc para salir). Arranca siempre desde cero.
- **Reiniciar demo**: borra el progreso guardado y vuelve a la bienvenida.
- El progreso se guarda en `localStorage` solo para recordar dónde quedó la demo. Si no está disponible, la demo funciona igual en memoria.

## Despliegue en Vercel

1. Entra a <https://vercel.com/new> con tu cuenta y elige **Import Git Repository** → `mastergio1/app-ahorro`.
2. Vercel detecta **Vite** solo. Deja los valores por defecto: Build Command `npm run build`, Output Directory `dist`. No necesita variables de entorno.
3. Pulsa **Deploy**. Cada push a la rama de producción (por defecto `main`) publica una nueva versión; cada push a otra rama crea una vista previa.

## Reglas de honestidad que cumple

- Banner fijo en todas las pantallas: "Prototipo de demostración · Datos simulados · No es una oferta de inversión".
- Precios marcados como ilustrativos; comisiones marcadas como ilustrativas, sujetas a definición.
- Sin logos ni colores de marcas reales. No se nombra a ningún socio: el de EE.UU. aparece solo como "socio de infraestructura propuesto".
- No se recolectan datos personales, no hay backend ni APIs externas.
