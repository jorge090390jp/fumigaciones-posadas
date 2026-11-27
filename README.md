# Fumigaciones Posadas

Landing page de **Fumigaciones Posadas**, empresa de control de plagas para casas, negocios, industria y transporte de carga en Monterrey y su área metropolitana.

## Stack

- [Next.js 16](https://nextjs.org) (App Router, `cacheComponents`, Turbopack)
- React 19 + TypeScript (modo estricto)
- Tailwind CSS 4 (tokens definidos con `@theme` en `src/app/globals.css`)
- [Motion](https://motion.dev) para animaciones
- [react-icons](https://react-icons.github.io/react-icons/)
- Fuentes de Google vía `next/font`: Big Shoulders (títulos) y Onest (texto)
- Gestor de paquetes: **pnpm**

## Requisitos

- Node.js 20 o superior
- pnpm 10 (`corepack enable` lo activa usando la versión fijada en `package.json`)

## Instalación y uso

```bash
pnpm install
pnpm dev       # servidor de desarrollo en http://localhost:3000
pnpm build     # build de producción
pnpm start     # sirve el build de producción
pnpm lint      # ESLint
```

## Secciones

En orden de aparición (`src/app/page.tsx`), con su ancla:

| Sección      | Componente     | Ancla              |
| ------------ | -------------- | ------------------ |
| Hero         | `Hero`         | `#inicio`          |
| Cotizador    | `QuoteWizard`  | `#cotizador`       |
| Plagas       | `Pests`        | `#plagas`          |
| Servicios    | `Services`     | `#servicios`       |
| Comparativa  | `Comparison`   | `#comparativa`     |
| Cumplimiento | `Compliance`   | `#cumplimiento`    |
| Proceso      | `Process`      | `#como-trabajamos` |
| Cobertura    | `Coverage`     | `#cobertura`       |
| Galería      | `Gallery`      | `#galeria`         |
| Preguntas    | `Faq`          | `#preguntas`       |
| CTA final    | `FinalCta`     | `#contacto`        |

Además: `Header` con menú móvil, `Footer` y botón flotante de WhatsApp.

### Cotizador

`QuoteWizard` es un asistente de 4 pasos (plaga → lugar → municipio → para cuándo). Al terminar arma un mensaje con las respuestas y abre WhatsApp con él prellenado usando `buildWhatsAppUrl`.