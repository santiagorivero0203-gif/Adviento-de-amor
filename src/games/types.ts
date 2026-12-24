import type { AdventDay, MiniGameConfig } from '../types/advent';

export interface MiniGameProps<TConfig = unknown> {
  config: TConfig;
  accentColor: string;
  onComplete: () => void;
  assistRequested?: boolean;
  day?: AdventDay;
}

export type SpecificMiniGameConfig<TType extends MiniGameConfig['type']> = Extract<
  MiniGameConfig,
  { type: TType }
>;

export const MINI_GAME_LABELS: Record<MiniGameConfig['type'], string> = {
  scratch: 'Raspa Pixel',
  catch: 'Atrapa Objetos',
  memory: 'Memoria Retro',
  constellation: 'Estrellas Pixel',
  trivia: 'Diálogo Cozy',
  unscramble: 'Teclas Secretas',
  lovemeter: 'Medidor 8-Bit',
  sweetstack: 'Copa de Helado',
  melody: 'Caja Musical',
  pixelpaint: 'Lienzo Pixel',
  claw: 'Garra Pastel',
  finale: 'Diorama Final · Día 24',
};
