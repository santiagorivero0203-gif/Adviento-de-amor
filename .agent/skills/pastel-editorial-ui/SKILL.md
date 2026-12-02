---
name: pastel-editorial-ui
description: Sistema de diseño Light & Pastel Editorial, escalas tipográficas fluidas, textura de papel sutil, radios consistentes y contraste WCAG AA.
---

# Pastel Editorial UI

## Variables y Superficies (`src/styles/design-tokens.css`)
- Fondo base: `--bg-canvas: #FFFDF9` y `--bg-paper: #FFF8F2`.
- Tarjetas: `#FFFFFF` con borde translúcido cálido (`rgba(110, 91, 104, 0.14)`).
- Tintas obligatorias: `--ink-primary: #3B2E38` y `--ink-secondary: #6E5B68`.

## Escalas Tipográficas Fluidas
- Título principal: `clamp(1.85rem, 3.8vw, 3rem)` en `Fraunces`.
- Títulos de carta: `clamp(1.4rem, 2.5vw, 1.95rem)` en `Fraunces`.
- Cuerpo de carta: `clamp(0.975rem, 1.2vw, 1.0625rem)` en `Plus Jakarta Sans` con `line-height: 1.72`.

## Geometría, Sombras y Textura
- Radios consistentes: `20px` para tarjetas y cajitas, `28px` para modales y hojas de carta, `999px` para pills e insignias.
- Sombras coloreadas con tinta cálida: `0 10px 30px -10px rgba(92, 61, 82, 0.10), 0 2px 8px -2px rgba(92, 61, 82, 0.05)`.
- Textura de papel sutil: SVG `feTurbulence` embebido como data-URI al `2%` de opacidad (`opacity: 0.02`) sobre `LetterPaper`.
- Espaciado generoso: priorizar whitespace respirable en móvil (`375px`) y escritorio (`1280px`).
