import anime from 'animejs';
import type { SvgSceneType } from '../types/advent';

/**
 * Anima la escena SVG artesanal de cada carta mediante strokeDashoffset
 * y micro-movimientos específicos según SvgSceneType.
 */
export function animateSvgScene(
  sceneType: SvgSceneType,
  svgElement: SVGSVGElement | null,
  reducedMotion: boolean
): () => void {
  if (!svgElement) {
    return () => {};
  }

  const drawPaths = Array.from(svgElement.querySelectorAll<SVGGeometryElement>('.svg-draw-path'));
  const secondaryTargets = Array.from(svgElement.querySelectorAll<SVGElement>('.svg-float-item'));
  const spinTargets = Array.from(svgElement.querySelectorAll<SVGElement>('.svg-spin-item'));
  const pulseTargets = Array.from(svgElement.querySelectorAll<SVGElement>('.svg-pulse-item'));
  const allTargets = [svgElement, ...drawPaths, ...secondaryTargets, ...spinTargets, ...pulseTargets];

  anime.remove(allTargets);

  const runningInstances: anime.AnimeInstance[] = [];

  if (reducedMotion) {
    drawPaths.forEach((p) => {
      p.style.strokeDashoffset = '0';
    });
    const fade = anime({
      targets: svgElement,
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

  if (drawPaths.length > 0) {
    const drawAnim = anime({
      targets: drawPaths,
      strokeDashoffset: [anime.setDashoffset, 0],
      easing: 'easeOutExpo',
      duration: 1200,
      delay: anime.stagger(130),
    });
    runningInstances.push(drawAnim);
  }

  switch (sceneType) {
    case 'drawing-heart': {
      if (pulseTargets.length > 0) {
        runningInstances.push(
          anime({
            targets: pulseTargets,
            scale: [1, 1.07, 1],
            duration: 1800,
            loop: true,
            easing: 'easeInOutSine',
            delay: 700,
          })
        );
      }
      break;
    }
    case 'steaming-mug': {
      if (secondaryTargets.length > 0) {
        runningInstances.push(
          anime({
            targets: secondaryTargets,
            translateY: [4, -6],
            opacity: [0.35, 0.95, 0.35],
            duration: 2400,
            delay: anime.stagger(280),
            loop: true,
            easing: 'easeInOutSine',
          })
        );
      }
      break;
    }
    case 'floating-stars': {
      if (secondaryTargets.length > 0) {
        runningInstances.push(
          anime({
            targets: secondaryTargets,
            translateY: [-4, 4],
            scale: [0.95, 1.08],
            duration: 2100,
            direction: 'alternate',
            delay: anime.stagger(220),
            loop: true,
            easing: 'easeInOutSine',
          })
        );
      }
      break;
    }
    case 'bouncing-gift': {
      if (pulseTargets.length > 0) {
        runningInstances.push(
          anime({
            targets: pulseTargets,
            translateY: [0, -5, 0],
            rotate: [0, -2, 2, 0],
            duration: 2200,
            loop: true,
            easing: 'easeInOutSine',
            delay: 600,
          })
        );
      }
      break;
    }
    case 'spinning-snowflake': {
      if (spinTargets.length > 0) {
        runningInstances.push(
          anime({
            targets: spinTargets,
            rotate: [0, 360],
            duration: 16000,
            loop: true,
            easing: 'linear',
          })
        );
      }
      break;
    }
    case 'orbiting-hearts': {
      if (spinTargets.length > 0) {
        runningInstances.push(
          anime({
            targets: spinTargets,
            rotate: [0, 360],
            duration: 9500,
            loop: true,
            easing: 'linear',
          })
        );
      }
      break;
    }
    case 'blooming-flower': {
      if (secondaryTargets.length > 0) {
        runningInstances.push(
          anime({
            targets: secondaryTargets,
            scale: [0.7, 1],
            opacity: [0, 1],
            duration: 950,
            delay: anime.stagger(90, { start: 250 }),
            easing: 'spring(1, 80, 12, 0)',
          })
        );
      }
      break;
    }
    case 'music-notes': {
      if (secondaryTargets.length > 0) {
        runningInstances.push(
          anime({
            targets: secondaryTargets,
            translateY: [3, -6],
            rotate: [-4, 5],
            duration: 1900,
            direction: 'alternate',
            delay: anime.stagger(250),
            loop: true,
            easing: 'easeInOutSine',
          })
        );
      }
      break;
    }
  }

  return () => {
    runningInstances.forEach((inst) => inst.pause());
    anime.remove(allTargets);
  };
}

/**
 * Reacción alegre cuando se toca la ilustración SVG de la carta.
 */
export function animateSceneReplayBounce(
  svgElement: SVGSVGElement | null,
  reducedMotion: boolean
): void {
  if (!svgElement || reducedMotion) return;
  anime.remove(svgElement);
  anime({
    targets: svgElement,
    scale: [1, 1.12, 0.96, 1.04, 1],
    rotate: [0, -5, 5, -2, 0],
    duration: 540,
    easing: 'spring(1, 80, 12, 0)',
  });
}
