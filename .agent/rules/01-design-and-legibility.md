# Regla 01 — Estética, Legibilidad y Accesibilidad (WCAG AA)

## Principios Visuales Obligatorios
- **Prohibido:** Fondos negros o muy oscuros, colores neón, gradientes saturados agresivos, bordes gruesos desordenados, saturación visual excesiva o sombras negras duras.
- **Estilo:** Light & Pastel Editorial, cálido, pulcro, respirable y cute sin perder sobriedad tipográfica.

## Paleta Pastel Obligatoria
- **Superficies base:**
  - Fondo lienzo: `#FFFDF9` (crema cálido)
  - Papel suave: `#FFF8F2`
  - Tarjetas / Modales: `#FFFFFF`
- **Acentos pastel armónicos (máximo 5 tonos):**
  - Rosa Nube: `#F9D8E6`
  - Lavanda Suave: `#E5DCFA`
  - Melocotón Crema: `#FDE2CF`
  - Menta Clara: `#D7F2E8`
  - Vainilla: `#FDF2C8`
- **Tintas de lectura (Contraste WCAG AA):**
  - Tinta principal: `#3B2E38` (ciruela/carbón cálido, contraste >= 9:1 sobre blanco y crema).
  - Tinta secundaria: `#6E5B68` (contraste >= 4.6:1 sobre blanco y crema).
  - **Regla estricta:** Nunca usar texto blanco sobre fondos pastel claros.

## Tipografía Editorial
- **Títulos, encabezados y números de día:** `Fraunces` (Serif editorial cálida).
- **Cuerpo de cartas, controles y etiquetas:** `Plus Jakarta Sans` (Sans-serif redondeada y altamente legible).

## Estados Claros de las 24 Cajitas
1. `locked`: Opacidad controlada, borde punteado sutil, candado SVG artesanal y fecha visible (ej. `"14 Dic"`).
2. `ready`: Fondo pastel vivo, pulso suave animado con Anime.js, sello `"Listo para abrir"` y elevación limpia.
3. `opened`: Aspecto de sobre abierto / sello completado con check dorado-pastel; permite releer la carta y rejugar el minijuego.

## Anti-spoilers y Modo Creador
- En modo normal, los días se desbloquean únicamente por fecha local (1 al 24 de diciembre).
- El panel de pruebas (**Modo Creador**) NO debe mostrarse como botón visible de "Debug" en la interfaz principal.
- Solo se activa mediante el parámetro URL `?preview=love` o tocando 5 veces seguidas el emblema superior.
