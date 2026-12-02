# Regla 02 — Ingeniería de Animaciones con Anime.js

## Versión y API Bloqueadas
- Usar exclusivamente `animejs@3.2.2` + `@types/animejs`.
- Prohibido usar Anime.js v4 beta o mezclar con Framer Motion.
- Utilizar únicamente las APIs estables de v3: `anime({...})`, `anime.timeline()`, `anime.stagger()`, `anime.setDashoffset`, `anime.remove()`.

## Higiene en React y Ciclo de Vida
- Toda animación iniciada dentro de un `useEffect` debe ejecutar `anime.remove(targets)` o `.pause()` en su función de limpieza (`cleanup`) para prevenir fugas de memoria o animaciones duplicadas bajo `React.StrictMode`.
- Cualquier nodo DOM temporal creado para partículas debe eliminarse en el callback `complete` y limpiarse si el componente se desmonta.

## Rendimiento a 60fps
- Animar preferentemente propiedades compuestas por GPU: `transform` (`translateX`, `translateY`, `scale`, `rotate`, `rotateX`), `opacity` y `strokeDashoffset`.
- Evitar animar `width`, `height`, `top`, `left` o `boxShadow` en bucles continuos.

## Accesibilidad (`prefers-reduced-motion`)
- Detectar `prefers-reduced-motion: reduce` mediante `useReducedMotion`.
- Cuando esté activo: acortar todas las duraciones a `<= 150ms`, evitar movimientos 3D amplios y desactivar partículas o pulsos continuos sin interrumpir el flujo funcional de la aplicación.
