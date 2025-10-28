// themes/index.ts

import { MD3LightTheme, useTheme } from "react-native-paper";
import type { ThemeProp } from "react-native-paper/lib/typescript/types";

// ✅ PASSO 1: A MÁGICA DA TIPAGEM (Module Augmentation)
// Isso informa ao TypeScript em todo o seu projeto que o tema do Paper agora
// também inclui suas cores customizadas.
declare global {
  namespace ReactNativePaper {
    interface ThemeColors {
      primaryCustom: {
        light: string;
        base: string;
      };
      gray: {
        100: string;
        200: string;
        300: string;
        400: string;
        500: string;
        600: string;
        700: string;
      };
      danger: {
        light: string;
        base: string;
        dark: string;
      };
      success: {
        light: string;
        base: string;
        dark: string;
      };
      info: {
        light: string;
        base: string;
        dark: string;
      };
    }
  }
}

// ✅ PASSO 2: DEFINIÇÃO DO TEMA
export const theme = {
  ...MD3LightTheme, // Começa com o tema padrão
  colors: {
    ...MD3LightTheme.colors, // Mantém as cores padrão que não vamos sobrescrever

    // Mapeamento para as cores que o Paper usa automaticamente
    primary: "#6A46EB",
    onPrimary: "#FFFFFF",
    primaryContainer: "#DFDAF2",
    onPrimaryContainer: "#4A4A4A",
    error: "#DB4D4D", // Mapeando sua 'danger.base' para a chave 'error'
    onError: "#FFFFFF",

    gray: {
      100: "#FAFAFA",
      200: "#F0F0F0",
      300: "#E6E5E5",
      400: "#A1A2A1",
      500: "#676767",
      600: "#4A4A4A",
      700: "#0F0F0F",
    },

    danger: {
      light: "#FFD6D6",
      base: "#DB4D4D",
      dark: "#9E4949",
    },

    success: {
      light: "#BFF7BE",
      base: "#4BB84A",
      dark: "#30752F",
    },

    info: {
      light: "#CEEFFF",
      base: "#2AA1D9",
      dark: "#1D7096",
    },
  },
};

// ✅ PASSO 3: HOOK CUSTOMIZADO (Para Autocompletar)
export type AppTheme = typeof theme;

export const useAppTheme = () => useTheme<AppTheme>();