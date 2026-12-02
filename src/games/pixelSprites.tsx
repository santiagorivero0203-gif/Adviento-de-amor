import React, { useEffect, useRef } from 'react';
import anime from 'animejs';
import { triggerParticleBurst } from '../animations/particleBurst';
import { useReducedMotion } from '../hooks/useReducedMotion';
import type { AdventDay, SvgSceneType } from '../types/advent';

export type PixelSpriteKind =
  | 'pixel-heart'
  | 'pixel-star'
  | 'pixel-flower'
  | 'pixel-envelope'
  | 'pixel-mug'
  | 'pixel-cassette'
  | 'pixel-ticket'
  | 'pixel-gift'
  | 'pixel-snowflake'
  | 'pixel-moon'
  | 'pixel-pouch'
  | 'pixel-chest'
  | 'pixel-camera';

export interface LetterObjectProp {
  id: string;
  kind: PixelSpriteKind;
  label: string;
  reactionText: string;
  targetSection?: 'coupon' | 'song' | 'quote' | 'photo';
}

interface PixelSpriteProps {
  kind: PixelSpriteKind;
  size?: number;
  accentColor?: string;
  className?: string;
}

const INK = '#3B2E38';

export const PixelSprite: React.FC<PixelSpriteProps> = ({
  kind,
  size = 32,
  accentColor = '#D97B93',
  className = '',
}) => {
  const renderPixels = () => {
    switch (kind) {
      case 'pixel-heart':
        return (
          <>
            <rect x="3" y="2" width="3" height="1" fill={INK} />
            <rect x="10" y="2" width="3" height="1" fill={INK} />
            <rect x="2" y="3" width="1" height="1" fill={INK} />
            <rect x="6" y="3" width="1" height="1" fill={INK} />
            <rect x="9" y="3" width="1" height="1" fill={INK} />
            <rect x="13" y="3" width="1" height="1" fill={INK} />
            <rect x="1" y="4" width="1" height="4" fill={INK} />
            <rect x="7" y="4" width="2" height="1" fill={INK} />
            <rect x="14" y="4" width="1" height="4" fill={INK} />
            <rect x="2" y="8" width="1" height="2" fill={INK} />
            <rect x="13" y="8" width="1" height="2" fill={INK} />
            <rect x="3" y="10" width="2" height="1" fill={INK} />
            <rect x="11" y="10" width="2" height="1" fill={INK} />
            <rect x="5" y="11" width="2" height="1" fill={INK} />
            <rect x="9" y="11" width="2" height="1" fill={INK} />
            <rect x="7" y="12" width="2" height="1" fill={INK} />
            <rect x="3" y="3" width="3" height="1" fill="#F9D8E6" />
            <rect x="10" y="3" width="3" height="1" fill="#F9D8E6" />
            <rect x="2" y="4" width="5" height="4" fill="#F9D8E6" />
            <rect x="9" y="4" width="5" height="4" fill="#F9D8E6" />
            <rect x="7" y="5" width="2" height="3" fill="#F9D8E6" />
            <rect x="3" y="8" width="10" height="2" fill="#F9D8E6" />
            <rect x="5" y="10" width="6" height="1" fill="#F9D8E6" />
            <rect x="7" y="11" width="2" height="1" fill={accentColor} />
            <rect x="3" y="4" width="2" height="2" fill="#FFFFFF" />
            <rect x="11" y="6" width="2" height="2" fill={accentColor} fillOpacity="0.45" />
          </>
        );

      case 'pixel-star':
        return (
          <>
            <rect x="7" y="1" width="2" height="1" fill={INK} />
            <rect x="6" y="2" width="1" height="3" fill={INK} />
            <rect x="9" y="2" width="1" height="3" fill={INK} />
            <rect x="1" y="5" width="5" height="1" fill={INK} />
            <rect x="10" y="5" width="5" height="1" fill={INK} />
            <rect x="2" y="6" width="1" height="2" fill={INK} />
            <rect x="13" y="6" width="1" height="2" fill={INK} />
            <rect x="3" y="8" width="2" height="2" fill={INK} />
            <rect x="11" y="8" width="2" height="2" fill={INK} />
            <rect x="3" y="10" width="1" height="3" fill={INK} />
            <rect x="12" y="10" width="1" height="3" fill={INK} />
            <rect x="4" y="13" width="2" height="1" fill={INK} />
            <rect x="10" y="13" width="2" height="1" fill={INK} />
            <rect x="6" y="12" width="4" height="1" fill={INK} />
            <rect x="7" y="2" width="2" height="10" fill="#FDF2C8" />
            <rect x="2" y="6" width="12" height="2" fill="#FDF2C8" />
            <rect x="4" y="8" width="8" height="4" fill="#FDF2C8" />
            <rect x="4" y="12" width="2" height="1" fill="#FDF2C8" />
            <rect x="10" y="12" width="2" height="1" fill="#FDF2C8" />
            <rect x="7" y="4" width="1" height="2" fill="#FFFFFF" />
            <rect x="5" y="6" width="2" height="1" fill="#FFFFFF" />
            <rect x="9" y="9" width="2" height="2" fill={accentColor} fillOpacity="0.35" />
          </>
        );

      case 'pixel-flower':
        return (
          <>
            <rect x="6" y="1" width="4" height="1" fill={INK} />
            <rect x="5" y="2" width="1" height="3" fill={INK} />
            <rect x="10" y="2" width="1" height="3" fill={INK} />
            <rect x="2" y="4" width="3" height="1" fill={INK} />
            <rect x="11" y="4" width="3" height="1" fill={INK} />
            <rect x="1" y="5" width="1" height="4" fill={INK} />
            <rect x="14" y="5" width="1" height="4" fill={INK} />
            <rect x="2" y="9" width="3" height="1" fill={INK} />
            <rect x="11" y="9" width="3" height="1" fill={INK} />
            <rect x="5" y="10" width="6" height="1" fill={INK} />
            <rect x="6" y="2" width="4" height="3" fill="#F9D8E6" />
            <rect x="2" y="5" width="4" height="4" fill="#E5DCFA" />
            <rect x="10" y="5" width="4" height="4" fill="#FDE2CF" />
            <rect x="6" y="9" width="4" height="1" fill="#F9D8E6" />
            <rect x="6" y="5" width="4" height="4" fill="#FDF2C8" />
            <rect x="7" y="6" width="1" height="1" fill="#FFFFFF" />
            <rect x="7" y="11" width="2" height="4" fill="#4A8B74" />
            <rect x="5" y="12" width="2" height="2" fill="#D7F2E8" />
            <rect x="9" y="12" width="2" height="2" fill="#D7F2E8" />
          </>
        );

      case 'pixel-envelope':
        return (
          <>
            <rect x="1" y="3" width="14" height="1" fill={INK} />
            <rect x="1" y="12" width="14" height="1" fill={INK} />
            <rect x="1" y="4" width="1" height="8" fill={INK} />
            <rect x="14" y="4" width="1" height="8" fill={INK} />
            <rect x="2" y="4" width="12" height="8" fill="#FFF8F2" />
            <rect x="2" y="4" width="12" height="3" fill="#F9D8E6" />
            <rect x="3" y="5" width="2" height="1" fill={INK} />
            <rect x="11" y="5" width="2" height="1" fill={INK} />
            <rect x="5" y="6" width="2" height="1" fill={INK} />
            <rect x="9" y="6" width="2" height="1" fill={INK} />
            <rect x="7" y="7" width="2" height="2" fill={accentColor} />
            <rect x="6" y="8" width="4" height="1" fill={accentColor} />
          </>
        );

      case 'pixel-mug':
        return (
          <>
            <rect x="4" y="1" width="1" height="3" fill={accentColor} fillOpacity="0.7" />
            <rect x="7" y="1" width="1" height="2" fill={accentColor} fillOpacity="0.7" />
            <rect x="10" y="2" width="1" height="2" fill={accentColor} fillOpacity="0.7" />
            <rect x="2" y="5" width="10" height="1" fill={INK} />
            <rect x="2" y="6" width="1" height="7" fill={INK} />
            <rect x="11" y="6" width="1" height="7" fill={INK} />
            <rect x="3" y="13" width="8" height="1" fill={INK} />
            <rect x="12" y="7" width="2" height="1" fill={INK} />
            <rect x="14" y="8" width="1" height="3" fill={INK} />
            <rect x="12" y="11" width="2" height="1" fill={INK} />
            <rect x="3" y="6" width="8" height="7" fill="#FDE2CF" />
            <rect x="4" y="7" width="2" height="4" fill="#FFFFFF" />
            <rect x="5" y="8" width="4" height="2" fill="#F9D8E6" />
          </>
        );

      case 'pixel-cassette':
        return (
          <>
            <rect x="1" y="3" width="14" height="1" fill={INK} />
            <rect x="1" y="12" width="14" height="1" fill={INK} />
            <rect x="1" y="4" width="1" height="8" fill={INK} />
            <rect x="14" y="4" width="1" height="8" fill={INK} />
            <rect x="2" y="4" width="12" height="8" fill="#E5DCFA" />
            <rect x="3" y="5" width="10" height="3" fill="#FFFDF9" />
            <rect x="4" y="6" width="2" height="2" fill={INK} />
            <rect x="10" y="6" width="2" height="2" fill={INK} />
            <rect x="6" y="7" width="4" height="1" fill={accentColor} />
            <rect x="4" y="10" width="8" height="2" fill="#CABAEF" />
          </>
        );

      case 'pixel-ticket':
        return (
          <>
            <rect x="2" y="3" width="12" height="1" fill={INK} />
            <rect x="2" y="12" width="12" height="1" fill={INK} />
            <rect x="1" y="4" width="1" height="2" fill={INK} />
            <rect x="1" y="10" width="1" height="2" fill={INK} />
            <rect x="14" y="4" width="1" height="2" fill={INK} />
            <rect x="14" y="10" width="1" height="2" fill={INK} />
            <rect x="2" y="6" width="1" height="4" fill={INK} />
            <rect x="13" y="6" width="1" height="4" fill={INK} />
            <rect x="2" y="4" width="12" height="2" fill="#FDF2C8" />
            <rect x="3" y="6" width="10" height="4" fill="#FDF2C8" />
            <rect x="2" y="10" width="12" height="2" fill="#FDF2C8" />
            <rect x="5" y="5" width="1" height="6" fill={accentColor} fillOpacity="0.5" />
            <rect x="8" y="7" width="3" height="2" fill={accentColor} />
            <rect x="9" y="6" width="1" height="4" fill={accentColor} />
          </>
        );

      case 'pixel-gift':
        return (
          <>
            <rect x="4" y="2" width="3" height="1" fill={INK} />
            <rect x="9" y="2" width="3" height="1" fill={INK} />
            <rect x="2" y="4" width="12" height="1" fill={INK} />
            <rect x="2" y="5" width="1" height="3" fill={INK} />
            <rect x="13" y="5" width="1" height="3" fill={INK} />
            <rect x="3" y="8" width="1" height="6" fill={INK} />
            <rect x="12" y="8" width="1" height="6" fill={INK} />
            <rect x="4" y="14" width="8" height="1" fill={INK} />
            <rect x="3" y="5" width="10" height="3" fill="#F9D8E6" />
            <rect x="4" y="8" width="8" height="6" fill="#FFF8F2" />
            <rect x="7" y="3" width="2" height="11" fill={accentColor} />
            <rect x="4" y="3" width="3" height="1" fill="#F9D8E6" />
            <rect x="9" y="3" width="3" height="1" fill="#F9D8E6" />
            <rect x="3" y="7" width="10" height="1" fill={INK} />
          </>
        );

      case 'pixel-snowflake':
        return (
          <>
            <rect x="7" y="1" width="2" height="14" fill="#D7F2E8" />
            <rect x="1" y="7" width="14" height="2" fill="#D7F2E8" />
            <rect x="3" y="3" width="2" height="2" fill={accentColor} />
            <rect x="11" y="3" width="2" height="2" fill={accentColor} />
            <rect x="3" y="11" width="2" height="2" fill={accentColor} />
            <rect x="11" y="11" width="2" height="2" fill={accentColor} />
            <rect x="5" y="5" width="6" height="6" fill="#FFFFFF" />
            <rect x="6" y="6" width="4" height="4" fill="#D7F2E8" />
            <rect x="7" y="7" width="2" height="2" fill={INK} />
            <rect x="6" y="2" width="1" height="2" fill={INK} />
            <rect x="9" y="2" width="1" height="2" fill={INK} />
            <rect x="6" y="12" width="1" height="2" fill={INK} />
            <rect x="9" y="12" width="1" height="2" fill={INK} />
          </>
        );

      case 'pixel-moon':
        return (
          <>
            <rect x="6" y="2" width="5" height="1" fill={INK} />
            <rect x="4" y="3" width="2" height="1" fill={INK} />
            <rect x="3" y="4" width="1" height="8" fill={INK} />
            <rect x="4" y="12" width="2" height="1" fill={INK} />
            <rect x="6" y="13" width="5" height="1" fill={INK} />
            <rect x="9" y="4" width="2" height="1" fill={INK} />
            <rect x="8" y="5" width="1" height="6" fill={INK} />
            <rect x="9" y="11" width="2" height="1" fill={INK} />
            <rect x="4" y="4" width="4" height="8" fill="#FDF2C8" />
            <rect x="6" y="3" width="4" height="1" fill="#FDF2C8" />
            <rect x="6" y="12" width="4" height="1" fill="#FDF2C8" />
            <rect x="12" y="4" width="1" height="3" fill={accentColor} />
            <rect x="11" y="5" width="3" height="1" fill={accentColor} />
          </>
        );

      case 'pixel-pouch':
        return (
          <>
            <rect x="5" y="2" width="6" height="1" fill={INK} />
            <rect x="4" y="3" width="8" height="2" fill="#FDE2CF" />
            <rect x="5" y="5" width="6" height="1" fill={accentColor} />
            <rect x="3" y="6" width="10" height="7" fill="#F9D8E6" />
            <rect x="2" y="7" width="1" height="5" fill={INK} />
            <rect x="13" y="7" width="1" height="5" fill={INK} />
            <rect x="3" y="13" width="10" height="1" fill={INK} />
            <rect x="7" y="8" width="2" height="2" fill="#FFFFFF" />
          </>
        );

      case 'pixel-chest':
        return (
          <>
            <rect x="2" y="3" width="12" height="1" fill={INK} />
            <rect x="1" y="4" width="1" height="9" fill={INK} />
            <rect x="14" y="4" width="1" height="9" fill={INK} />
            <rect x="2" y="13" width="12" height="1" fill={INK} />
            <rect x="2" y="4" width="12" height="3" fill="#FDE2CF" />
            <rect x="2" y="7" width="12" height="1" fill={INK} />
            <rect x="2" y="8" width="12" height="5" fill="#FDF2C8" />
            <rect x="6" y="6" width="4" height="3" fill={accentColor} />
            <rect x="7" y="7" width="2" height="1" fill="#FFFFFF" />
          </>
        );

      case 'pixel-camera':
        return (
          <>
            <rect x="5" y="2" width="6" height="1" fill={INK} />
            <rect x="4" y="3" width="1" height="1" fill={INK} />
            <rect x="11" y="3" width="1" height="1" fill={INK} />
            <rect x="2" y="4" width="12" height="1" fill={INK} />
            <rect x="1" y="5" width="1" height="8" fill={INK} />
            <rect x="14" y="5" width="1" height="8" fill={INK} />
            <rect x="2" y="13" width="12" height="1" fill={INK} />
            <rect x="5" y="3" width="6" height="1" fill="#E5DCFA" />
            <rect x="2" y="5" width="12" height="8" fill="#F9D8E6" />
            <rect x="2" y="5" width="12" height="2" fill="#FFFDF9" />
            <rect x="11" y="5" width="2" height="2" fill="#FDF2C8" />
            <rect x="6" y="7" width="4" height="4" fill={INK} />
            <rect x="7" y="8" width="2" height="2" fill="#E5DCFA" />
            <rect x="7" y="8" width="1" height="1" fill="#FFFFFF" />
            <rect x="3" y="10" width="2" height="1" fill={accentColor} />
          </>
        );
    }
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      className={`pixel-crisp shrink-0 ${className}`}
      aria-hidden="true"
    >
      {renderPixels()}
    </svg>
  );
};

const SCENE_TO_PRIMARY_OBJECT: Record<
  SvgSceneType,
  { kind: PixelSpriteKind; label: string; reactionText: string }
> = {
  'drawing-heart': {
    kind: 'pixel-heart',
    label: 'Corazón sellado',
    reactionText: 'Late suave esperando que abras la carta.',
  },
  'steaming-mug': {
    kind: 'pixel-mug',
    label: 'Chocolate dulce',
    reactionText: 'Cero café aquí: puro chocolate calientito o algo dulce para ti.',
  },
  'floating-stars': {
    kind: 'pixel-star',
    label: 'Estrella guía',
    reactionText: 'Guarda un deseo chiquito solo para hoy.',
  },
  'bouncing-gift': {
    kind: 'pixel-gift',
    label: 'Cajita regalo',
    reactionText: 'Tiene un lazo suave listo para desatarse.',
  },
  'spinning-snowflake': {
    kind: 'pixel-snowflake',
    label: 'Copo de invierno',
    reactionText: 'Frío afuera, pero aquí dentro todo es tibio.',
  },
  'orbiting-hearts': {
    kind: 'pixel-heart',
    label: 'Corazones juntos',
    reactionText: 'Dan vueltas cerca cuando estamos en sintonía.',
  },
  'blooming-flower': {
    kind: 'pixel-flower',
    label: 'Florecita pastel',
    reactionText: 'Un detalle floreciendo en mitad de diciembre.',
  },
  'music-notes': {
    kind: 'pixel-cassette',
    label: 'Cinta musical',
    reactionText: 'Reproduce nuestra melodía favorita en bucle.',
  },
};

/**
 * Extrae de 3 a 4 objetos pixel-art interactuables directamente ligados
 * a la escena, vale o canción de la carta del día.
 */
export function getDayLetterObjects(day: AdventDay): LetterObjectProp[] {
  const objects: LetterObjectProp[] = [];
  const primary = SCENE_TO_PRIMARY_OBJECT[day.svgScene];

  objects.push({
    id: `day-${day.day}-primary`,
    kind: primary.kind,
    label: primary.label,
    reactionText: primary.reactionText,
  });

  if (day.letter.photos && day.letter.photos.length > 0) {
    objects.push({
      id: `day-${day.day}-photo`,
      kind: 'pixel-camera',
      label: 'Foto nuestra',
      reactionText: 'Un recuerdo nuestro guardado dentro de esta carta.',
      targetSection: 'photo',
    });
  }

  if (day.letter.coupon) {
    objects.push({
      id: `day-${day.day}-coupon`,
      kind: 'pixel-ticket',
      label: 'Vale canjeable',
      reactionText: `Incluye "${day.letter.coupon.title}" listo para usar.`,
      targetSection: 'coupon',
    });
  }

  if (day.letter.song) {
    if (primary.kind !== 'pixel-cassette') {
      objects.push({
        id: `day-${day.day}-song`,
        kind: 'pixel-cassette',
        label: 'Canción del día',
        reactionText: `Suena "${day.letter.song.title}" dedicada para ti.`,
        targetSection: 'song',
      });
    } else {
      objects.push({
        id: `day-${day.day}-song-star`,
        kind: 'pixel-star',
        label: 'Nota brillante',
        reactionText: `Dedicatoria especial: "${day.letter.song.title}".`,
        targetSection: 'song',
      });
    }
  }

  if (day.letter.highlightQuote) {
    objects.push({
      id: `day-${day.day}-quote`,
      kind: 'pixel-moon',
      label: 'Frase guardada',
      reactionText: `"${day.letter.highlightQuote}"`,
      targetSection: 'quote',
    });
  }

  // Asegurar siempre el sobre del día y mínimo 3 objetos interactuables
  if (objects.length < 3 || !objects.some((o) => o.kind === 'pixel-envelope')) {
    objects.push({
      id: `day-${day.day}-envelope`,
      kind: 'pixel-envelope',
      label: `Sobre #${day.day}`,
      reactionText: day.letter.postscript ?? `Carta escrita para el ${day.dateLabel}.`,
    });
  }

  if (objects.length < 3) {
    objects.push({
      id: `day-${day.day}-pouch`,
      kind: 'pixel-pouch',
      label: 'Bolsita tibia',
      reactionText: 'Guarda un abrazo extra para cuando lo necesites.',
    });
  }

  return objects.slice(0, 4);
}

interface InteractivePixelPropProps {
  prop: LetterObjectProp;
  accentColor: string;
  isSelected?: boolean;
  compact?: boolean;
  onInspect: (prop: LetterObjectProp) => void;
}

export const InteractivePixelProp: React.FC<InteractivePixelPropProps> = ({
  prop,
  accentColor,
  isSelected = false,
  compact = false,
  onInspect,
}) => {
  const reducedMotion = useReducedMotion();
  const btnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const btn = btnRef.current;
    return () => {
      if (btn) anime.remove(btn);
    };
  }, []);

  const handleTap = () => {
    const btn = btnRef.current;
    if (btn && !reducedMotion) {
      anime.remove(btn);
      anime({
        targets: btn,
        translateY: [0, -6, 0],
        scale: [1, 1.08, 1],
        duration: 380,
        easing: 'spring(1, 80, 12, 0)',
      });
    }
    triggerParticleBurst({
      originEl: btn,
      count: 9,
      reducedMotion,
      variant: 'pixel',
    });
    onInspect(prop);
  };

  return (
    <button
      ref={btnRef}
      type="button"
      onClick={handleTap}
      style={{
        backgroundColor: isSelected ? '#FDF2C8' : '#FFFFFF',
        borderColor: isSelected ? accentColor : undefined,
      }}
      className={`pixel-btn rounded-[14px] flex flex-col items-center justify-center gap-1 cursor-pointer select-none ${
        compact
          ? 'min-w-[54px] min-h-[52px] px-2 py-1.5'
          : 'min-w-[74px] min-h-[68px] px-2.5 py-2'
      }`}
      aria-label={`Interactuar con ${prop.label}`}
    >
      <PixelSprite kind={prop.kind} size={compact ? 24 : 28} accentColor={accentColor} />
      <span className="font-pixel text-[11px] leading-none text-ink-primary truncate max-w-[76px]">
        {prop.label}
      </span>
    </button>
  );
};
