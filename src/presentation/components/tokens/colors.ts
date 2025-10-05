/**
 * Color tokens for Slack clone
 * Inspired by Slack's color palette
 */

export const colors = {
  // Primary colors (Slack-inspired)
  primary: {
    DEFAULT: '#1264a3',
    light: '#1a7fbf',
    dark: '#0d4d7d',
    hover: '#0e5a8a',
  },
  
  secondary: {
    DEFAULT: '#611f69',
    light: '#752e7d',
    dark: '#4a1751',
    hover: '#54245c',
  },
  
  // Semantic colors
  success: {
    DEFAULT: '#2d9d78',
    light: '#3cb890',
    dark: '#1f7a5d',
  },
  
  danger: {
    DEFAULT: '#e01e5a',
    light: '#e8436f',
    dark: '#c01749',
  },
  
  warning: {
    DEFAULT: '#ecb22e',
    light: '#f0c04b',
    dark: '#d19e1f',
  },
  
  info: {
    DEFAULT: '#1264a3',
    light: '#1a7fbf',
    dark: '#0d4d7d',
  },
  
  // Neutral colors
  neutral: {
    50: '#f8f9fa',
    100: '#f1f3f4',
    200: '#e8eaed',
    300: '#dadce0',
    400: '#bdc1c6',
    500: '#9aa0a6',
    600: '#80868b',
    700: '#5f6368',
    800: '#3c4043',
    900: '#202124',
  },
  
  // Background colors (Light theme)
  bg: {
    primary: '#ffffff',
    secondary: '#f8f8f8',
    tertiary: '#f5f5f5',
    hover: '#f6f6f6',
    active: '#ededed',
    sidebar: '#3f0e40',
    sidebarHover: '#350d36',
    sidebarActive: '#2c0b2e',
  },
  
  // Text colors (Light theme)
  text: {
    primary: '#1d1c1d',
    secondary: '#616061',
    tertiary: '#868686',
    inverse: '#ffffff',
    link: '#1264a3',
    linkHover: '#0d4d7d',
  },
  
  // Border colors
  border: {
    DEFAULT: '#e0e0e0',
    light: '#f0f0f0',
    dark: '#c0c0c0',
    focus: '#1264a3',
  },
  
  // Dark theme
  dark: {
    bg: {
      primary: '#1a1d21',
      secondary: '#232529',
      tertiary: '#2d3035',
      hover: '#2d3035',
      active: '#3a3d42',
      sidebar: '#1a1d21',
      sidebarHover: '#232529',
      sidebarActive: '#2d3035',
    },
    text: {
      primary: '#d1d2d3',
      secondary: '#8b8b8b',
      tertiary: '#696969',
      inverse: '#1d1c1d',
      link: '#57a3db',
      linkHover: '#7ab8e3',
    },
    border: {
      DEFAULT: '#3a3d42',
      light: '#2d3035',
      dark: '#1a1d21',
      focus: '#57a3db',
    },
  },
  
  // Status colors
  status: {
    online: '#2d9d78',
    away: '#ecb22e',
    busy: '#e01e5a',
    offline: '#9aa0a6',
  },
  
  // Message colors
  message: {
    sent: '#f6f6f6',
    received: '#ffffff',
    hover: '#f8f8f8',
    mention: '#fff8e1',
    mentionBorder: '#ffc107',
  },
} as const;

export type ColorToken = typeof colors;
