# ✨ Text Animation Guide

Komponen AnimatedText menyediakan berbagai animasi text yang keren untuk membuat teks Anda lebih menarik dan engaging.

## 🎨 Available Animations

### 1. Wave Animation (Default)
Character muncul dengan efek wave/gelombang dari bawah ke atas.

```jsx
<AnimatedText text="Hi, I'm " type="wave" delay={300} />
```

**Best for:** Greetings, introductions, headings

### 2. Bounce Animation
Character muncul dengan efek bounce yang playful.

```jsx
<AnimatedText text="Salsa Nabila" type="bounce" delay={800} />
```

**Best for:** Names, important words, call-to-actions

### 3. Glitch Animation
Efek glitch cyberpunk dengan color shift.

```jsx
<AnimatedText text="Developer" type="glitch" delay={500} />
```

**Best for:** Tech-themed content, modern designs

### 4. Gradient Animation
Text dengan gradient yang bergerak.

```jsx
<AnimatedText text="Creative" type="gradient" delay={400} />
```

**Best for:** Highlights, special words, branding

### 5. Flip Animation
Character flip 3D dari samping.

```jsx
<AnimatedText text="Portfolio" type="flip" delay={600} />
```

**Best for:** Dramatic reveals, section titles

### 6. Slide Animation
Character slide dari kiri dengan rotasi.

```jsx
<AnimatedText text="Welcome" type="slide" delay={200} />
```

**Best for:** Smooth introductions, subtle animations

## 📦 Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `text` | string | required | Text yang akan dianimasi |
| `type` | string | 'wave' | Tipe animasi: 'wave', 'bounce', 'glitch', 'gradient', 'flip', 'slide' |
| `delay` | number | 0 | Delay sebelum animasi dimulai (ms) |

## 🚀 Usage Examples

### Basic Usage
```jsx
import AnimatedText from './animations/AnimatedText';

function MyComponent() {
  return (
    <h1>
      <AnimatedText text="Hello World" type="wave" />
    </h1>
  );
}
```

### Multiple Animations
```jsx
<h1>
  <AnimatedText text="Hi, I'm " type="wave" delay={300} />
  <span className="gradient-text">
    <AnimatedText text="Salsa Nabila" type="bounce" delay={800} />
  </span>
</h1>
```

### With Gradient Text
```jsx
<h1>
  <AnimatedText text="Welcome to " type="slide" />
  <span className="gradient-text">
    <AnimatedText text="My Portfolio" type="gradient" delay={500} />
  </span>
</h1>
```

### Sequential Animations
```jsx
<div>
  <AnimatedText text="First Line" type="wave" delay={0} />
  <br />
  <AnimatedText text="Second Line" type="bounce" delay={1000} />
  <br />
  <AnimatedText text="Third Line" type="flip" delay={2000} />
</div>
```

## 🎨 Customization

### Change Animation Speed
Edit `src/App.css`:

```css
/* Wave Animation - Make it faster */
@keyframes wave {
  0% {
    opacity: 0;
    transform: translateY(20px);
  }
  50% {
    transform: translateY(-10px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Change duration in component */
.animated-char.wave {
  animation: wave 0.4s ease forwards; /* Change from 0.6s to 0.4s */
}
```

### Change Colors
```css
/* Glitch colors */
.animated-text-glitch.active::before {
  color: #ff00ff; /* Change magenta */
}

.animated-text-glitch.active::after {
  color: #00ffff; /* Change cyan */
}

/* Gradient colors */
.animated-text-gradient {
  background: linear-gradient(90deg, #your-color-1, #your-color-2);
}
```

### Adjust Character Delay
```jsx
// In AnimatedText.jsx
const renderWaveAnimation = () => {
  return text.split('').map((char, index) => (
    <span
      style={{
        animationDelay: isVisible ? `${index * 0.05}s` : '0s', // Change 0.05 to adjust
      }}
    >
      {char}
    </span>
  ));
};
```

## 🎯 Animation Combinations

### Hero Title (Current)
```jsx
<h1 className="hero-title">
  <AnimatedText text="Hi, I'm " type="wave" delay={300} />
  <span className="gradient-text">
    <AnimatedText text="Salsa Nabila" type="bounce" delay={800} />
  </span>
</h1>
```

### Alternative 1: Glitch + Gradient
```jsx
<h1 className="hero-title">
  <AnimatedText text="Hi, I'm " type="glitch" delay={200} />
  <span className="gradient-text">
    <AnimatedText text="Salsa Nabila" type="gradient" delay={700} />
  </span>
</h1>
```

### Alternative 2: Slide + Flip
```jsx
<h1 className="hero-title">
  <AnimatedText text="Hi, I'm " type="slide" delay={100} />
  <span className="gradient-text">
    <AnimatedText text="Salsa Nabila" type="flip" delay={600} />
  </span>
</h1>
```

### Alternative 3: All Wave
```jsx
<h1 className="hero-title">
  <AnimatedText text="Hi, I'm " type="wave" delay={200} />
  <span className="gradient-text">
    <AnimatedText text="Salsa Nabila" type="wave" delay={600} />
  </span>
</h1>
```

## 📱 Responsive Behavior

Animations automatically adjust for mobile:
- Faster animations on mobile
- Reduced motion support
- Optimized performance

## ♿ Accessibility

The component respects `prefers-reduced-motion`:

```css
@media (prefers-reduced-motion: reduce) {
  .animated-char {
    animation: none !important;
    opacity: 1 !important;
    transform: none !important;
  }
}
```

## 🎨 Additional Animation Types

You can add more animation types by editing `AnimatedText.jsx`:

### Example: Add Rotate Animation
```jsx
// In AnimatedText.jsx
const renderRotateAnimation = () => {
  return text.split('').map((char, index) => (
    <span
      key={index}
      className="animated-char rotate"
      style={{
        animationDelay: isVisible ? `${index * 0.07}s` : '0s',
        opacity: isVisible ? 1 : 0
      }}
    >
      {char === ' ' ? '\u00A0' : char}
    </span>
  ));
};

// Add to animations object
const animations = {
  wave: renderWaveAnimation,
  bounce: renderBounceAnimation,
  rotate: renderRotateAnimation, // Add this
  // ... other animations
};
```

### Add CSS for Rotate
```css
.animated-char.rotate {
  display: inline-block;
  animation: rotate 0.8s ease forwards;
  opacity: 0;
}

@keyframes rotate {
  0% {
    opacity: 0;
    transform: rotate(-180deg) scale(0);
  }
  100% {
    opacity: 1;
    transform: rotate(0) scale(1);
  }
}
```

## 💡 Pro Tips

### 1. Timing is Everything
```jsx
// Good timing
<AnimatedText text="Hi, I'm " type="wave" delay={300} />
<AnimatedText text="Name" type="bounce" delay={800} /> // 500ms after first

// Too fast
<AnimatedText text="Hi, I'm " type="wave" delay={0} />
<AnimatedText text="Name" type="bounce" delay={100} /> // Only 100ms gap
```

### 2. Match Animation to Content
- **Wave**: Friendly, welcoming
- **Bounce**: Playful, energetic
- **Glitch**: Tech, modern
- **Gradient**: Premium, special
- **Flip**: Dramatic, bold
- **Slide**: Smooth, professional

### 3. Don't Overuse
```jsx
// Good - 2-3 animated elements
<h1>
  <AnimatedText text="Hi" type="wave" />
  <AnimatedText text="Name" type="bounce" />
</h1>

// Too much - everything animated
<div>
  <AnimatedText text="Every" type="wave" />
  <AnimatedText text="Single" type="bounce" />
  <AnimatedText text="Word" type="glitch" />
  <AnimatedText text="Is" type="gradient" />
  <AnimatedText text="Animated" type="flip" />
</div>
```

### 4. Test Performance
- Monitor FPS in DevTools
- Test on mobile devices
- Check with slow connections
- Verify reduced motion works

## 🐛 Troubleshooting

### Animation doesn't play
- Check `delay` prop
- Verify component is visible
- Check browser console for errors

### Animation too fast/slow
- Adjust `animationDelay` in render functions
- Change animation duration in CSS

### Characters overlap
- Add `display: inline-block` to parent
- Check spacing in CSS

### Glitch effect not working
- Verify `data-text` attribute
- Check pseudo-element CSS
- Test in different browsers

## 📚 Resources

- [CSS Animations](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Animations)
- [React Animation Best Practices](https://react.dev/learn/adding-interactivity)
- [Accessibility Guidelines](https://www.w3.org/WAI/WCAG21/Understanding/animation-from-interactions)

---

Enjoy your animated text! ✨
