---
name: animejs-choreography
description: Presets de easing pastel, limpieza en React, SVG line-drawing y secuencia 3D de apertura de sobre con animejs@3.2.2.
---

# Anime.js Choreography

## Presets de Easing Pastel
- **Rebotes tiernos / entrada de UI:** `spring(1, 80, 12, 0)`
- **Revelaciones editoriales y trazos SVG:** `easeOutExpo`
- **Flotación ambiental y respiración:** `easeInOutSine`
- **Feedback de error suave (shake):** `easeOutElastic(1, .6)`

## Coreografía Exacta de `envelopeTimeline.ts`
1. **Entrada elástica** del sobre cerrado (`scale: [0.9, 1]`, `translateY: [24, 0]`, `opacity: [0, 1]`).
2. **Al tocar el sello de lacre:** pulso de presión (`scale: [1, 1.14, 0.7]`) + disolución suave (`opacity: [1, 0]`).
3. **Apertura 3D de la solapa superior:** `rotateX: [0, -180]` con `transformOrigin: 'top center'` y contenedor padre con `perspective: 1000px`.
4. **Deslizamiento ascendente de la carta:** `translateY` hacia arriba saliendo del bolsillo del sobre y transición limpia hacia `LetterPaper`.
5. **Celebración simultánea:** disparo de `particleBurst` pastel + animación SVG del día usando `anime.setDashoffset`.

## Higiene Obligatoria
- Siempre devolver función `cleanup()` que llame `anime.remove(...)` y `.pause()` sobre los timelines activos.
- Respetar `reducedMotion`: acortar duraciones a `<= 150ms` y omitir rotaciones 3D pronunciadas.
