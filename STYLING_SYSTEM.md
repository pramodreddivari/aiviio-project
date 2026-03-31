# AIVIIO Styling System Documentation

## Overview
This document outlines the comprehensive styling and animation system implemented for the Aiviio marketing website. The system ensures consistency, maintainability, and a premium user experience.

---

## 🎨 Typography System

### Location
`src/lib/typography.ts`

### Usage
```tsx
import { typography } from "@/lib/typography";
import { cn } from "@/lib/utils";

<h1 className={cn(typography.display.xl, "text-foreground")}>
  Your Heading
</h1>
```

### Available Scales

#### Display (Hero Sections)
- `display.xl` - 5xl → 6xl → 7xl (mobile → tablet → desktop)
- `display.lg` - 4xl → 5xl → 6xl
- `display.md` - 3xl → 4xl → 5xl
- `display.sm` - 2xl → 3xl → 4xl

#### Headings (Section Titles)
- `heading.h1` - 3xl → 4xl
- `heading.h2` - 2xl → 3xl
- `heading.h3` - xl → 2xl
- `heading.h4` - lg → xl
- `heading.h5` - base → lg

#### Body Text
- `body.xl` - xl → 2xl (with relaxed leading)
- `body.lg` - lg → xl
- `body.base` - base → lg
- `body.sm` - sm → base
- `body.xs` - xs → sm

#### UI Elements
- `ui.buttonLg` - lg → xl (bold)
- `ui.button` - base → lg (semibold)
- `ui.buttonSm` - sm → base (semibold)
- `ui.label` - sm (medium)
- `ui.caption` - xs → sm (medium)
- `ui.badge` - xs (bold, uppercase, tracking-wide)

---

## 🎬 Animation System

### Location
`src/lib/animations.ts`

### Core Animations

#### Fade Animations
```tsx
import { fadeInUp, fadeInDown, fadeInLeft, fadeInRight } from "@/lib/animations";

<motion.div variants={fadeInUp}>
  Content
</motion.div>
```

Available:
- `fadeIn` - Simple opacity fade
- `fadeInUp` - Fade + slide from bottom
- `fadeInDown` - Fade + slide from top
- `fadeInLeft` - Fade + slide from left
- `fadeInRight` - Fade + slide from right

#### Scale Animations
```tsx
import { scaleIn, scaleInBounce, popIn } from "@/lib/animations";

<motion.div variants={scaleIn}>
  Content
</motion.div>
```

Available:
- `scaleIn` - Smooth scale from 0.9 to 1
- `scaleInBounce` - Scale with bounce effect
- `popIn` - Spring-based pop animation

#### Stagger Containers
```tsx
import { staggerContainer, fadeInUp } from "@/lib/animations";

<motion.div 
  variants={staggerContainer}
  initial="initial"
  whileInView="animate"
  viewport={{ once: true }}
>
  {items.map((item, i) => (
    <motion.div key={i} variants={fadeInUp}>
      {item}
    </motion.div>
  ))}
</motion.div>
```

Available:
- `staggerContainer` - 0.1s delay between children
- `staggerContainerFast` - 0.05s delay
- `staggerContainerSlow` - 0.15s delay

#### Hover Animations
```tsx
import { hoverLift, hoverScale, hoverGlow } from "@/lib/animations";

<motion.div
  variants={hoverLift}
  initial="rest"
  whileHover="hover"
>
  Content
</motion.div>
```

Available:
- `hoverLift` - Lift up 8px + scale 1.02
- `hoverScale` - Scale to 1.05
- `hoverGlow` - Add primary glow shadow

#### Preset Combinations
```tsx
import { cardAnimation, heroAnimation } from "@/lib/animations";

<motion.div variants={cardAnimation}>
  Card Content
</motion.div>
```

Available:
- `cardAnimation` - Optimized for card components
- `heroAnimation` - Optimized for hero sections
- `slideInFromBottom` - Large slide animation
- `slideInFromTop` - Large slide from top
- `rotateIn` - Rotate + scale + fade
- `blurIn` - Blur to clear transition

### Utility Functions

```tsx
import { createScrollAnimation, createStaggerDelay } from "@/lib/animations";

// Auto scroll animation
<motion.div {...createScrollAnimation(50)}>
  Content
</motion.div>

// Custom stagger delay
<motion.div 
  transition={createStaggerDelay(index, 0.15)}
>
  Content
</motion.div>
```

### Viewport Configs
```tsx
import { viewportConfig, viewportConfigFull } from "@/lib/animations";

<motion.div
  initial="initial"
  whileInView="animate"
  viewport={viewportConfig} // once: true, amount: 0.3
>
  Content
</motion.div>
```

### Transition Presets
```tsx
import { transitions } from "@/lib/animations";

<motion.div
  animate={{ x: 100 }}
  transition={transitions.smooth} // or .fast, .slow, .spring, .springBouncy
>
  Content
</motion.div>
```

---

## 🌈 Theme System

### Location
`src/lib/theme.ts`

### Gradient System

#### Text Gradients
```tsx
import { gradients } from "@/lib/theme";

<span className={gradients.text.primary}>
  Gradient Text
</span>
```

Available:
- `gradients.text.primary` - Indigo to Cyan
- `gradients.text.secondary` - Blue to Cyan
- `gradients.text.accent` - Indigo to Cyan (lighter)
- `gradients.text.warm` - Orange to Pink

#### Background Gradients
```tsx
<div className={gradients.bg.primary}>
  Content
</div>
```

Available:
- `gradients.bg.primary` - Indigo to Cyan
- `gradients.bg.secondary` - Blue to Cyan
- `gradients.bg.subtle` - Light gradient for backgrounds
- `gradients.bg.dark` - Dark gradient

### Gradient Presets

```tsx
import { gradientPresets } from "@/lib/theme";

// Headings
<h2 className={gradientPresets.heading}>Title</h2>

// Animated hero text
<span className={gradientPresets.heroAnimated}>Animated</span>

// Buttons
<Button className={gradientPresets.ctaButton}>Click Me</Button>
<Button className={gradientPresets.secondaryButton}>Secondary</Button>

// Navigation
<Link className={gradientPresets.navHover}>Link</Link>

// Cards
<div className={gradientPresets.cardHover}>Card</div>

// Badges
<span className={gradientPresets.badge}>Badge</span>
```

### Glass Effects
```tsx
import { glassEffects } from "@/lib/theme";

<div className={glassEffects.light}>
  Glass Content
</div>
```

Available:
- `glassEffects.light` - Light glass with 70% opacity
- `glassEffects.medium` - Medium glass with 60% opacity
- `glassEffects.strong` - Strong glass with 50% opacity
- `glassEffects.dark` - Dark glass for dark backgrounds

### Shadow Presets
```tsx
import { shadows } from "@/lib/theme";

<div className={shadows.glow}>
  Glowing Card
</div>
```

Available:
- `shadows.sm`, `shadows.base`, `shadows.lg`, `shadows.xl`, `shadows.2xl`
- `shadows.glow` - Primary color glow
- `shadows.glowHover` - Stronger glow for hover states

---

## 📋 Best Practices

### 1. Consistent Typography
Always use the typography system instead of inline Tailwind classes:

❌ Bad:
```tsx
<h1 className="text-4xl md:text-5xl lg:text-6xl font-black">Title</h1>
```

✅ Good:
```tsx
<h1 className={typography.display.lg}>Title</h1>
```

### 2. Reusable Animations
Use animation variants instead of inline motion props:

❌ Bad:
```tsx
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
>
  Content
</motion.div>
```

✅ Good:
```tsx
<motion.div variants={fadeInUp}>
  Content
</motion.div>
```

### 3. Stagger Children
Always use stagger containers for lists:

✅ Good:
```tsx
<motion.div 
  variants={staggerContainer}
  initial="initial"
  whileInView="animate"
  viewport={{ once: true }}
>
  {items.map((item, i) => (
    <motion.div key={i} variants={fadeInUp}>
      {item}
    </motion.div>
  ))}
</motion.div>
```

### 4. Combine with cn()
Always use `cn()` utility to combine classes:

```tsx
import { cn } from "@/lib/utils";

<h1 className={cn(typography.display.xl, "text-foreground", customClass)}>
  Title
</h1>
```

### 5. Viewport Optimization
Use `viewport={{ once: true }}` to prevent re-animations:

```tsx
<motion.div
  variants={fadeInUp}
  initial="initial"
  whileInView="animate"
  viewport={{ once: true, amount: 0.3 }}
>
  Content
</motion.div>
```

---

## 🎯 Component Examples

### Hero Section
```tsx
import { motion } from "framer-motion";
import { typography } from "@/lib/typography";
import { gradientPresets } from "@/lib/theme";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { cn } from "@/lib/utils";

export function Hero() {
  return (
    <motion.section 
      variants={staggerContainer}
      initial="initial"
      animate="animate"
    >
      <motion.h1 
        variants={fadeInUp}
        className={cn(typography.display.xl, "text-foreground")}
      >
        Welcome to <span className={gradientPresets.heroAnimated}>Aiviio</span>
      </motion.h1>
      
      <motion.p 
        variants={fadeInUp}
        className={cn(typography.body.lg, "text-muted-foreground")}
      >
        Your description here
      </motion.p>
      
      <motion.div variants={fadeInUp}>
        <Button className={gradientPresets.ctaButton}>
          Get Started
        </Button>
      </motion.div>
    </motion.section>
  );
}
```

### Card Grid
```tsx
import { motion } from "framer-motion";
import { cardAnimation, staggerContainer } from "@/lib/animations";
import { typography } from "@/lib/typography";

export function CardGrid({ items }) {
  return (
    <motion.div 
      variants={staggerContainer}
      initial="initial"
      whileInView="animate"
      viewport={{ once: true }}
      className="grid grid-cols-1 md:grid-cols-3 gap-6"
    >
      {items.map((item, i) => (
        <motion.div
          key={i}
          variants={cardAnimation}
          whileHover={{ y: -8, scale: 1.02 }}
          className="glass-card p-6 rounded-2xl"
        >
          <h3 className={typography.heading.h4}>{item.title}</h3>
          <p className={typography.body.sm}>{item.description}</p>
        </motion.div>
      ))}
    </motion.div>
  );
}
```

---

## 🚀 Performance Tips

1. **Use `viewport={{ once: true }}`** - Prevents re-animations on scroll
2. **Limit stagger children** - Don't stagger more than 20 items
3. **Use `will-change` sparingly** - Already optimized in animations
4. **Prefer transforms over position** - GPU accelerated
5. **Use `layoutId` for shared element transitions**

---

## 📦 Package Dependencies

- `framer-motion` - Animation library
- `lenis` - Smooth scrolling
- `tailwindcss-animate` - Additional Tailwind animations
- `tw-animate-css` - Extended animation utilities

---

## 🎨 Color System

All colors are defined in `src/app/globals.css` using CSS variables:

- Primary: `--primary` (Blue #2563EB)
- Gradients: `--gradient-primary-from`, `--gradient-primary-to`
- Glass effects: `--glass-background`, `--glass-border`

Use Tailwind classes: `bg-primary`, `text-primary`, `border-primary`

---

## ✅ Migration Checklist

When updating existing components:

- [ ] Replace inline font sizes with `typography.*`
- [ ] Replace inline animations with animation variants
- [ ] Add stagger containers for lists
- [ ] Use `gradientPresets` for consistent gradients
- [ ] Add hover animations with `whileHover`
- [ ] Use `viewport={{ once: true }}` for scroll animations
- [ ] Combine classes with `cn()` utility
- [ ] Test on mobile, tablet, and desktop

---

## 📞 Support

For questions or improvements, refer to:
- Animation examples: `src/lib/animations.ts`
- Typography scales: `src/lib/typography.ts`
- Theme presets: `src/lib/theme.ts`
- Component examples: `src/components/sections/`
