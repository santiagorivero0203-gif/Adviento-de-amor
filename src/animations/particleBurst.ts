import anime from 'animejs';

export interface ParticleBurstOptions {
  originEl?: HTMLElement | null;
  x?: number;
  y?: number;
  count?: number;
  reducedMotion?: boolean;
  variant?: 'editorial' | 'pixel';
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

  const kind = shapeIndex % 3;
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
  } else {
    // Pétalo orgánico
    path.setAttribute(
      'd',
      'M12 3.5C15.8 6.8 17.5 10.6 16.5 14.5C15.7 17.5 13.8 19.6 12 20.5C10.2 19.6 8.3 17.5 7.5 14.5C6.5 10.6 8.2 6.8 12 3.5Z'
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
  const kind = shapeIndex % 3;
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
    // Chispa pixelada
    rects.push(
      [3, 0, 2, 8, color],
      [0, 3, 8, 2, color],
      [3, 3, 2, 2, '#FFFFFF']
    );
  } else {
    // Confeti píxel
    rects.push([1, 1, 6, 6, color], [2, 2, 2, 2, '#FFFFFF']);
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
 * Lanza una explosión de partículas pastel (corazones, estrellas y pétalos SVG)
 * y limpia todos los nodos DOM creados al finalizar.
 */
export function triggerParticleBurst({
  originEl,
  x,
  y,
  count = 20,
  reducedMotion = false,
  variant = 'editorial',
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

  const anim = anime({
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
    complete: () => {
      nodes.forEach((node) => node.remove());
    },
  });

  return () => {
    anim.pause();
    anime.remove(nodes);
    nodes.forEach((node) => node.remove());
  };
}
