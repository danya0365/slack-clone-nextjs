/**
 * Spacing tokens
 * 8px base spacing system
 */

export const spacing = {
  0: '0',
  0.5: '0.125rem',  // 2px
  1: '0.25rem',     // 4px
  1.5: '0.375rem',  // 6px
  2: '0.5rem',      // 8px (base)
  2.5: '0.625rem',  // 10px
  3: '0.75rem',     // 12px
  3.5: '0.875rem',  // 14px
  4: '1rem',        // 16px
  5: '1.25rem',     // 20px
  6: '1.5rem',      // 24px
  7: '1.75rem',     // 28px
  8: '2rem',        // 32px
  9: '2.25rem',     // 36px
  10: '2.5rem',     // 40px
  12: '3rem',       // 48px
  14: '3.5rem',     // 56px
  16: '4rem',       // 64px
  20: '5rem',       // 80px
  24: '6rem',       // 96px
  32: '8rem',       // 128px
} as const;

export type SpacingToken = typeof spacing;

/**
 * Layout spacing for common use cases
 */
export const layoutSpacing = {
  // Sidebar
  sidebarWidth: '260px',
  sidebarCollapsedWidth: '68px',
  sidebarPadding: spacing[4],
  
  // Top navigation
  topNavHeight: '46px',
  
  // Message area
  messageItemPadding: spacing[4],
  messageGroupSpacing: spacing[6],
  
  // Thread panel
  threadPanelWidth: '400px',
  
  // Composer
  composerMinHeight: '44px',
  composerMaxHeight: '200px',
  
  // Channel header
  channelHeaderHeight: '64px',
  
  // Container
  containerMaxWidth: '1440px',
} as const;
