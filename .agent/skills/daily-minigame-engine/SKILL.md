---
name: daily-minigame-engine
description: Contrato estricto MiniGameProps, estética Cozy Pastel Pixel-Art, objetos interactuables de la carta, ciclo intro -> playing -> won en MiniGameHost y estándares mobile-first.
---

# Daily Mini-Game Engine

## Contrato Estricto (`src/games/types.ts`)
```ts
export interface MiniGameProps<TConfig = unknown> {
  config: TConfig;
  accentColor: string;
  onComplete: () => void;
  assistRequested?: boolean;
  day?: AdventDay;
}
```

## Motor Pixel-Art y Objetos de la Carta (`src/games/pixelSprites.tsx`)
- Todos los sprites usan SVG `viewBox="0 0 16 16"` con `shape-rendering="crispEdges"`, contorno `#3B2E38` y rellenos pastel.
- `getDayLetterObjects(day)` extrae de 3 a 4 objetos interactivos vinculados al `svgScene`, `coupon` y `song` reales de la carta del día.
- `<InteractivePixelProp />` garantiza área táctil mínima `48x48px`, rebote elástico con Anime.js y mini ráfaga de partículas `variant: 'pixel'`.

## Orquestación Mobile-First en `MiniGameHost.tsx`
- Montar dinámicamente uno de los 8 minijuegos con estrechamiento exhaustivo por `miniGame.type` dentro de un marco **Pocket Pixel Desk** compacto para caber en `360x667` sin scroll.
- Ciclo de vida: `intro` -> `playing` -> `won`.
- Temporizador de cortesía de **20 segundos** en estado `playing`: habilita el botón discreto `"Necesito ayuda"`.
- Limpieza garantizada de `setTimeout`, `setInterval` y `requestAnimationFrame` al desmontar.
- En estado `won`: invocar `triggerParticleBurst({ variant: 'pixel' })`, mostrar `"¡Desbloqueaste la carta de hoy!"` y avanzar al sobre 3D.
