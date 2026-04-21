# 🌊 Liquid Ether Background Guide

Liquid Ether adalah animated gradient background yang terinspirasi dari React Bits, memberikan efek liquid/fluid yang smooth dan aesthetic untuk Hero section.

## 🎨 Apa itu Liquid Ether?

Liquid Ether adalah animated background dengan karakteristik:
- Gradient blobs yang bergerak organik
- Efek blur untuk smooth liquid appearance
- Animasi yang smooth dan tidak mengganggu
- Responsive dan performance-optimized
- Dark mode support

## 📦 Dua Versi Tersedia

### 1. Canvas Version (LiquidEther.jsx)
**Lokasi:** `src/components/backgrounds/LiquidEther.jsx`

**Features:**
- ✅ Canvas-based rendering
- ✅ Smooth organic animations
- ✅ Dynamic blob shapes
- ✅ High quality visual
- ✅ More control over animation

**Pros:**
- Lebih smooth dan organic
- Lebih banyak kontrol
- Visual lebih menarik

**Cons:**
- Sedikit lebih berat
- Perlu canvas support

**Best for:** Desktop, modern browsers, high-end devices

### 2. CSS Version (LiquidEtherSimple.jsx)
**Lokasi:** `src/components/backgrounds/LiquidEtherSimple.jsx`

**Features:**
- ✅ Pure CSS animations
- ✅ Lightweight
- ✅ Better performance
- ✅ No JavaScript overhead
- ✅ Easier to customize

**Pros:**
- Lebih ringan
- Better performance
- Easier to customize
- No canvas needed

**Cons:**
- Kurang organic
- Limited animation control

**Best for:** Mobile, low-end devices, better performance

## 🚀 Cara Menggunakan

### Canvas Version (Current)
```jsx
import LiquidEther from './backgrounds/LiquidEther';

function Hero() {
  return (
    <section className="hero">
      <LiquidEther />
      <div className="hero-content">
        {/* Your content */}
      </div>
    </section>
  );
}
```

### CSS Version (Alternative)
```jsx
import LiquidEtherSimple from './backgrounds/LiquidEtherSimple';

function Hero() {
  return (
    <section className="hero">
      <LiquidEtherSimple />
      <div className="hero-content">
        {/* Your content */}
      </div>
    </section>
  );
}
```

## 🎨 Customization

### Mengubah Warna (Canvas Version)

Edit `LiquidEther.jsx`:
```javascript
const colors = [
  { r: 170, g: 59, b: 255 },   // Purple
  { r: 192, g: 132, b: 252 },  // Light Purple
  { r: 147, g: 51, b: 234 },   // Dark Purple
  { r: 168, g: 85, b: 247 }    // Medium Purple
];
```

Contoh warna lain:
```javascript
// Blue theme
const colors = [
  { r: 59, g: 130, b: 246 },   // Blue
  { r: 96, g: 165, b: 250 },   // Light Blue
  { r: 37, g: 99, b: 235 },    // Dark Blue
  { r: 147, g: 197, b: 253 }   // Sky Blue
];

// Green theme
const colors = [
  { r: 16, g: 185, b: 129 },   // Green
  { r: 52, g: 211, b: 153 },   // Light Green
  { r: 5, g: 150, b: 105 },    // Dark Green
  { r: 110, g: 231, b: 183 }   // Mint Green
];
```

### Mengubah Warna (CSS Version)

Edit `src/App.css`:
```css
.blob-1 {
  background: radial-gradient(circle, rgba(YOUR_COLOR) 0%, rgba(YOUR_COLOR, 0) 70%);
}
```

### Mengubah Kecepatan Animasi

Canvas Version - Edit `LiquidEther.jsx`:
```javascript
time += 0.01; // Increase for faster, decrease for slower
```

CSS Version - Edit `src/App.css`:
```css
.blob-1 {
  animation-duration: 20s; /* Change duration */
}
```

### Mengubah Jumlah Blobs

Canvas Version - Edit array `blobs` di `LiquidEther.jsx`
CSS Version - Add/remove `.blob-X` divs di `LiquidEtherSimple.jsx`

### Mengubah Opacity

Edit di component:
```jsx
<canvas
  style={{
    opacity: 0.6 // Change this value (0-1)
  }}
/>
```

Atau di CSS:
```css
.liquid-ether-canvas {
  opacity: 0.6; /* Change this */
}
```

## 📱 Responsive Behavior

### Desktop (> 768px)
- Full canvas animation
- Opacity: 0.6
- All blobs visible
- Smooth 60fps animation

### Mobile (≤ 768px)
- Reduced opacity: 0.4
- Smaller blur radius
- Fewer blobs (CSS version)
- Optimized performance

### Reduced Motion
- Animation disabled
- Static gradient fallback
- Respects user preferences

## ⚡ Performance Tips

### 1. Switch to CSS Version
Jika performance jadi issue, gunakan CSS version:
```jsx
// Change from
import LiquidEther from './backgrounds/LiquidEther';

// To
import LiquidEtherSimple from './backgrounds/LiquidEtherSimple';
```

### 2. Reduce Blob Count
Canvas version - kurangi jumlah blobs di array
CSS version - hapus beberapa `.blob-X` divs

### 3. Adjust Blur
Reduce blur radius untuk better performance:
```javascript
ctx.filter = 'blur(30px)'; // Instead of 40px
```

### 4. Lower Opacity
```css
.liquid-ether-canvas {
  opacity: 0.4; /* Lower = less visible = better performance */
}
```

### 5. Disable on Mobile
```jsx
function Hero() {
  const isMobile = window.innerWidth <= 768;
  
  return (
    <section className="hero">
      {!isMobile && <LiquidEther />}
      {/* content */}
    </section>
  );
}
```

## 🎯 Best Practices

### 1. Z-Index Management
```css
.hero {
  position: relative;
  isolation: isolate; /* Create stacking context */
}

.liquid-ether-canvas {
  z-index: 0; /* Background */
}

.hero-content {
  z-index: 2; /* Content on top */
}
```

### 2. Text Readability
```css
.hero-title {
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}
```

### 3. Gradient Overlay
```css
.hero::before {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(circle, transparent 0%, var(--bg) 100%);
  z-index: 1;
}
```

## 🐛 Troubleshooting

### Background tidak terlihat
- Check z-index hierarchy
- Verify canvas is rendering
- Check opacity value
- Ensure hero has position: relative

### Performance issues
- Switch to CSS version
- Reduce blob count
- Lower blur radius
- Disable on mobile

### Warna tidak sesuai
- Check color values (0-255 range)
- Verify gradient stops
- Test in light/dark mode

### Animation terlalu cepat/lambat
- Adjust time increment
- Change animation duration
- Modify easing functions

## 🎨 Color Schemes

### Purple (Current)
```javascript
{ r: 170, g: 59, b: 255 }   // #aa3bff
{ r: 192, g: 132, b: 252 }  // #c084fc
```

### Blue Ocean
```javascript
{ r: 59, g: 130, b: 246 }   // #3b82f6
{ r: 14, g: 165, b: 233 }   // #0ea5e9
```

### Sunset
```javascript
{ r: 251, g: 146, b: 60 }   // #fb923c
{ r: 249, g: 115, b: 22 }   // #f97316
```

### Aurora
```javascript
{ r: 16, g: 185, b: 129 }   // #10b981
{ r: 59, g: 130, b: 246 }   // #3b82f6
```

## 📚 Resources

- [React Bits](https://reactbits.dev/backgrounds/liquid-ether) - Original inspiration
- [Canvas API](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API) - Canvas documentation
- [CSS Animations](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Animations) - CSS animation guide

## 💡 Tips

1. **Test di berbagai devices** - Performance varies
2. **Use CSS version untuk production** - Better performance
3. **Customize colors** - Match your brand
4. **Monitor performance** - Use DevTools
5. **Respect reduced motion** - Accessibility first

---

Enjoy your beautiful Liquid Ether background! 🌊✨
