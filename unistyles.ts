import { StyleSheet } from 'react-native-unistyles';

export type FontSize =
  | 'xs'
  | 'sm'
  | 'base'
  | 'lg'
  | 'xl'
  | '2xl'
  | '3xl'
  | '4xl'
  | '5xl'
  | '6xl'
  | '7xl'
  | '8xl'
  | '9xl';

export type FontWeight =
  | 'thin'
  | 'extralight'
  | 'light'
  | 'normal'
  | 'medium'
  | 'semibold'
  | 'bold'
  | 'extrabold'
  | 'black';

export type BorderRadius =
  | 'xs'
  | 'sm'
  | 'md'
  | 'lg'
  | 'xl'
  | '2xl'
  | '3xl'
  | '4xl'
  | 'none'
  | 'full';

type ThemeColors = {
  base100: string;
  base200: string;
  base300: string;
  baseContent: string;
  primary: string;
  primaryContent: string;
  secondary: string;
  secondaryContent: string;
  accent: string;
  accentContent: string;
  neutral: string;
  neutralContent: string;
  info: string;
  infoContent: string;
  success: string;
  successContent: string;
  warning: string;
  warningContent: string;
  error: string;
  errorContent: string;
};

type ThemeBase = {
  sizing: {
    '0': number;
    px: number;
    '1': number;
    '2': number;
    '3': number;
    '4': number;
    '5': number;
    '6': number;
    '8': number;
    '10': number;
    '12': number;
    '16': number;
  };
  spacing: {
    '0': number;
    px: number;
    '1': number;
    '2': number;
    '3': number;
    '4': number;
    '5': number;
    '6': number;
    '7': number;
    '8': number;
    '9': number;
    '10': number;
    '12': number;
    '16': number;
  };
  fontSizes: {
    [key in FontSize]: number;
  };
  fontWeights: {
    [key in FontWeight]: `${100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900}`;
  };
  rounded: {
    [key in BorderRadius]: number;
  };
  radiusField: number;
};

type Theme = ThemeBase & {
  colors: ThemeColors;
};

const baseTheme: ThemeBase = {
  sizing: {
    '0': 0,
    px: 1,
    '1': 4,
    '2': 8,
    '3': 12,
    '4': 16,
    '5': 20,
    '6': 24,
    '8': 32,
    '10': 40,
    '12': 48,
    '16': 64,
  },
  spacing: {
    '0': 0,
    px: 1,
    '1': 4,
    '2': 8,
    '3': 12,
    '4': 16,
    '5': 20,
    '6': 24,
    '7': 28,
    '8': 32,
    '9': 36,
    '10': 40,
    '12': 48,
    '16': 64,
  },
  fontSizes: {
    xs: 12,
    sm: 14,
    base: 16,
    lg: 18,
    xl: 20,
    '2xl': 24,
    '3xl': 30,
    '4xl': 36,
    '5xl': 48,
    '6xl': 60,
    '7xl': 72,
    '8xl': 96,
    '9xl': 128,
  },
  fontWeights: {
    thin: '100',
    extralight: '200',
    light: '300',
    normal: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
    extrabold: '800',
    black: '900',
  },
  rounded: {
    xs: 2,
    sm: 4,
    md: 6,
    lg: 8,
    xl: 12,
    '2xl': 16,
    '3xl': 24,
    '4xl': 32,
    none: 0,
    full: Infinity,
  },
  radiusField: 4,
};

const lightTheme: Theme = {
  ...baseTheme,
  colors: {
    base100: 'hsl(300 50% 100%)',
    base200: 'hsl(300 0% 97%)',
    base300: 'hsl(315 0% 93%)',
    baseContent: 'hsl(240.02 6% 10%)',
    primary: 'hsl(248.43 67% 50%)',
    primaryContent: 'hsl(226.3 100% 94%)',
    secondary: 'hsl(328.05 90% 56.99999999999999%)',
    secondaryContent: 'hsl(325.7 66% 94%)',
    accent: 'hsl(173.35 100% 41%)',
    accentContent: 'hsl(176.4 82% 17%)',
    neutral: 'hsl(240.11 11% 4%)',
    neutralContent: 'hsl(240 6% 90%)',
    info: 'hsl(196.1 100% 50%)',
    infoContent: 'hsl(203.58 89% 15%)',
    success: 'hsl(161.14 100% 41%)',
    successContent: 'hsl(164.43 100% 15%)',
    warning: 'hsl(43.62 100% 49%)',
    warningContent: 'hsl(23.22 93% 25%)',
    error: 'hsl(349.67 100% 69%)',
    errorContent: 'hsl(342.21 95% 15%)',
  },
};

const darkTheme: Theme = {
  ...baseTheme,
  colors: {
    base100: 'hsl(212.31 18% 14.000000000000002%)',
    base200: 'hsl(212.72 18% 12%)',
    base300: 'hsl(213.33 18% 10%)',
    baseContent: 'hsl(198.38 100% 96%)',
    primary: 'hsl(241.13 100% 68%)',
    primaryContent: 'hsl(225.88 93% 96%)',
    secondary: 'hsl(328.05 90% 56.99999999999999%)',
    secondaryContent: 'hsl(325.7 66% 94%)',
    accent: 'hsl(173.35 100% 41%)',
    accentContent: 'hsl(176.4 82% 17%)',
    neutral: 'hsl(240.11 11% 4%)',
    neutralContent: 'hsl(240 6% 90%)',
    info: 'hsl(196.1 100% 50%)',
    infoContent: 'hsl(203.58 89% 15%)',
    success: 'hsl(161.14 100% 41%)',
    successContent: 'hsl(164.43 100% 15%)',
    warning: 'hsl(43.62 100% 49%)',
    warningContent: 'hsl(23.22 93% 25%)',
    error: 'hsl(349.67 100% 69%)',
    errorContent: 'hsl(342.21 95% 15%)',
  },
};

const cyberpunkTheme: Theme = {
  ...baseTheme,
  colors: {
    base100: 'hsl(55.76 100% 64%)',
    base200: 'hsl(55.32 92% 60%)',
    base300: 'hsl(55.76 88% 47%)',
    baseContent: 'hsl(0 0% 0%)',
    primary: 'hsl(342.69 100% 72%)',
    primaryContent: 'hsl(346.87 74% 5%)',
    secondary: 'hsl(184.9 100% 49%)',
    secondaryContent: 'hsl(188.47 100% 4%)',
    accent: 'hsl(278.87 100% 73%)',
    accentContent: 'hsl(275.29 66% 5%)',
    neutral: 'hsl(227.15 56% 15%)',
    neutralContent: 'hsl(55.76 100% 64%)',
    info: 'hsl(196.88 100% 49%)',
    infoContent: 'hsl(0 0% 0%)',
    success: 'hsl(158.95 100% 33%)',
    successContent: 'hsl(0 0% 0%)',
    warning: 'hsl(44.93 100% 50%)',
    warningContent: 'hsl(0 0% 0%)',
    error: 'hsl(358.25 100% 69%)',
    errorContent: 'hsl(0 0% 0%)',
  },
  radiusField: 0,
};

export const themes = {
  light: lightTheme,
  dark: darkTheme,
  cyberpunk: cyberpunkTheme,
};

const breakpoints = {
  xs: 0,
  sm: 300,
  md: 500,
  lg: 800,
  xl: 1200,
};

export type AppBreakpoints = typeof breakpoints;
export type AppThemes = typeof themes;

StyleSheet.configure({
  settings: {
    initialTheme: 'cyberpunk',
  },
  themes,
  breakpoints,
});
