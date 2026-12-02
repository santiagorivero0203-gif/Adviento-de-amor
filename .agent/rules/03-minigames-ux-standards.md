# Regla 03 — Estándares UX de Minijuegos Diarios (Cozy Pastel Pixel-Art & Mobile-First)

## Experiencia "Cozy UX" y Estética Pixel-Art Pastel
- Cada minijuego debe completarse en **15 a 35 segundos**. Son un preludio tierno y satisfactorio, nunca un obstáculo frustrante.
- Estética **Cozy Pastel Pixel-Art**: sprites SVG nítidos (`shape-rendering="crispEdges"`), botones con bisel táctil retro (`.pixel-btn`), escenario cuadriculado suave (`.pixel-stage`) y raspado cuantizado por bloques píxel manteniendo la paleta pastel clara y tintas `#3B2E38` / `#6E5B68`.
- **Objetos interactuables de la carta:** Cada día integra los objetos pixel-art derivados de su carta (`getDayLetterObjects(day)`) tanto en el minijuego como en una bandeja interactiva dentro de la carta.
- **Cero pantallas de "Game Over" punitivas:** Si ocurre un error o toque fuera de orden, mostrar feedback suave (shake elástico con Anime.js + mensaje cariñoso) y permitir continuar al instante.
- Tras 20 segundos jugando, habilitar un botón discreto `"Necesito ayuda"` para orientar o desbloquear sin estrés.

## Ergonomía Táctil y Mobile-First
- Diseño pensado primero para pantallas móviles (`360px`–`390px`) usando unidades `dvh`, bottom-sheet modal en móvil y altura compacta para jugar sin scroll vertical innecesario.
- Todos los botones, fichas y objetos interactivos deben medir mínimo `44x44px` con `touch-action: manipulation`.
- En juegos de arrastre o raspado (`ScratchHeartGame`, `CatchCharmsGame`), aplicar `touch-action: none` y usar `PointerEvents` (`onPointerDown`, `onPointerMove`, `onPointerUp`) para compatibilidad total con iOS Safari, Android y escritorio.

## Victoria, Transición y Rejugabilidad
- Al completar el minijuego: disparar una explosión de partículas pixel pastel (`triggerParticleBurst({ variant: 'pixel' })`), mostrar `"¡Desbloqueaste la carta de hoy!"` y transicionar fluidamente a `EnvelopeStage`.
- Una vez abierto un día, la usuaria puede ir directo a leer la carta o pulsar un botón discreto `"Volver a jugar el detalle de hoy"`.
