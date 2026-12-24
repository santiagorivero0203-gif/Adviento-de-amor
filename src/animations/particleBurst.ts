import anime from 'animejs';

export interface ParticleBurstOptions {
  originEl?: HTMLElement | null;
  x?: number;
  y?: number;
  count?: number;
  reducedMotion?: boolean;
  variant?: 'editorial' | 'pixel';
  mode?: 'radial' | 'fountain';
}

const PASTEL_COLORS = [
  '#D97B93', // Rosa acento pastel
  '#9A84C9', // Lavanda acento
  '#DF9570', // Melocotón cálido
  '#63A88F', // Menta suave
  '#D6B25E', // Vainilla dorada
];

function createParticleSvg(shapeIndex: number, color: string): SVGSVGElement {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('width', '16');
  svg.setAttribute('height', '16');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.style.position = 'fixed';
  svg.style.left = '0';
  svg.style.top = '0';
  svg.style.pointerEvents = 'none';
  svg.style.zIndex = '100';

  const path = document.createElementNS(ns, 'path');
  path.setAttribute('fill', color);

  const kind = shapeIndex % 4;
  if (kind === 0) {
    // Corazón suave
    path.setAttribute(
      'd',
      'M12 20.4C12 20.4 4.2 15.1 4.2 9.6C4.2 6.9 6.3 4.8 8.9 4.8C10.4 4.8 11.4 5.5 12 6.6C12.6 5.5 13.6 4.8 15.1 4.8C17.7 4.8 19.8 6.9 19.8 9.6C19.8 15.1 12 20.4 12 20.4Z'
    );
  } else if (kind === 1) {
    // Estrella de 4 puntas
    path.setAttribute(
      'd',
      'M12 2.5L14.4 9.6L21.5 12L14.4 14.4L12 21.5L9.6 14.4L2.5 12L9.6 9.6L12 2.5Z'
    );
  } else if (kind === 2) {
    // Pétalo orgánico
    path.setAttribute(
      'd',
      'M12 3.5C15.8 6.8 17.5 10.6 16.5 14.5C15.7 17.5 13.8 19.6 12 20.5C10.2 19.6 8.3 17.5 7.5 14.5C6.5 10.6 8.2 6.8 12 3.5Z'
    );
  } else {
    // Nota musical artesanal
    path.setAttribute(
      'd',
      'M15.5 4.2L9.5 6V14.4C8.9 14.1 8.2 14 7.5 14.2C5.9 14.6 4.9 16 5.3 17.4C5.7 18.8 7.3 19.5 8.9 19.1C10.3 18.7 11.2 17.6 11.2 16.4V9.4L15.5 8.1V13C14.9 12.7 14.2 12.6 13.5 12.8C11.9 13.2 10.9 14.6 11.3 16C11.7 17.4 13.3 18.1 14.9 17.7C16.3 17.3 17.2 16.2 17.2 15V4.2H15.5Z'
    );
  }

  svg.appendChild(path);
  return svg;
}

function createPixelParticleSvg(shapeIndex: number, color: string): SVGSVGElement {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('width', '16');
  svg.setAttribute('height', '16');
  svg.setAttribute('viewBox', '0 0 8 8');
  svg.setAttribute('shape-rendering', 'crispEdges');
  svg.style.position = 'fixed';
  svg.style.left = '0';
  svg.style.top = '0';
  svg.style.pointerEvents = 'none';
  svg.style.zIndex = '100';

  const rects: Array<[number, number, number, number, string]> = [];
  const kind = shapeIndex % 4;
  if (kind === 0) {
    // Corazón 8-bit
    rects.push(
      [1, 1, 2, 1, color],
      [5, 1, 2, 1, color],
      [0, 2, 4, 2, color],
      [4, 2, 4, 2, color],
      [1, 4, 6, 1, color],
      [2, 5, 4, 1, color],
      [3, 6, 2, 1, color],
      [1, 2, 1, 1, '#FFFFFF']
    );
  } else if (kind === 1) {
    // Chispa cruzada
    rects.push(
      [3, 0, 2, 8, color],
      [0, 3, 8, 2, color],
      [3, 3, 2, 2, '#FFFFFF']
    );
  } else if (kind === 2) {
    // Confeti píxel
    rects.push([1, 1, 6, 6, color], [2, 2, 2, 2, '#FFFFFF']);
  } else {
    // Estrellita de 4 puntas pixelada
    rects.push(
      [3, 0, 2, 2, color],
      [3, 6, 2, 2, color],
      [0, 3, 2, 2, color],
      [6, 3, 2, 2, color],
      [2, 2, 4, 4, color],
      [3, 3, 2, 2, '#FFFFFF']
    );
  }

  for (const [rx, ry, w, h, fill] of rects) {
    const rect = document.createElementNS(ns, 'rect');
    rect.setAttribute('x', String(rx));
    rect.setAttribute('y', String(ry));
    rect.setAttribute('width', String(w));
    rect.setAttribute('height', String(h));
    rect.setAttribute('fill', fill);
    svg.appendChild(rect);
  }
  return svg;
}

/**
 * Lanza una explosión de partículas pastel (corazones, estrellas, pétalos y notas SVG)
 * en modo radial o fuente ascendente, limpiando todos los nodos DOM al finalizar.
 */
export function triggerParticleBurst({
  originEl,
  x,
  y,
  count = 20,
  reducedMotion = false,
  variant = 'editorial',
  mode = 'radial',
}: ParticleBurstOptions): () => void {
  if (typeof document === 'undefined' || reducedMotion) {
    return () => {};
  }

  let originX = x ?? window.innerWidth / 2;
  let originY = y ?? window.innerHeight / 2;

  if (originEl) {
    const rect = originEl.getBoundingClientRect();
    originX = rect.left + rect.width / 2;
    originY = rect.top + rect.height / 2;
  }

  const nodes: SVGSVGElement[] = [];

  for (let i = 0; i < count; i += 1) {
    const color = PASTEL_COLORS[i % PASTEL_COLORS.length];
    const el =
      variant === 'pixel'
        ? createPixelParticleSvg(i, color)
        : createParticleSvg(i, color);
    el.style.transform = `translate3d(${originX - 8}px, ${originY - 8}px, 0) scale(0.4)`;
    document.body.appendChild(el);
    nodes.push(el);
  }

  const removeNodes = () => {
    nodes.forEach((node) => node.remove());
  };

  const anim =
    mode === 'fountain'
      ? anime({
          targets: nodes,
          translateX: (_el: unknown, index: number) => {
            const spread = (index / Math.max(1, count - 1) - 0.5) * 2;
            const drift = spread * (90 + Math.random() * 90) + (Math.random() - 0.5) * 36;
            return originX - 8 + drift;
          },
          translateY: [
            {
              value: () => originY - 8 - (85 + Math.random() * 95),
              duration: 460,
              easing: 'easeOutCubic',
            },
            {
              value: () => originY - 8 + (45 + Math.random() * 95),
              duration: 720,
              easing: 'easeInQuad',
            },
          ],
          rotate: () => anime.random(-260, 260),
          scale: [
            { value: 1.2, duration: 240, easing: 'easeOutQuad' },
            { value: 0.25, duration: 940, easing: 'easeInQuad' },
          ],
          opacity: [
            { value: 1, duration: 180 },
            { value: 0, duration: 600, delay: 420 },
          ],
          delay: anime.stagger(18),
          complete: removeNodes,
        })
      : anime({
          targets: nodes,
          translateX: (_el: unknown, index: number) => {
            const angle = (index / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.45;
            const radius = 55 + Math.random() * 105;
            return originX - 8 + Math.cos(angle) * radius;
          },
          translateY: (_el: unknown, index: number) => {
            const angle = (index / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.45;
            const radius = 55 + Math.random() * 105;
            return originY - 8 + Math.sin(angle) * radius - 22;
          },
          rotate: () => anime.random(-190, 190),
          scale: [
            { value: 1.15, duration: 240, easing: 'easeOutQuad' },
            { value: 0.2, duration: 660, easing: 'easeInQuad' },
          ],
          opacity: [
            { value: 1, duration: 180 },
            { value: 0, duration: 720, delay: 140 },
          ],
          duration: 920,
          delay: anime.stagger(12),
          easing: 'easeOutExpo',
          complete: removeNodes,
        });

  return () => {
    anim.pause();
    anime.remove(nodes);
    removeNodes();
  };
}
