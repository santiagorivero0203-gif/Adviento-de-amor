import anime from 'animejs';

export interface EnvelopeTimelineParams {
  sealEl: HTMLElement;
  flapEl: HTMLElement;
  letterPreviewEl: HTMLElement;
  stageEl: HTMLElement;
  reducedMotion: boolean;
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
    translateY: [24, 0],
    scale: [0.92, 1],
    easing: 'spring(1, 80, 12, 0)',
  });

  return () => {
    anime.remove(container);
  };
}

/**
 * Coreografía de 5 pasos para abrir el sobre 3D y deslizar la carta.
 */
export function runEnvelopeOpenTimeline({
  sealEl,
  flapEl,
  letterPreviewEl,
  stageEl,
  reducedMotion,
  onMidpointBurst,
  onComplete,
}: EnvelopeTimelineParams): () => void {
  const targets = [sealEl, flapEl, letterPreviewEl, stageEl];
  anime.remove(targets);

  if (reducedMotion) {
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
    scale: [1, 1.18, 0.55],
    opacity: [1, 0],
    duration: 340,
    easing: 'easeOutQuad',
  })
    .add(
      {
        targets: flapEl,
        rotateX: [0, -180],
        duration: 620,
        easing: 'easeOutExpo',
        begin: () => {
          flapEl.style.zIndex = '1';
        },
      },
      '-=120'
    )
    .add(
      {
        targets: letterPreviewEl,
        translateY: [0, -88],
        scale: [0.96, 1.03],
        opacity: [0.92, 1],
        duration: 540,
        easing: 'easeOutExpo',
        begin: () => {
          letterPreviewEl.style.zIndex = '20';
          if (!burstFired) {
            burstFired = true;
            onMidpointBurst?.();
          }
        },
      },
      '-=240'
    )
    .add({
      targets: stageEl,
      opacity: [1, 0],
      scale: [1, 1.04],
      duration: 280,
      easing: 'easeInOutSine',
    });

  return () => {
    tl.pause();
    anime.remove(targets);
  };
}
