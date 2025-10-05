/**
 * Design tokens index
 * Centralized export for all design tokens
 */

import { colors } from './colors';
import { typography } from './typography';
import { spacing } from './spacing';
import { shadows } from './shadows';

export { colors, type ColorToken } from './colors';
export { typography, type TypographyToken } from './typography';
export { spacing, layoutSpacing, type SpacingToken } from './spacing';
export { shadows, type ShadowToken } from './shadows';

/**
 * Design tokens object
 */
export const tokens = {
  colors,
  typography,
  spacing,
  shadows,
} as const;
