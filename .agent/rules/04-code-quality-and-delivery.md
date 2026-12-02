# Regla 04 — Calidad de Código, Arquitectura y Entrega

## TypeScript Estricto
- `strict: true`, `noUnusedLocals: true`, `noUnusedParameters: true` en `tsconfig.json`.
- Prohibido usar `any`, `@ts-ignore` o dejar imports sin utilizar.
- Prohibido utilizar librerías externas de iconos o emojis como elemento visual principal; todos los gráficos deben ser SVGs inline artesanales.

## Contenido Centralizado
- Todos los textos, configuraciones generales, dedicatorias, vales, canciones y parámetros de minijuegos de los 24 días deben residir exclusivamente en `src/data/adventContent.ts`.
- Incluir comentarios claros `// EDITA AQUÍ` en la cabecera de `src/data/adventContent.ts`.

## Verificación Obligatoria Pre-Entrega
- Ejecutar `npm.cmd install`.
- Ejecutar `npx.cmd tsc --noEmit` (0 errores).
- Ejecutar `npm.cmd run build` (compilación limpia de producción en `dist/`).
