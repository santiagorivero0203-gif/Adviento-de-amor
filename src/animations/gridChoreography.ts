import anime from 'animejs';

/**
 * Calcula las columnas visibles de la cuadrícula para una onda radial precisa.
 */
function getGridColumns(): number {
  if (typeof window === 'undefined') return 6;
  if (window.innerWidth >= 1024) return 6;
  if (window.innerWidth >= 640) return 4;
  return 2;
}

/**
 * Coreografía de entrada en onda radial desde el centro para las 24 cajitas.
 */
export function animateGridEntrance(
  elements: HTMLElement[],
  reducedMotion: boolean
): () => void {
  if (elements.length === 0) {
    return () => {};
  }

  anime.remove(elements);

  if (reducedMotion) {
    const quick = anime({
      targets: elements,
      opacity: [0, 1],
      duration: 120,
      easing: 'easeOutQuad',
    });
    return () => {
      quick.pause();
      anime.remove(elements);
      elements.forEach((el) => {
        el.style.opacity = '';
      });
    };
  }

  const cols = getGridColumns();
  const rows = Math.max(1, Math.ceil(elements.length / cols));

  const entrance = anime({
    targets: elements,
    opacity: [0, 1],
    translateY: [20, 0],
    scale: [0.92, 1],
    duration: 580,
    delay: anime.stagger(32, { grid: [cols, rows], from: 'center' }),
    easing: 'easeOutExpo',
  });

  return () => {
    entrance.pause();
    anime.remove(elements);
    elements.forEach((el) => {
      el.style.opacity = '';
      el.style.transform = '';
    });
  };
}

/**
 * Pulso suave continuo para indicar cajitas disponibles ('ready') o sellos.
 */
export function animateReadyPulse(
  element: HTMLElement | null,
  reducedMotion: boolean
): () => void {
  if (!element || reducedMotion) {
    return () => {};
  }

  anime.remove(element);

  const instance = anime({
    targets: element,
    scale: [1, 1.07, 1],
    opacity: [0.85, 1, 0.85],
    duration: 2400,
    loop: true,
    easing: 'easeInOutSine',
  });

  return () => {
    instance.pause();
    anime.remove(element);
  };
}

/**
 * Halo respirando suavemente alrededor de las cajitas listas para abrir.
 */
export function animateHaloBreath(
  element: HTMLElement | null,
  reducedMotion: boolean
): () => void {
  if (!element || reducedMotion) {
    return () => {};
  }

  anime.remove(element);

  const instance = anime({
    targets: element,
    scale: [0.95, 1.24, 0.95],
    opacity: [0.65, 0.12, 0.65],
    duration: 2200,
    loop: true,
    easing: 'easeInOutSine',
  });

  return () => {
    instance.pause();
    anime.remove(element);
  };
}

/**
 * Sacudida elástica suave cuando se toca un día que aún está bloqueado.
 */
export function animateLockedShake(
  element: HTMLElement | null,
  reducedMotion: boolean
): void {
  if (!element) {
    return;
  }

  anime.remove(element);

  if (reducedMotion) {
    anime({
      targets: element,
      opacity: [1, 0.75, 1],
      duration: 140,
      easing: 'easeOutQuad',
    });
    return;
  }

  anime({
    targets: element,
    translateX: [0, -7, 7, -5, 5, -2, 0],
    duration: 460,
    easing: 'easeOutElastic(1, .7)',
  });
}

/**
 * Oscilación de bisagra para el candadito SVG al tocar un día bloqueado.
 */
export function animateLockSwing(
  element: HTMLElement | null,
  reducedMotion: boolean
): void {
  if (!element || reducedMotion) {
    return;
  }

  anime.remove(element);
  anime({
    targets: element,
    rotate: [0, -18, 16, -11, 8, -3, 0],
    duration: 580,
    easing: 'easeOutElastic(1, .6)',
  });
}

/**
 * Elevación elástica al interactuar (hover / focus) con una cajita desbloqueada.
 */
export function animateBoxHover(
  element: HTMLElement | null,
  isEntering: boolean,
  reducedMotion: boolean
): void {
  if (!element || reducedMotion) {
    return;
  }

  anime.remove(element);

  anime({
    targets: element,
    translateY: isEntering ? -5 : 0,
    scale: isEntering ? 1.03 : 1,
    rotateX: 0,
    rotateY: 0,
    easing: 'spring(1, 80, 12, 0)',
  });
}

/**
 * Inclinación 3D magnética sutil para escritorio al mover el puntero sobre la cajita.
 */
export function animateBoxTilt(
  element: HTMLElement | null,
  rotateX: number,
  rotateY: number,
  reducedMotion: boolean
): void {
  if (!element || reducedMotion) {
    return;
  }

  anime.remove(element);
  anime({
    targets: element,
    rotateX,
    rotateY,
    translateY: -5,
    scale: 1.03,
    duration: 180,
    easing: 'easeOutQuad',
  });
}
