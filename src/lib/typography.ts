/**
 * AIVIIO Typography System
 * Consistent font scales across the entire application
 */

export const typography = {
  // Display - Hero sections and major headings
  display: {
    xl: "text-5xl md:text-6xl lg:text-7xl font-black tracking-tight leading-[1.1]",
    lg: "text-4xl md:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1]",
    md: "text-3xl md:text-4xl lg:text-5xl font-black tracking-tight leading-tight",
    sm: "text-2xl md:text-3xl lg:text-4xl font-black tracking-tight leading-tight",
  },
  
  // Headings - Section titles
  heading: {
    h1: "text-3xl md:text-4xl font-bold tracking-tight leading-tight",
    h2: "text-2xl md:text-3xl font-bold tracking-tight leading-tight",
    h3: "text-xl md:text-2xl font-semibold leading-snug",
    h4: "text-lg md:text-xl font-semibold leading-snug",
    h5: "text-base md:text-lg font-semibold leading-snug",
  },
  
  // Body text
  body: {
    xl: "text-xl md:text-2xl leading-relaxed font-medium",
    lg: "text-lg md:text-xl leading-relaxed font-medium",
    base: "text-base md:text-lg leading-relaxed",
    sm: "text-sm md:text-base leading-relaxed",
    xs: "text-xs md:text-sm leading-normal",
  },
  
  // UI elements
  ui: {
    buttonLg: "text-lg md:text-xl font-bold",
    button: "text-base md:text-lg font-semibold",
    buttonSm: "text-sm md:text-base font-semibold",
    label: "text-sm font-medium",
    caption: "text-xs md:text-sm font-medium",
    badge: "text-xs font-bold uppercase tracking-wide",
  }
} as const;

// Helper function to combine typography with custom classes
export const typo = (scale: string, custom?: string) => {
  return custom ? `${scale} ${custom}` : scale;
};

export type TypographyScale = keyof typeof typography;
