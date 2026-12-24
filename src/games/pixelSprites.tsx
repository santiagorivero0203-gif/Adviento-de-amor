import React, { useEffect, useRef } from 'react';
import anime from 'animejs';
import { triggerParticleBurst } from '../animations/particleBurst';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { playSoftTap } from '../utils/cozyAudio';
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
  | 'pixel-camera'
  | 'pixel-icecream'
  | 'pixel-palette'
  | 'pixel-cat'
  | 'pixel-dog'
  | 'pixel-controller'
  | 'pixel-sprout'
  | 'pixel-puzzle';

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

      case 'pixel-icecream':
        return (
          <>
            {/* Bolita superior y brillo */}
            <rect x="6" y="1" width="4" height="1" fill={INK} />
            <rect x="5" y="2" width="1" height="2" fill={INK} />
            <rect x="10" y="2" width="1" height="2" fill={INK} />
            <rect x="6" y="2" width="4" height="2" fill="#F9D8E6" />
            <rect x="6" y="2" width="1" height="1" fill="#FFFFFF" />
            <rect x="7" y="1" width="2" height="1" fill={accentColor} />
            {/* Segunda bolita pastel */}
            <rect x="4" y="4" width="8" height="1" fill={INK} />
            <rect x="3" y="5" width="1" height="3" fill={INK} />
            <rect x="12" y="5" width="1" height="3" fill={INK} />
            <rect x="4" y="5" width="8" height="3" fill="#D7F2E8" />
            <rect x="4" y="5" width="3" height="1" fill="#FFFFFF" />
            <rect x="9" y="6" width="2" height="1" fill="#FDF2C8" />
            {/* Barquilla */}
            <rect x="3" y="8" width="10" height="1" fill={INK} />
            <rect x="4" y="9" width="8" height="1" fill="#FDE2CF" />
            <rect x="5" y="10" width="6" height="2" fill="#FDE2CF" />
            <rect x="6" y="12" width="4" height="2" fill="#FDE2CF" />
            <rect x="7" y="14" width="2" height="1" fill={INK} />
            <rect x="3" y="9" width="1" height="1" fill={INK} />
            <rect x="12" y="9" width="1" height="1" fill={INK} />
            <rect x="4" y="10" width="1" height="2" fill={INK} />
            <rect x="11" y="10" width="1" height="2" fill={INK} />
            <rect x="5" y="12" width="1" height="2" fill={INK} />
            <rect x="10" y="12" width="1" height="2" fill={INK} />
            <rect x="6" y="9" width="1" height="3" fill="#C47A53" fillOpacity="0.4" />
            <rect x="9" y="9" width="1" height="3" fill="#C47A53" fillOpacity="0.4" />
          </>
        );

      case 'pixel-palette':
        return (
          <>
            <rect x="4" y="2" width="8" height="1" fill={INK} />
            <rect x="2" y="3" width="2" height="1" fill={INK} />
            <rect x="12" y="3" width="2" height="1" fill={INK} />
            <rect x="1" y="4" width="1" height="7" fill={INK} />
            <rect x="14" y="4" width="1" height="5" fill={INK} />
            <rect x="2" y="11" width="2" height="1" fill={INK} />
            <rect x="10" y="9" width="4" height="1" fill={INK} />
            <rect x="9" y="10" width="1" height="3" fill={INK} />
            <rect x="4" y="12" width="5" height="1" fill={INK} />
            <rect x="4" y="3" width="8" height="1" fill="#FFF8F2" />
            <rect x="2" y="4" width="12" height="5" fill="#FFF8F2" />
            <rect x="2" y="9" width="7" height="2" fill="#FFF8F2" />
            <rect x="4" y="11" width="5" height="1" fill="#FFF8F2" />
            {/* Gotitas de color pastel */}
            <rect x="4" y="4" width="2" height="2" fill="#F9D8E6" />
            <rect x="7" y="4" width="2" height="2" fill="#E5DCFA" />
            <rect x="10" y="5" width="2" height="2" fill="#D7F2E8" />
            <rect x="3" y="7" width="2" height="2" fill="#FDF2C8" />
            <rect x="6" y="9" width="2" height="2" fill={INK} />
            {/* Pincel cruzado */}
            <rect x="11" y="10" width="1" height="1" fill="#C47A53" />
            <rect x="12" y="11" width="1" height="1" fill="#C47A53" />
            <rect x="13" y="12" width="2" height="2" fill={accentColor} />
          </>
        );

      case 'pixel-cat':
        return (
          <>
            {/* Orejitas */}
            <rect x="3" y="2" width="2" height="1" fill={INK} />
            <rect x="11" y="2" width="2" height="1" fill={INK} />
            <rect x="2" y="3" width="1" height="3" fill={INK} />
            <rect x="5" y="3" width="1" height="1" fill={INK} />
            <rect x="10" y="3" width="1" height="1" fill={INK} />
            <rect x="13" y="3" width="1" height="3" fill={INK} />
            <rect x="6" y="4" width="4" height="1" fill={INK} />
            {/* Contorno cara */}
            <rect x="2" y="6" width="1" height="5" fill={INK} />
            <rect x="13" y="6" width="1" height="5" fill={INK} />
            <rect x="3" y="11" width="1" height="1" fill={INK} />
            <rect x="12" y="11" width="1" height="1" fill={INK} />
            <rect x="4" y="12" width="8" height="1" fill={INK} />
            {/* Relleno pastel */}
            <rect x="3" y="3" width="2" height="2" fill="#F9D8E6" />
            <rect x="11" y="3" width="2" height="2" fill="#F9D8E6" />
            <rect x="3" y="5" width="10" height="6" fill="#FFFFFF" />
            <rect x="4" y="11" width="8" height="1" fill="#FFFFFF" />
            <rect x="4" y="4" width="1" height="1" fill="#E5DCFA" />
            <rect x="11" y="4" width="1" height="1" fill="#E5DCFA" />
            {/* Ojitos dormidos y mejillas */}
            <rect x="5" y="7" width="2" height="1" fill={INK} />
            <rect x="9" y="7" width="2" height="1" fill={INK} />
            <rect x="4" y="8" width="2" height="1" fill="#F9D8E6" />
            <rect x="10" y="8" width="2" height="1" fill="#F9D8E6" />
            <rect x="7" y="8" width="2" height="1" fill={accentColor} />
            <rect x="6" y="10" width="4" height="1" fill="#E5DCFA" fillOpacity="0.6" />
          </>
        );

      case 'pixel-dog':
        return (
          <>
            {/* Cabeza y orejas caídas */}
            <rect x="4" y="3" width="8" height="1" fill={INK} />
            <rect x="2" y="4" width="2" height="1" fill={INK} />
            <rect x="12" y="4" width="2" height="1" fill={INK} />
            <rect x="1" y="5" width="1" height="5" fill={INK} />
            <rect x="14" y="5" width="1" height="5" fill={INK} />
            <rect x="2" y="10" width="2" height="1" fill={INK} />
            <rect x="12" y="10" width="2" height="1" fill={INK} />
            <rect x="4" y="11" width="1" height="1" fill={INK} />
            <rect x="11" y="11" width="1" height="1" fill={INK} />
            <rect x="5" y="12" width="6" height="1" fill={INK} />
            {/* Orejas miel pastel */}
            <rect x="2" y="5" width="2" height="5" fill="#C47A53" fillOpacity="0.72" />
            <rect x="12" y="5" width="2" height="5" fill="#C47A53" fillOpacity="0.72" />
            {/* Cara crema */}
            <rect x="4" y="4" width="8" height="7" fill="#FDE2CF" />
            <rect x="5" y="11" width="6" height="1" fill="#FDE2CF" />
            <rect x="6" y="8" width="4" height="3" fill="#FFFDF9" />
            {/* Ojitos y nariz */}
            <rect x="5" y="6" width="1" height="2" fill={INK} />
            <rect x="10" y="6" width="1" height="2" fill={INK} />
            <rect x="7" y="8" width="2" height="1" fill={INK} />
            <rect x="7" y="10" width="2" height="1" fill={accentColor} />
          </>
        );

      case 'pixel-controller':
        return (
          <>
            <rect x="3" y="4" width="10" height="1" fill={INK} />
            <rect x="1" y="5" width="2" height="1" fill={INK} />
            <rect x="13" y="5" width="2" height="1" fill={INK} />
            <rect x="1" y="6" width="1" height="5" fill={INK} />
            <rect x="14" y="6" width="1" height="5" fill={INK} />
            <rect x="2" y="11" width="3" height="1" fill={INK} />
            <rect x="11" y="11" width="3" height="1" fill={INK} />
            <rect x="5" y="10" width="6" height="1" fill={INK} />
            <rect x="2" y="5" width="12" height="5" fill="#E5DCFA" />
            <rect x="2" y="10" width="3" height="1" fill="#E5DCFA" />
            <rect x="11" y="10" width="3" height="1" fill="#E5DCFA" />
            <rect x="3" y="5" width="10" height="1" fill="#FFFFFF" />
            {/* Cruceta */}
            <rect x="4" y="6" width="1" height="3" fill={INK} />
            <rect x="3" y="7" width="3" height="1" fill={INK} />
            {/* Botones pastel */}
            <rect x="11" y="6" width="1" height="1" fill={accentColor} />
            <rect x="10" y="7" width="1" height="1" fill="#4A8B74" />
            <rect x="12" y="7" width="1" height="1" fill="#A68436" />
            <rect x="11" y="8" width="1" height="1" fill="#7D69AC" />
            {/* Start/Select */}
            <rect x="7" y="8" width="2" height="1" fill={INK} fillOpacity="0.6" />
          </>
        );

      case 'pixel-sprout':
        return (
          <>
            {/* Hojitas tiernas */}
            <rect x="3" y="3" width="4" height="1" fill={INK} />
            <rect x="9" y="3" width="4" height="1" fill={INK} />
            <rect x="2" y="4" width="1" height="2" fill={INK} />
            <rect x="13" y="4" width="1" height="2" fill={INK} />
            <rect x="3" y="6" width="4" height="1" fill={INK} />
            <rect x="9" y="6" width="4" height="1" fill={INK} />
            <rect x="3" y="4" width="4" height="2" fill="#D7F2E8" />
            <rect x="9" y="4" width="4" height="2" fill="#D7F2E8" />
            <rect x="4" y="4" width="1" height="1" fill="#FFFFFF" />
            <rect x="10" y="4" width="1" height="1" fill="#FFFFFF" />
            {/* Tallo */}
            <rect x="7" y="5" width="2" height="4" fill="#4A8B74" />
            {/* Macetita pastel */}
            <rect x="3" y="9" width="10" height="1" fill={INK} />
            <rect x="4" y="10" width="8" height="4" fill="#FDE2CF" />
            <rect x="3" y="10" width="1" height="4" fill={INK} />
            <rect x="12" y="10" width="1" height="4" fill={INK} />
            <rect x="4" y="14" width="8" height="1" fill={INK} />
            <rect x="5" y="11" width="6" height="1" fill={accentColor} fillOpacity="0.45" />
          </>
        );

      case 'pixel-puzzle':
        return (
          <>
            <rect x="2" y="2" width="12" height="1" fill={INK} />
            <rect x="2" y="13" width="12" height="1" fill={INK} />
            <rect x="2" y="3" width="1" height="10" fill={INK} />
            <rect x="13" y="3" width="1" height="10" fill={INK} />
            {/* 4 cuadrantes pastel */}
            <rect x="3" y="3" width="5" height="5" fill="#F9D8E6" />
            <rect x="8" y="3" width="5" height="5" fill="#E5DCFA" />
            <rect x="3" y="8" width="5" height="5" fill="#FDF2C8" />
            <rect x="8" y="8" width="5" height="5" fill="#D7F2E8" />
            {/* Divisiones y muescas */}
            <rect x="7" y="3" width="1" height="10" fill={INK} fillOpacity="0.45" />
            <rect x="3" y="7" width="10" height="1" fill={INK} fillOpacity="0.45" />
            <rect x="7" y="5" width="2" height="2" fill="#F9D8E6" />
            <rect x="5" y="7" width="2" height="2" fill="#FDF2C8" />
            <rect x="4" y="4" width="1" height="1" fill="#FFFFFF" />
            <rect x="10" y="9" width="2" height="2" fill={accentColor} fillOpacity="0.6" />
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
    label: 'Corazón',
    reactionText: 'Late suave esperando que abras la carta.',
  },
  'steaming-mug': {
    kind: 'pixel-mug',
    label: 'Chocolate',
    reactionText: 'Cero café aquí: puro chocolate calientito o algo dulce para ti.',
  },
  'floating-stars': {
    kind: 'pixel-star',
    label: 'Estrella',
    reactionText: 'Guarda un deseo chiquito solo para hoy.',
  },
  'bouncing-gift': {
    kind: 'pixel-gift',
    label: 'Regalito',
    reactionText: 'Tiene un lazo suave listo para desatarse.',
  },
  'spinning-snowflake': {
    kind: 'pixel-snowflake',
    label: 'Copo',
    reactionText: 'Frío afuera, pero aquí dentro todo es tibio.',
  },
  'orbiting-hearts': {
    kind: 'pixel-heart',
    label: 'Juntos',
    reactionText: 'Dan vueltas cerca cuando estamos en sintonía.',
  },
  'blooming-flower': {
    kind: 'pixel-flower',
    label: 'Florecita',
    reactionText: 'Un detalle floreciendo en mitad de diciembre.',
  },
  'music-notes': {
    kind: 'pixel-cassette',
    label: 'Cinta',
    reactionText: 'Reproduce nuestra melodía favorita en bucle.',
  },
  'icecream-swirl': {
    kind: 'pixel-icecream',
    label: 'Helado',
    reactionText: 'Cero café aquí: puro helado dulce bien frío para compartir.',
  },
  'vinyl-turntable': {
    kind: 'pixel-cassette',
    label: 'Vinilo',
    reactionText: 'Gira suave reproduciendo tus canciones favoritas.',
  },
  'cinema-clapper': {
    kind: 'pixel-star',
    label: 'Cine',
    reactionText: 'Dos entradas listas para nuestra próxima función juntos.',
  },
  'tropical-juice': {
    kind: 'pixel-mug',
    label: 'Juguito',
    reactionText: 'Jugo bien frío de cambur, mango o fresa... y cero café.',
  },
  'streak-flame': {
    kind: 'pixel-heart',
    label: 'Racha',
    reactionText: 'Llama diaria encendida para no perder nunca la racha.',
  },
  'crescent-cradle': {
    kind: 'pixel-moon',
    label: 'Lunita',
    reactionText: 'Cuida tus sueños después de cada llamada de buenas noches.',
  },
  'sushi-bento': {
    kind: 'pixel-gift',
    label: 'Antojo',
    reactionText: 'Menú oficial listo para nuestra próxima salida a comer.',
  },
  'open-storybook': {
    kind: 'pixel-moon',
    label: 'Libro',
    reactionText: 'Guarda estrellas e historias mágicas en cada página.',
  },
  'artist-easel': {
    kind: 'pixel-palette',
    label: 'Dibujos',
    reactionText: 'Cada trazo tuyo tiene paciencia, detalle y mucho talento.',
  },
  'retro-tv': {
    kind: 'pixel-star',
    label: 'Series',
    reactionText: 'Listos para compartir el mismo sillón viendo algo bueno.',
  },
  'golden-arepa': {
    kind: 'pixel-mug',
    label: 'Arepa',
    reactionText: 'El antojo oficial en modo chiste (con jugo frío, jamás café).',
  },
  'soundwave-envelope': {
    kind: 'pixel-cassette',
    label: 'Audios',
    reactionText: 'Tu voz y mil stickers alegrando cualquier momento del día.',
  },
  'grad-planet': {
    kind: 'pixel-star',
    label: 'Meta',
    reactionText: 'Celebrando cada paso gigante y cada meta que conquistas.',
  },
  'crystal-prism': {
    kind: 'pixel-heart',
    label: 'Día 15',
    reactionText: 'Tres años sumando historias, paciencia y cariño juntos.',
  },
  'beach-sunwave': {
    kind: 'pixel-star',
    label: 'Playa',
    reactionText: 'Sol, agua y risas esperando nuestra próxima escapada.',
  },
  'pet-duo': {
    kind: 'pixel-dog',
    label: 'Mi perrita',
    reactionText: 'Siempre lista para aparecer en tu chat con una foto nueva.',
  },
  'arcade-cube': {
    kind: 'pixel-controller',
    label: 'Gamer',
    reactionText: 'Jugador 1 y Jugador 2 siempre listos para otra partida.',
  },
  'polaroid-camera': {
    kind: 'pixel-camera',
    label: 'Cámara',
    reactionText: 'Guardando nuestras sonrisas favoritas para el álbum.',
  },
  'snow-globe': {
    kind: 'pixel-snowflake',
    label: 'Víspera',
    reactionText: 'Una bolita de nieve tibia esperando la Nochebuena.',
  },
  'christmas-carousel': {
    kind: 'pixel-chest',
    label: 'Final 24',
    reactionText: 'Veinticuatro sobres después, el mejor regalo sigues siendo tú.',
  },
};

/**
 * Extrae de 3 a 4 objetos pixel-art interactuables directamente ligados
 * a la escena, vale o canción de la carta del día.
 */
export function getDayLetterObjects(day: AdventDay): LetterObjectProp[] {
  const objects: LetterObjectProp[] = [];
  const primary = SCENE_TO_PRIMARY_OBJECT[day.svgScene];

  const isIceCreamDay =
    day.miniGame.type === 'sweetstack' ||
    Boolean(day.letter.coupon?.code.includes('HELADO')) ||
    day.day === 20;

  if (isIceCreamDay) {
    objects.push({
      id: `day-${day.day}-icecream`,
      kind: 'pixel-icecream',
      label: 'Helado',
      reactionText: 'Cero café aquí: puro helado dulce bien frío para compartir.',
      targetSection: day.letter.coupon ? 'coupon' : undefined,
    });
  } else if (day.day === 10 || day.miniGame.type === 'pixelpaint') {
    objects.push({
      id: `day-${day.day}-palette`,
      kind: 'pixel-palette',
      label: 'Dibujos',
      reactionText: 'Cada trazo que haces tiene tu magia y paciencia.',
    });
  } else if (day.day === 18) {
    objects.push(
      {
        id: `day-${day.day}-dog`,
        kind: 'pixel-dog',
        label: 'Mi perrita',
        reactionText: 'Siempre te mando sus fotos porque sé que te encantan los perros.',
      },
      {
        id: `day-${day.day}-cat`,
        kind: 'pixel-cat',
        label: 'Gatos',
        reactionText: 'Sobreviviente oficial de aquel trabajo de mil composiciones de gatos.',
      }
    );
  } else if (day.day === 19 || day.miniGame.type === 'claw') {
    objects.push({
      id: `day-${day.day}-controller`,
      kind: 'pixel-controller',
      label: 'Gamer',
      reactionText: 'Jugador 1 y Jugador 2 listos para la próxima revancha.',
    });
  } else {
    objects.push({
      id: `day-${day.day}-primary`,
      kind: primary.kind,
      label: primary.label,
      reactionText: primary.reactionText,
    });
  }

  if (day.letter.photos && day.letter.photos.length > 0) {
    objects.push({
      id: `day-${day.day}-photo`,
      kind: 'pixel-camera',
      label: 'Foto',
      reactionText: 'Un recuerdo nuestro guardado dentro de esta carta.',
      targetSection: 'photo',
    });
  }

  if (day.letter.coupon && !objects.some((o) => o.kind === 'pixel-ticket')) {
    objects.push({
      id: `day-${day.day}-coupon`,
      kind: 'pixel-ticket',
      label: 'Vale',
      reactionText: `Incluye "${day.letter.coupon.title}" listo para usar.`,
      targetSection: 'coupon',
    });
  }

  if (day.letter.song) {
    if (!objects.some((o) => o.kind === 'pixel-cassette')) {
      objects.push({
        id: `day-${day.day}-song`,
        kind: 'pixel-cassette',
        label: 'Canción',
        reactionText: `Suena "${day.letter.song.title}" dedicada para ti.`,
        targetSection: 'song',
      });
    } else {
      objects.push({
        id: `day-${day.day}-song-star`,
        kind: 'pixel-star',
        label: 'Nota',
        reactionText: `Dedicatoria especial: "${day.letter.song.title}".`,
        targetSection: 'song',
      });
    }
  }

  if (day.letter.highlightQuote) {
    objects.push({
      id: `day-${day.day}-quote`,
      kind: 'pixel-moon',
      label: 'Frase',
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
      label: 'Abrazo',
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
    playSoftTap();
    const btn = btnRef.current;
    if (btn && !reducedMotion) {
      anime.remove(btn);
      anime({
        targets: btn,
        translateY: [0, -7, 0],
        scale: [1, 1.1, 1],
        rotate: [0, -6, 6, 0],
        duration: 420,
        easing: 'spring(1, 80, 12, 0)',
      });
    }
    triggerParticleBurst({
      originEl: btn,
      count: 10,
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
      className={`pixel-btn rounded-[14px] flex flex-col items-center justify-center gap-1 cursor-pointer select-none whitespace-nowrap ${
        compact
          ? 'min-w-[58px] min-h-[52px] px-2.5 py-1.5'
          : 'min-w-[72px] min-h-[66px] px-3 py-2'
      }`}
      aria-label={`Interactuar con ${prop.label}`}
    >
      <PixelSprite kind={prop.kind} size={compact ? 24 : 28} accentColor={accentColor} />
      <span className="font-pixel text-[11px] leading-none text-ink-primary whitespace-nowrap">
        {prop.label}
      </span>
    </button>
  );
};
