# 🎨 Animation Guide

Portfolio ini menggunakan berbagai animasi modern yang terinspirasi dari React Bits dan library animasi populer lainnya.

## 📦 Komponen Animasi

### 1. FadeIn
Fade in element dengan direction control.

**Props:**
- `delay` (number): Delay sebelum animasi dimulai (ms)
- `direction` (string): 'up', 'down', 'left', 'right'
- `className` (string): Custom CSS class

**Contoh:**
```jsx
<FadeIn delay={200} direction="up">
  <div>Your content</div>
</FadeIn>
```

### 2. SlideIn
Slide in element dari berbagai arah dengan smooth transition.

**Props:**
- `delay` (number): Delay sebelum animasi dimulai (ms)
- `direction` (string): 'left', 'right', 'up', 'down'
- `className` (string): Custom CSS class

**Contoh:**
```jsx
<SlideIn delay={100} direction="left">
  <div>Your content</div>
</SlideIn>
```

### 3. ScaleIn
Scale up element dengan bounce effect.

**Props:**
- `delay` (number): Delay sebelum animasi dimulai (ms)
- `className` (string): Custom CSS class

**Contoh:**
```jsx
<ScaleIn delay={300}>
  <div>Your content</div>
</ScaleIn>
```

### 4. StaggerContainer
Animate multiple children dengan stagger effect.

**Props:**
- `staggerDelay` (number): Delay antar child (ms), default: 100
- `direction` (string): Direction untuk FadeIn, default: 'up'

**Contoh:**
```jsx
<StaggerContainer staggerDelay={150}>
  <div>Item 1</div>
  <div>Item 2</div>
  <div>Item 3</div>
</StaggerContainer>
```

### 5. TypeWriter
Typing effect dengan auto-delete dan loop.

**Props:**
- `texts` (array): Array of strings to type
- `speed` (number): Typing speed (ms), default: 100
- `deleteSpeed` (number): Delete speed (ms), default: 50
- `pauseTime` (number): Pause before delete (ms), default: 2000

**Contoh:**
```jsx
<TypeWriter 
  texts={['Developer', 'Designer', 'Creator']}
  speed={100}
  deleteSpeed={50}
  pauseTime={2000}
/>
```

### 6. ParticleBackground
Animated particle network background dengan koneksi antar partikel.

**Features:**
- Auto-responsive canvas
- Particle movement
- Dynamic connections
- Performance optimized

**Contoh:**
```jsx
<ParticleBackground />
```

### 7. MouseFollower
Custom cursor follower dengan smooth animation.

**Features:**
- Smooth following
- Hover state changes
- Hidden on mobile
- Mix-blend-mode effect

**Contoh:**
```jsx
<MouseFollower />
```

### 8. ScrollProgress
Progress bar yang menunjukkan scroll position.

**Features:**
- Fixed position at top
- Gradient animation
- Smooth transition

**Contoh:**
```jsx
<ScrollProgress />
```

## 🎯 CSS Animations

### Keyframe Animations:
- `pulse` - Subtle scale pulse
- `blink` - Opacity blink
- `float` - Floating movement
- `spin` - Rotation
- `shimmer` - Shimmer effect
- `gradient-shift` - Gradient position shift
- `bounce-subtle` - Subtle bounce
- `glow` - Glow effect
- `fadeInUp` - Fade in from bottom
- `slideUp` - Slide up
- `blink-cursor` - Cursor blink
- `bounce-arrow` - Arrow bounce

### Hover Effects:
- Card shimmer on hover
- Magnetic effect for links
- Scale and lift on hover
- Border color transitions
- Icon rotation and scale
- Image zoom with overlay

## ⚡ Performance Tips

1. **Intersection Observer**: Semua scroll-triggered animations menggunakan Intersection Observer untuk performa optimal
2. **CSS Transforms**: Menggunakan transform dan opacity untuk hardware acceleration
3. **Reduced Motion**: Respect `prefers-reduced-motion` untuk accessibility
4. **Conditional Rendering**: Particle background dan mouse follower hidden di mobile
5. **RequestAnimationFrame**: Canvas animations menggunakan RAF untuk smooth 60fps

## 🎨 Customization

### Mengubah Timing:
```jsx
// Delay lebih lama
<FadeIn delay={500}>

// Stagger lebih cepat
<StaggerContainer staggerDelay={50}>
```

### Mengubah Direction:
```jsx
// Dari kanan
<SlideIn direction="right">

// Dari bawah
<FadeIn direction="down">
```

### Disable Animasi:
Untuk disable particle background atau mouse follower, hapus dari App.jsx:
```jsx
// Remove these lines
<ParticleBackground />
<MouseFollower />
```

## 🔧 Troubleshooting

### Animasi tidak muncul:
- Check apakah element dalam viewport
- Verify Intersection Observer support
- Check console untuk errors

### Performance issues:
- Disable ParticleBackground di low-end devices
- Reduce stagger delay
- Limit number of animated elements

### Mobile issues:
- Mouse follower otomatis hidden
- Floating cards hidden di mobile
- Reduced animation complexity

## 📚 Resources

Animasi terinspirasi dari:
- React Bits (https://react-bits.dev)
- Framer Motion patterns
- GSAP ScrollTrigger
- CSS Animation best practices

## 🎓 Best Practices

1. **Use sparingly**: Jangan overuse animasi
2. **Meaningful motion**: Animasi harus punya purpose
3. **Performance first**: Test di berbagai devices
4. **Accessibility**: Respect user preferences
5. **Consistent timing**: Gunakan timing yang konsisten
6. **Progressive enhancement**: Website tetap functional tanpa animasi

---

Happy animating! 🚀
