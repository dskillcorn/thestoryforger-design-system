/** Core brand and neutral color scales, expressed as raw hex values. */
export const colors = {
  ink: {
    950: '#0b0a08',
    900: '#17140f',
    700: '#3a3226',
    500: '#635640',
    300: '#a5967a',
    100: '#e8e0d1',
    50: '#f6f2ea',
  },
  ember: {
    700: '#8a3210',
    500: '#c2481a',
    300: '#e0824f',
  },
  brass: {
    700: '#7a6222',
    500: '#b28e34',
    300: '#d9bf72',
  },
  parchment: {
    700: '#c9bc9c',
    500: '#e6dcc4',
    300: '#f4ecd9',
  },
} as const;

export type ColorScale = keyof typeof colors;
