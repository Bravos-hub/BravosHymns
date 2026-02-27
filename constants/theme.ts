/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import { Platform } from 'react-native';

const brand = {
  primary: '#1A3F22',
  secondary: '#905A01',
  tintA: '#05871B',
  tintB: '#D99201',
  backgroundLight: '#F4EFE3',
  backgroundDark: '#09180E',
  surfaceLight: '#EFE5CF',
  surfaceDark: '#0F2416',
} as const;

export const Colors = {
  light: {
    text: brand.primary,
    background: brand.backgroundLight,
    surface: brand.surfaceLight,
    tint: brand.tintB,
    icon: brand.secondary,
    tabIconDefault: brand.secondary,
    tabIconSelected: brand.tintB,
    primary: brand.primary,
    secondary: brand.secondary,
    tintA: brand.tintA,
    tintB: brand.tintB,
  },
  dark: {
    text: '#E8F4EA',
    background: brand.backgroundDark,
    surface: brand.surfaceDark,
    tint: brand.tintB,
    icon: brand.tintA,
    tabIconDefault: brand.tintA,
    tabIconSelected: brand.tintB,
    primary: brand.primary,
    secondary: brand.secondary,
    tintA: brand.tintA,
    tintB: brand.tintB,
  },
};

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
