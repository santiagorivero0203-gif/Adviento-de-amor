import anime from 'animejs';

/**
 * Coreografía de entrada escalonada para las 24 cajitas del calendario.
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
    anime({
      targets: elements,
      opacity: [0, 1],
      duration: 120,
      easing: 'easeOutQuad',
    });
    return () => anime.remove(elements);
  }

  anime({
    targets: elements,
    opacity: [0, 1],
    translateY: [18, 0],
    scale: [0.94, 1],
    duration: 580,
    delay: anime.stagger(28, { start: 60 }),
    easing: 'easeOutExpo',
  });

  return () => {
    anime.remove(elements);
  };
}

/**
 * Pulso suave continuo para indicar cajitas disponibles ('ready').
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
    translateY: isEntering ? -4 : 0,
    scale: isEntering ? 1.025 : 1,
    easing: 'spring(1, 80, 12, 0)',
  });
}
