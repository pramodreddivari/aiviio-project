/**
 * AIVIIO Theme System
 * Centralized gradients, colors, and visual effects
 */

// ============================================
// GRADIENT SYSTEM
// ============================================

export const gradients = {
  // Text gradients
  text: {
    primary: "text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-cyan-600",
    secondary: "text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500", 
    accent: "text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-cyan-500",
    warm: "text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-pink-500",
  },
  
  // Background gradients
  bg: {
    primary: "bg-gradient-to-r from-indigo-600 to-cyan-600",
    secondary: "bg-gradient-to-r from-blue-600 to-cyan-500",
    subtle: "bg-gradient-to-br from-indigo-50 via-white to-cyan-50",
    dark: "bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-900",
  }
} as const;

// ============================================
// GRADIENT PRESETS
// ============================================

export const gradientPresets = {
  // Headings and titles
  heading: gradients.text.primary,
  
  // Highlighted text within paragraphs
  highlight: gradients.text.primary,
  
  // Animated hero gradient
  heroAnimated: "text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-cyan-600 to-indigo-600 bg-[length:200%_auto] animate-gradient-x",
  
  // Call-to-action buttons
  ctaButton: "bg-gradient-to-r from-indigo-600 to-cyan-500 hover:from-indigo-700 hover:to-cyan-600 text-white shadow-xl shadow-indigo-500/20 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-indigo-500/30 active:scale-100",
  
  // Secondary button
  secondaryButton: "bg-gradient-to-r from-slate-100 to-slate-200 hover:from-slate-200 hover:to-slate-300 text-slate-900 shadow-lg transition-all duration-300 hover:scale-105 active:scale-100",
  
  // Navigation hover states
  navHover: "hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-indigo-600 hover:to-cyan-600 transition-all duration-300",
  
  // Tab active state
  tabActive: "data-[state=active]:bg-gradient-to-r data-[state=active]:from-indigo-600 data-[state=active]:to-cyan-500 data-[state=active]:text-white data-[state=active]:shadow-lg data-[state=active]:shadow-indigo-500/25",
  
  // Badge
  badge: gradients.text.primary,
  
  // Card hover effect
  cardHover: "hover:shadow-xl hover:shadow-indigo-500/10 transition-all duration-300",
} as const;

// ============================================
// GLASS EFFECTS
// ============================================

export const glassEffects = {
  light: "backdrop-blur-md bg-white/70 border border-white/20 shadow-lg",
  medium: "backdrop-blur-lg bg-white/60 border border-white/30 shadow-xl",
  strong: "backdrop-blur-xl bg-white/50 border border-white/40 shadow-2xl",
  dark: "backdrop-blur-md bg-slate-900/70 border border-white/10 shadow-lg",
} as const;

// ============================================
// SHADOW PRESETS
// ============================================

export const shadows = {
  sm: "shadow-sm",
  base: "shadow-md",
  lg: "shadow-lg shadow-slate-200/50",
  xl: "shadow-xl shadow-slate-200/50",
  "2xl": "shadow-2xl shadow-slate-200/50",
  glow: "shadow-2xl shadow-indigo-500/20",
  glowHover: "shadow-2xl shadow-indigo-500/40",
} as const;

// Type definitions
export type GradientType = keyof typeof gradients.text;
export type GradientPresetType = keyof typeof gradientPresets;
export type GlassEffectType = keyof typeof glassEffects;
export type ShadowType = keyof typeof shadows;