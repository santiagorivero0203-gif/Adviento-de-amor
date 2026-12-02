---
name: romantic-content-cms
description: Estructura de datos AdventDay en src/data/adventContent.ts, rotación de minijuegos sin repeticiones consecutivas y curaduría editorial.
---

# Romantic Content CMS

## Archivo Único de Edición
- Todo el contenido editable vive en `src/data/adventContent.ts`.
- Cabecera marcada con `// EDITA AQUÍ` explicando `CALENDAR_CONFIG` y `ADVENT_DAYS`.

## Reglas de Distribución (Días 1 al 24)
- **Minijuegos (días 1-23):** Rotar entre los 7 tipos (`scratch`, `catch`, `memory`, `constellation`, `trivia`, `unscramble`, `lovemeter`) de modo que **nunca se repita el mismo tipo dos días seguidos**.
- **Día 24:** Reservado exclusivamente para `type: 'finale'`.
- **Temas pastel (`theme`):** Alternar `'rose' | 'lavender' | 'peach' | 'mint' | 'vanilla'` sin repetir consecutivo.
- **Escenas SVG (`svgScene`):** Rotar los 8 `SvgSceneType` a lo largo de los 24 días.
- **Extras especiales:** Incluir `coupon` en ~6 días clave y `song` en ~6 días clave.
