import anime from 'animejs';
import type { SvgSceneType } from '../types/advent';

const FULL_3D_SPIN_SCENES = new Set<SvgSceneType>([
  'arcade-cube',
  'crystal-prism',
  'christmas-carousel',
]);

/**
 * Anima la escena 3D / SVG artesanal que corona cada carta mediante:
 * - Trazos auto-dibujados (`anime.setDashoffset`)
 * - Coreografía CSS 3D (flotación, balanceo orbital, cubos/carruseles 360°)
 * - Micro-movimientos específicos por elemento interno
 */
export function animateSvgScene(
  sceneType: SvgSceneType,
  rootElement: Element | null,
  reducedMotion: boolean
): () => void {
  if (!rootElement) {
    return () => {};
  }

  const stage3d = rootElement.querySelector<HTMLElement>('.scene-3d-body');
  const shadowEl = rootElement.querySelector<HTMLElement>('.scene-3d-shadow');
  const cubeRotor = rootElement.querySelector<HTMLElement>('.scene-3d-rotor');
  const carouselRotor = rootElement.querySelector<HTMLElement>('.scene-carousel-rotor');

  const drawPaths = Array.from(rootElement.querySelectorAll<SVGGeometryElement>('.svg-draw-path'));
  const floatItems = Array.from(rootElement.querySelectorAll<Element>('.svg-float-item'));
  const spinItems = Array.from(rootElement.querySelectorAll<Element>('.svg-spin-item'));
  const pulseItems = Array.from(rootElement.querySelectorAll<Element>('.svg-pulse-item'));
  const clapItems = Array.from(rootElement.querySelectorAll<Element>('.svg-clap-item'));
  const rockItems = Array.from(rootElement.querySelectorAll<Element>('.svg-rock-item'));
  const barItems = Array.from(rootElement.querySelectorAll<Element>('.svg-bar-item'));
  const riseItems = Array.from(rootElement.querySelectorAll<Element>('.svg-rise-item'));
  const blinkItems = Array.from(rootElement.querySelectorAll<Element>('.svg-blink-item'));
  const slidePhoto = Array.from(rootElement.querySelectorAll<Element>('.svg-slide-photo'));

  const allTargets: Element[] = [
    rootElement,
    ...(stage3d ? [stage3d] : []),
    ...(shadowEl ? [shadowEl] : []),
    ...(cubeRotor ? [cubeRotor] : []),
    ...(carouselRotor ? [carouselRotor] : []),
    ...drawPaths,
    ...floatItems,
    ...spinItems,
    ...pulseItems,
    ...clapItems,
    ...rockItems,
    ...barItems,
    ...riseItems,
    ...blinkItems,
    ...slidePhoto,
  ];

  anime.remove(allTargets);

  const runningInstances: anime.AnimeInstance[] = [];

  if (reducedMotion) {
    drawPaths.forEach((p) => {
      p.style.strokeDashoffset = '0';
    });
    const fade = anime({
      targets: rootElement,
      opacity: [0, 1],
      duration: 140,
      easing: 'easeOutQuad',
    });
    runningInstances.push(fade);
    return () => {
      runningInstances.forEach((inst) => inst.pause());
      anime.remove(allTargets);
    };
  }

  // Entrada elástica del escenario 3D
  if (stage3d) {
    runningInstances.push(
      anime({
        targets: stage3d,
        scale: [0.82, 1],
        opacity: [0, 1],
        duration: 620,
        easing: 'spring(1, 80, 12, 0)',
      })
    );

    if (!FULL_3D_SPIN_SCENES.has(sceneType)) {
      runningInstances.push(
        anime({
          targets: stage3d,
          translateY: [-4, 5],
          rotateY: [-11, 11],
          rotateX: [5, -4],
          duration: 3600,
          direction: 'alternate',
          loop: true,
          easing: 'easeInOutSine',
          delay: 350,
        })
      );
    } else {
      runningInstances.push(
        anime({
          targets: stage3d,
          translateY: [-5, 5],
          duration: 2800,
          direction: 'alternate',
          loop: true,
          easing: 'easeInOutSine',
        })
      );
    }
  }

  // Sombra elíptica sincronizada en la base
  if (shadowEl) {
    runningInstances.push(
      anime({
        targets: shadowEl,
        scaleX: [0.88, 1.06],
        opacity: [0.42, 0.72],
        duration: FULL_3D_SPIN_SCENES.has(sceneType) ? 2800 : 3600,
        direction: 'alternate',
        loop: true,
        easing: 'easeInOutSine',
      })
    );
  }

  // Rotores CSS 3D reales (Cubo Gamer, Prisma 15, Carrusel 24)
  if (cubeRotor) {
    runningInstances.push(
      anime({
        targets: cubeRotor,
        rotateX: [-20, 340],
        rotateY: [25, 385],
        duration: 11000,
        loop: true,
        easing: 'linear',
      })
    );
  }

  if (carouselRotor) {
    runningInstances.push(
      anime({
        targets: carouselRotor,
        rotateY: [0, 360],
        duration: 12000,
        loop: true,
        easing: 'linear',
      })
    );
  }

  // Trazos auto-dibujados
  if (drawPaths.length > 0) {
    runningInstances.push(
      anime({
        targets: drawPaths,
        strokeDashoffset: [anime.setDashoffset, 0],
        easing: 'easeOutExpo',
        duration: 1100,
        delay: anime.stagger(95),
      })
    );
  }

  // Micro-animaciones por rol semántico
  if (pulseItems.length > 0) {
    runningInstances.push(
      anime({
        targets: pulseItems,
        scale: [1, 1.08, 1],
        duration: 1850,
        delay: anime.stagger(180, { start: 400 }),
        loop: true,
        easing: 'easeInOutSine',
      })
    );
  }

  if (floatItems.length > 0) {
    runningInstances.push(
      anime({
        targets: floatItems,
        translateY: [-4, 4],
        scale: [0.95, 1.06],
        duration: 2100,
        direction: 'alternate',
        delay: anime.stagger(210),
        loop: true,
        easing: 'easeInOutSine',
      })
    );
  }

  if (spinItems.length > 0) {
    runningInstances.push(
      anime({
        targets: spinItems,
        rotate: [0, 360],
        duration: sceneType === 'vinyl-turntable' ? 5200 : 12000,
        loop: true,
        easing: 'linear',
      })
    );
  }

  if (clapItems.length > 0) {
    runningInstances.push(
      anime({
        targets: clapItems,
        rotate: [0, -18, 0, -10, 0],
        duration: 2400,
        loop: true,
        easing: 'easeInOutSine',
        delay: 450,
      })
    );
  }

  if (rockItems.length > 0) {
    runningInstances.push(
      anime({
        targets: rockItems,
        rotate: [-7, 7],
        duration: 2300,
        direction: 'alternate',
        delay: anime.stagger(220),
        loop: true,
        easing: 'easeInOutSine',
      })
    );
  }

  if (barItems.length > 0) {
    runningInstances.push(
      anime({
        targets: barItems,
        scaleY: [0.35, 1, 0.45],
        duration: 780,
        delay: anime.stagger(140),
        direction: 'alternate',
        loop: true,
        easing: 'easeInOutSine',
      })
    );
  }

  if (riseItems.length > 0) {
    runningInstances.push(
      anime({
        targets: riseItems,
        translateY: sceneType === 'snow-globe' ? [-6, 12] : [5, -9],
        opacity: [0.25, 1, 0.25],
        duration: 2200,
        delay: anime.stagger(260),
        loop: true,
        easing: 'easeInOutSine',
      })
    );
  }

  if (blinkItems.length > 0) {
    runningInstances.push(
      anime({
        targets: blinkItems,
        opacity: [0.35, 1, 0.35],
        scale: [0.85, 1.18, 0.85],
        duration: 1600,
        delay: anime.stagger(240),
        loop: true,
        easing: 'easeInOutSine',
      })
    );
  }

  if (slidePhoto.length > 0) {
    runningInstances.push(
      anime({
        targets: slidePhoto,
        translateY: [-6, 8, 8, -6],
        duration: 3400,
        loop: true,
        easing: 'easeInOutSine',
        delay: 500,
      })
    );
  }

  return () => {
    runningInstances.forEach((inst) => inst.pause());
    anime.remove(allTargets);
  };
}

/**
 * Reacción alegre en 3D cuando se toca la figura superior de la carta.
 */
export function animateSceneReplayBounce(
  element: Element | null,
  reducedMotion: boolean
): void {
  if (!element || reducedMotion) return;
  anime.remove(element);
  anime({
    targets: element,
    scale: [1, 1.15, 0.96, 1.04, 1],
    rotateY: [0, 360],
    duration: 780,
    easing: 'easeOutBack',
  });
}
