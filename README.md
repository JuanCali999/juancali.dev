# Portfolio de Juan Calisaya

Sitio personal en Astro. La identidad es híbrida: página editorial, con una terminal opcional y diagramas que explican cada proyecto.

La rama publicada sigue en `main`. Esta propuesta está en `feature/portfolio-hybrid`.

## Ejecutar

```sh
npm install
npm run dev
```

- Inglés: http://localhost:4321/
- Español: http://localhost:4321/es

`npm run build` genera el sitio en `dist/`.

## Qué hace cada interacción

- **Ctrl K** abre la navegación rápida. Flechas, Enter y Escape la manejan. También hay un botón de búsqueda, así que no depende del atajo.
- **Terminal.** Acepta `whoami`, `projects`, `skills`, `experience`, `theme`, `clear` y `help`. Las flechas recorren el historial. No llama al sistema.
- **Trazos SVG.** Cada línea lleva `pathLength="1"`. El CSS la esconde con `stroke-dashoffset: 1` y la dibuja al entrar en pantalla. `prefers-reduced-motion` deja el trazo completo, sin animación.
- **Temas.** Claro y oscuro, guardados en `localStorage` bajo la clave `theme`.

## Qué no está

TeleRehab no tiene una descripción confirmada en este repositorio, así que no aparece. El teléfono queda fuera de la página. No hay métricas ni detalle interno de Santillana.
