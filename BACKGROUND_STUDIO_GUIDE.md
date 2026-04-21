# 🎨 Background Studio Guide

Background Studio adalah interactive animated background dari React Bits yang memberikan efek liquid gradient dengan mouse interaction.

## 🌟 Features

- ✨ Interactive mouse following
- 🎨 Customizable colors
- 💫 Smooth viscous movement
- 🎯 Auto demo mode
- ⚡ Performance optimized
- 📱 Responsive
- ♿ Accessible

## 📦 Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `width` | string | '1000px' | Width of canvas |
| `height` | string | '1000px' | Height of canvas |
| `position` | string | 'relative' | CSS position |
| `mouseForce` | number | 20 | Force of mouse interaction |
| `cursorSize` | number | 100 | Size of cursor influence area |
| `isViscous` | boolean | true | Enable smooth viscous movement |
| `viscous` | number | 30 | Viscosity level (higher = slower) |
| `colors` | array | ["#6227FF", "#FF27FF", "#B407CF"] | Array of hex colors |
| `autoDemo` | boolean | false | Enable auto demo mode |
| `autoSpeed` | number | 0.5 | Speed of auto movement |
| `autoIntensity` | number | 2.2 | Intensity of auto movement |
| `isBounce` | boolean | false | Enable bounce at edges |
| `resolution` | number | 0.5 | Canvas resolution (lower = better performance) |

## 🚀 Usage

### Basic Usage (Current)
```jsx
import BackgroundStudio from './backgrounds/BackgroundStudio';

<BackgroundStudio
  width="100%"
  height="100%"
  position="absolute"
  mouseForce={20}
  cursorSize={100}
  isViscous={true}
  viscous={30}
  colors={["#6227FF", "#FF27FF", "#B407CF"]}
  autoDemo={false}
  autoSpeed={0.5}
  autoIntensity={2.2}
  isBounce={false}
  resolution={0.5}
/>
```

### Auto Demo Mode
```jsx
<BackgroundStudio
  autoDemo={true}
  autoSpeed={0.8}
  autoIntensity={3}
  colors={["#6227FF", "#FF27FF", "#B407CF"]}
/>
```

### Custom Colors
```jsx
// Purple theme (current)
colors={["#6227FF", "#FF27FF", "#B407CF"]}

// Blue theme
colors={["#3B82F6", "#0EA5E9", "#06B6D4"]}

// Green theme
colors={["#10B981", "#059669", "#047857"]}

// Sunset theme
colors={["#F59E0B", "#EF4444", "#EC4899"]}

// Custom brand colors
colors={["#YOUR_COLOR_1", "#YOUR_COLOR_2", "#YOUR_COLOR_3"]}
```

### Performance Optimization
```jsx
// Lower resolution for better performance
<BackgroundStudio
  resolution={0.3}
  mouseForce={15}
  viscous={40}
/>

// Higher quality
<BackgroundStudio
  resolution={0.8}
  mouseForce={25}
  viscous={20}
/>
```

## 🎨 Customization Examples

### 1. Slow & Dreamy
```jsx
<BackgroundStudio
  mouseForce={10}
  viscous={50}
  autoSpeed={0.3}
  colors={["#A78BFA", "#C084FC", "#E879F9"]}
/>
```

### 2. Fast & Energetic
```jsx
<BackgroundStudio
  mouseForce={30}
  viscous={15}
  autoSpeed={1.2}
  colors={["#EF4444", "#F59E0B", "#FBBF24"]}
/>
```

### 3. Subtle & Professional
```jsx
<BackgroundStudio
  mouseForce={15}
  viscous={40}
  colors={["#6366F1", "#8B5CF6", "#A855F7"]}
  resolution={0.4}
/>
```

### 4. Bouncing Blobs
```jsx
<BackgroundStudio
  isBounce={true}
  mouseForce={25}
  colors={["#10B981", "#14B8A6", "#06B6D4"]}
/>
```

## 🎯 Integration in Hero

### Current Setup
```jsx
// src/components/Hero.jsx
<section className="hero">
  <div className="background-studio-wrapper">
    <BackgroundStudio
      width="100%"
      height="100%"
      position="absolute"
      colors={["#6227FF", "#FF27FF", "#B407CF"]}
    />
  </div>
  <div className="hero-content">
    {/* Your content */}
  </div>
</section>
```

### CSS Styling
```css
.background-studio-wrapper {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
  opacity: 0.7; /* Adjust opacity */
}

.hero-content {
  position: relative;
  z-index: 2; /* Above background */
}
```

## ⚡ Performance Tips

### 1. Adjust Resolution
```jsx
// Mobile
resolution={0.3}

// Desktop
resolution={0.5}

// High-end
resolution={0.8}
```

### 2. Reduce Blob Count
Edit `BackgroundStudio.jsx` to create fewer blobs:
```jsx
// In the component, reduce from 3 to 2 colors
colors={["#6227FF", "#FF27FF"]}
```

### 3. Increase Viscosity
```jsx
// Slower = less CPU
viscous={50}
```

### 4. Disable on Mobile
```jsx
const isMobile = window.innerWidth <= 768;

{!isMobile && <BackgroundStudio />}
```

## 📱 Responsive Behavior

### Desktop (> 768px)
- Full opacity: 0.7
- Full mouse interaction
- Smooth animations

### Mobile (≤ 768px)
- Reduced opacity: 0.5
- Touch interaction
- Optimized performance

### Reduced Motion
- Background hidden
- Respects user preferences

## 🎨 Color Schemes

### Purple (Current)
```jsx
colors={["#6227FF", "#FF27FF", "#B407CF"]}
```

### Blue Ocean
```jsx
colors={["#3B82F6", "#0EA5E9", "#06B6D4"]}
```

### Emerald
```jsx
colors={["#10B981", "#059669", "#047857"]}
```

### Sunset
```jsx
colors={["#F59E0B", "#EF4444", "#EC4899"]}
```

### Monochrome Purple
```jsx
colors={["#9333EA", "#A855F7", "#C084FC"]}
```

### Cyberpunk
```jsx
colors={["#FF00FF", "#00FFFF", "#FFFF00"]}
```

## 🐛 Troubleshooting

### Background not visible
- Check z-index hierarchy
- Verify opacity value
- Check canvas rendering
- Ensure wrapper has dimensions

### Performance issues
- Lower resolution
- Reduce blob count
- Increase viscosity
- Disable on mobile

### Mouse interaction not working
- Check pointer-events
- Verify canvas event listeners
- Test in different browsers

### Colors not showing
- Verify hex color format
- Check array length
- Test with default colors

## 💡 Pro Tips

### 1. Match Brand Colors
```jsx
// Use your brand colors
colors={["#YOUR_PRIMARY", "#YOUR_SECONDARY", "#YOUR_ACCENT"]}
```

### 2. Seasonal Themes
```jsx
// Spring
colors={["#10B981", "#F59E0B", "#EC4899"]}

// Summer
colors={["#F59E0B", "#EF4444", "#FBBF24"]}

// Autumn
colors={["#EA580C", "#DC2626", "#B91C1C"]}

// Winter
colors={["#3B82F6", "#6366F1", "#8B5CF6"]}
```

### 3. Mood-Based
```jsx
// Calm
colors={["#A78BFA", "#C084FC", "#E879F9"]}
viscous={50}

// Energetic
colors={["#EF4444", "#F59E0B", "#FBBF24"]}
viscous={15}

// Professional
colors={["#6366F1", "#8B5CF6", "#A855F7"]}
viscous={35}
```

### 4. Test Different Settings
```jsx
// Experiment with values
mouseForce={10-30}
viscous={15-50}
cursorSize={50-150}
```

## 🔄 Switching Backgrounds

### From Liquid Ether to Background Studio
```jsx
// Before
import LiquidEther from './backgrounds/LiquidEther';
<LiquidEther />

// After
import BackgroundStudio from './backgrounds/BackgroundStudio';
<BackgroundStudio colors={["#6227FF", "#FF27FF", "#B407CF"]} />
```

### From Particle to Background Studio
```jsx
// Remove ParticleBackground from App.jsx
// Add BackgroundStudio to Hero.jsx
```

## 📚 Resources

- [React Bits Background Studio](https://reactbits.dev/backgrounds/liquid-ether)
- [Canvas API](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API)
- [Color Picker](https://htmlcolorcodes.com/)

## 🎉 Best Practices

1. **Choose colors wisely** - Match your brand
2. **Test performance** - Monitor FPS
3. **Adjust for mobile** - Lower settings
4. **Respect motion preferences** - Accessibility
5. **Keep it subtle** - Don't distract from content

---

Enjoy your interactive Background Studio! 🎨✨
