import anime from 'animejs';

export interface EnvelopeTimelineParams {
  sealEl: HTMLElement;
  flapEl: HTMLElement;
  letterPreviewEl: HTMLElement;
  stageEl: HTMLElement;
  ribbonLeftEl?: HTMLElement | null;
  ribbonRightEl?: HTMLElement | null;
  reducedMotion: boolean;
  onSealBreak?: () => void;
  onMidpointBurst?: () => void;
  onComplete: () => void;
}

/**
 * Entrada elástica del sobre cerrado al mostrarse EnvelopeStage.
 */
export function animateEnvelopeEntrance(
  container: HTMLElement | null,
  reducedMotion: boolean
): () => void {
  if (!container) {
    return () => {};
  }

  anime.remove(container);

  if (reducedMotion) {
    anime({
      targets: container,
      opacity: [0, 1],
      duration: 140,
      easing: 'easeOutQuad',
    });
    return () => anime.remove(container);
  }

  anime({
    targets: container,
    opacity: [0, 1],
    translateY: [28, 0],
    scale: [0.9, 1],
    easing: 'spring(1, 80, 12, 0)',
  });

  return () => {
    anime.remove(container);
  };
}

/**
 * Coreografía enriquecida para abrir el sobre 3D:
 * anticipación + cintas + solapa 3D + deslizamiento expresivo de la carta.
 */
export function runEnvelopeOpenTimeline({
  sealEl,
  flapEl,
  letterPreviewEl,
  stageEl,
  ribbonLeftEl,
  ribbonRightEl,
  reducedMotion,
  onSealBreak,
  onMidpointBurst,
  onComplete,
}: EnvelopeTimelineParams): () => void {
  const targets: HTMLElement[] = [sealEl, flapEl, letterPreviewEl, stageEl];
  if (ribbonLeftEl) targets.push(ribbonLeftEl);
  if (ribbonRightEl) targets.push(ribbonRightEl);
  anime.remove(targets);

  if (reducedMotion) {
    onSealBreak?.();
    const quick = anime({
      targets: stageEl,
      opacity: [1, 0],
      duration: 140,
      easing: 'easeOutQuad',
      complete: () => {
        onComplete();
      },
    });
    return () => {
      quick.pause();
      anime.remove(targets);
    };
  }

  let burstFired = false;

  const tl = anime.timeline({
    autoplay: true,
    complete: () => {
      onComplete();
    },
  });

  tl.add({
    targets: sealEl,
    rotate: [0, -8, 8, -4, 0],
    scale: [1, 1.12, 1.16],
    duration: 210,
    easing: 'easeInOutQuad',
    begin: () => {
      onSealBreak?.();
    },
  }).add({
    targets: sealEl,
    scale: [1.16, 0.45],
    opacity: [1, 0],
    duration: 240,
    easing: 'easeInQuad',
  });

  if (ribbonLeftEl) {
    tl.add(
      {
        targets: ribbonLeftEl,
        translateX: [0, -44],
        rotate: [0, -28],
        opacity: [1, 0],
        duration: 380,
        easing: 'easeOutExpo',
      },
      '-=240'
    );
  }

  if (ribbonRightEl) {
    tl.add(
      {
        targets: ribbonRightEl,
        translateX: [0, 44],
        rotate: [0, 28],
        opacity: [1, 0],
        duration: 380,
        easing: 'easeOutExpo',
      },
      '-=380'
    );
  }

  tl.add(
    {
      targets: flapEl,
      rotateX: [0, -180],
      duration: 660,
      easing: 'easeOutExpo',
      begin: () => {
        flapEl.style.zIndex = '1';
      },
    },
    '-=180'
  )
    .add(
      {
        targets: letterPreviewEl,
        translateY: [0, -104],
        rotate: [-1.4, 0],
        scale: [0.95, 1.04],
        opacity: [0, 1],
        duration: 580,
        easing: 'easeOutExpo',
        begin: () => {
          letterPreviewEl.style.zIndex = '20';
          if (!burstFired) {
            burstFired = true;
            onMidpointBurst?.();
          }
        },
      },
      '-=280'
    )
    .add({
      targets: stageEl,
      opacity: [1, 0],
      scale: [1, 1.04],
      duration: 300,
      delay: 140,
      easing: 'easeInOutSine',
    });

  return () => {
    tl.pause();
    anime.remove(targets);
  };
}
