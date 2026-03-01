import { Uniwind, useCSSVariable, useUniwind } from 'uniwind';

const setUniwindTheme = (theme: Parameters<typeof Uniwind.setTheme>[0]) => {
  Uniwind.setTheme(theme);
};

export function useTheme() {
  const { theme } = useUniwind();
  const [primary, foreground, background] = useCSSVariable([
    '--color-primary',
    '--color-foreground',
    '--color-background',
  ]);

  return {
    theme: theme as 'light' | 'dark',
    setTheme: setUniwindTheme,
    colors: {
      primary: primary as string,
      foreground: foreground as string,
      background: background as string,
    },
  };
}
