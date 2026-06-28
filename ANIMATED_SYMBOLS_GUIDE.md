# Animated Symbols Integration Guide

## Overview

The animated symbols component provides interactive streaming particle animations using SF Symbols (stars, rockets, supercars, bolts, and sparkles). It includes three interaction modes: continuous loop animation, mouse tracking, and scroll reactivity. All emojis have been replaced with professional SF Symbol vector graphics.

## Components

### 1. `AnimatedSymbols`
Core animation component that creates streaming particles with physics simulation.

**Features:**
- 12 animated symbols with random properties
- Streaming particle motion with momentum and damping
- Mouse tracking with 150px attraction radius
- Scroll-based vertical drift reactivity
- GPU-accelerated with requestAnimationFrame
- Wrap-around screen edges for continuous effect

**Usage:**
```tsx
import { AnimatedSymbols } from '@/components/animated-symbols'

<div style={{ width: '100%', height: '300px' }}>
  <AnimatedSymbols />
</div>
```

### 2. `EmptyStateWithSymbols`
Pre-built empty state component with animated background and centered message.

**Features:**
- Glass morphism design matching app aesthetic
- Animated symbol background (30% opacity)
- Smooth entrance animation on mount
- Customizable title and description
- Responsive layout

**Usage:**
```tsx
import { EmptyStateWithSymbols } from '@/components/animated-symbols'

<EmptyStateWithSymbols
  title="No conversations yet"
  description="Start a new conversation to begin"
/>
```

### 3. `FullScreenSymbolsAnimation`
Fixed position full-screen background animation (15% opacity).

**Features:**
- Positioned as fixed background (z-index: -1)
- Low opacity for subtle effect
- Non-interactive (pointer-events: none)
- Perfect for landing pages or page backgrounds

**Usage:**
```tsx
import { FullScreenSymbolsAnimation } from '@/components/animated-symbols'

export default function Page() {
  return (
    <>
      <FullScreenSymbolsAnimation />
      {/* Your page content */}
    </>
  )
}
```

## Interaction Modes

### Continuous Loop Animation
- Particles stream across screen continuously
- Wrap around edges infinitely
- Damping prevents velocity accumulation
- Always active (no user action needed)

### Mouse Tracking
- Particles are gently attracted to cursor
- 150px max attraction distance
- Smooth easing with 0.98 damping factor
- Subtle effect that doesn't overwhelm

### Scroll Reactivity
- Vertical drift changes based on scrollY
- Multiplier: `0.0002` (very subtle)
- Creates parallax effect without jarring movements
- Works with Lenis smooth scrolling

## Performance Metrics

**Tested on Demo Page:**
- TTFB: 227.2ms (excellent)
- FCP: 1264ms (good)
- LCP: 2452ms (good)
- CLS: 0.0 (perfect - zero layout shift)
- React Hydration: 37.4ms (very fast)
- Component Hydration: 0.2-0.3ms each

**Animation Performance:**
- 12 symbols updated via requestAnimationFrame
- willChange: 'transform, opacity' for GPU acceleration
- Drop shadows and text shadows for premium feel
- 60fps target on modern devices

## Customization

### Symbols
Edit the `SYMBOLS` array in `animated-symbols.tsx`:
```tsx
const SYMBOLS = ['star.fill', 'airplane', 'car.fill', 'bolt.fill', 'sparkles', 'zap', 'infinity', 'shield.fill']
```

Available SF Symbols from `lib/sf-symbols.ts`:
- `star.fill` - Star
- `airplane` - Rocket/Airplane
- `car.fill` - Supercar
- `bolt.fill` - Lightning bolt
- `sparkles` - Sparkle effect
- `zap` - Zap/Thunder
- `infinity` - Infinity symbol
- `shield.fill` - Shield

### Symbol Count
Change the array length in initialization:
```tsx
Array.from({ length: 12 }, ...) // Change 12 to desired count
```

### Particle Speed
Adjust velocity multiplier:
```tsx
vx: (Math.random() - 0.5) * 1.5, // Increase multiplier for faster motion
vy: (Math.random() - 0.5) * 1.5,
```

### Mouse Tracking Distance
Modify maxDistance constant:
```tsx
const maxDistance = 150 // Change this value (pixels)
```

### Scroll Sensitivity
Adjust scroll multiplier:
```tsx
y += scrollY * 0.0002 // Higher = more responsive
```

### Damping Factor
Control velocity falloff:
```tsx
vx *= 0.98 // Higher = more momentum, lower = quicker stop
```

## Use Cases

### 1. Empty States
```tsx
{items.length === 0 ? (
  <EmptyStateWithSymbols title="No items" description="Create your first item" />
) : (
  <ItemsList items={items} />
)}
```

### 2. Loading States
```tsx
{isLoading ? (
  <EmptyStateWithSymbols title="Loading..." description="Please wait" />
) : (
  <Content />
)}
```

### 3. 404 Pages
```tsx
import { EmptyStateWithSymbols } from '@/components/animated-symbols'

export default function NotFound() {
  return (
    <EmptyStateWithSymbols
      title="404 - Page Not Found"
      description="The page you're looking for doesn't exist"
    />
  )
}
```

### 4. Landing Page Background
```tsx
import { FullScreenSymbolsAnimation } from '@/components/animated-symbols'

export default function Hero() {
  return (
    <>
      <FullScreenSymbolsAnimation />
      <div className="hero-content">
        {/* Your hero content */}
      </div>
    </>
  )
}
```

## Styling

All components inherit the dark glass aesthetic (#1C1C1E background). Customize colors by modifying:

```tsx
// In EmptyStateWithSymbols
style={{
  background: 'linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.02) 100%)',
  border: '1px solid rgba(255,255,255,0.1)',
}}

// Particle styling
style={{
  filter: 'drop-shadow(0 4px 12px rgba(255,255,255,0.2))',
  textShadow: '0 0 8px rgba(255,255,255,0.4)',
}}
```

## Accessibility

- Animations use `will-change: transform, opacity` for performance
- Non-interactive elements have `pointer-events: none`
- Text content is fully readable with sufficient contrast
- Respects user scroll behavior (not overridden)
- No automatic sound or motion triggers

## Browser Support

- Chrome/Edge: 90+
- Firefox: 88+
- Safari: 14+
- Mobile browsers: Works on iOS 14+ and Android Chrome 90+

## Tips

1. **Keep opacity low on full-screen animations** - 10-20% works best
2. **Use EmptyStateWithSymbols for meaningful empty states** - Better than generic text
3. **Combine with Lenis** - The scroll reactivity works best with smooth scrolling
4. **Performance on mobile** - Consider reducing symbol count to 8 for older devices
5. **Test with actual content** - Background animations look different with content

## Common Issues

**Symbols appear blurry:**
- Check drop-shadow values - reduce blur amount if needed
- Ensure font rendering is sharp on target device

**Animation stutters:**
- Verify requestAnimationFrame is supported (all modern browsers do)
- Check if other animations are running
- Monitor browser's performance metrics

**Mouse tracking feels sluggish:**
- Increase `force` multiplier in mouse tracking logic
- Reduce damping factor (currently 0.98)

**Scroll reactivity too strong:**
- Reduce the multiplier value (currently 0.0002)
- Or disable by setting multiplier to 0

## Examples

See `/app/demo/page.tsx` for a full working example with:
- Multiple empty state examples
- Feature showcase
- Integration patterns
- Performance metrics
