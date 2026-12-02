import type { PastelTheme } from '../types/advent';

export interface ThemeTokens {
  name: string;
  bg: string;
  bgSoft: string;
  border: string;
  sealAccent: string;
  sealText: string;
  badgeBg: string;
  badgeText: string;
  inkStrong: string;
  inkMuted: string;
}

/**
 * Paleta pastel editorial con pares de alto contraste validados (WCAG AA).
 * Regla: nunca usar texto blanco sobre fondos pastel claros.
 */
export const THEME_PALETTE: Record<PastelTheme, ThemeTokens> = {
  rose: {
    name: 'Rosa Nube',
    bg: '#F9D8E6',
    bgSoft: '#FDF1F6',
    border: '#E9B9CE',
    sealAccent: '#C86D88',
    sealText: '#3B2E38',
    badgeBg: '#FCE8F0',
    badgeText: '#6F3347',
    inkStrong: '#3B2E38',
    inkMuted: '#6E5B68',
  },
  lavender: {
    name: 'Lavanda Suave',
    bg: '#E5DCFA',
    bgSoft: '#F5F1FD',
    border: '#CABAEF',
    sealAccent: '#7D69AC',
    sealText: '#3B2E38',
    badgeBg: '#EFEAFD',
    badgeText: '#49396E',
    inkStrong: '#3B2E38',
    inkMuted: '#6E5B68',
  },
  peach: {
    name: 'Melocotón Crema',
    bg: '#FDE2CF',
    bgSoft: '#FFF4EC',
    border: '#F2C3A4',
    sealAccent: '#C47A53',
    sealText: '#3B2E38',
    badgeBg: '#FFF0E5',
    badgeText: '#724127',
    inkStrong: '#3B2E38',
    inkMuted: '#6E5B68',
  },
  mint: {
    name: 'Menta Clara',
    bg: '#D7F2E8',
    bgSoft: '#EFFBF6',
    border: '#B2DFCE',
    sealAccent: '#4A8B74',
    sealText: '#3B2E38',
    badgeBg: '#E6F8F1',
    badgeText: '#2A5949',
    inkStrong: '#3B2E38',
    inkMuted: '#6E5B68',
  },
  vanilla: {
    name: 'Vainilla',
    bg: '#FDF2C8',
    bgSoft: '#FFFBE9',
    border: '#EBD996',
    sealAccent: '#A68436',
    sealText: '#3B2E38',
    badgeBg: '#FEF7DC',
    badgeText: '#644E1B',
    inkStrong: '#3B2E38',
    inkMuted: '#6E5B68',
  },
};
