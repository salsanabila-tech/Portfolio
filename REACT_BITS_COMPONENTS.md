# 🎨 React Bits Inspired Components

Portfolio ini menggunakan komponen-komponen yang terinspirasi dari React Bits untuk memberikan pengalaman visual yang menarik dan interaktif.

## 📦 Komponen yang Tersedia

### 1. Bento Grid
Layout grid modern untuk menampilkan features atau highlights.

**Lokasi:** `src/components/ui/BentoGrid.jsx`

**Features:**
- Grid layout dengan span yang berbeda
- Gradient top border
- Hover effects dengan lift animation
- Icon animations
- Responsive design

**Customization:**
```jsx
const features = [
  {
    title: 'Feature Title',
    description: 'Feature description',
    icon: '⚡',
    span: 'col-span-2', // atau 'col-span-1'
    gradient: 'from-purple-500 to-pink-500'
  }
];
```

### 2. Marquee Logos
Infinite scrolling horizontal untuk menampilkan tech stack atau logos.

**Lokasi:** `src/components/ui/MarqueeLogos.jsx`

**Features:**
- Infinite loop animation
- Hover pause effect
- Gradient fade di edges
- Smooth scrolling

**Customization:**
```jsx
const technologies = [
  { name: 'React', icon: '⚛️' },
  { name: 'JavaScript', icon: '🟨' }
];
```

### 3. Stats Section
Animated counters untuk menampilkan achievements atau statistics.

**Lokasi:** `src/components/ui/StatsSection.jsx`

**Features:**
- Animated counting effect
- Intersection Observer trigger
- Gradient numbers
- Hover effects

**Props untuk AnimatedCounter:**
- `end` (number): Target number
- `duration` (number): Animation duration in ms
- `suffix` (string): Text after number (e.g., '+', '%')
- `prefix` (string): Text before number

**Contoh:**
```jsx
<AnimatedCounter end={100} suffix="+" duration={2000} />
```

### 4. Timeline
Interactive timeline untuk experience atau education.

**Lokasi:** `src/components/ui/Timeline.jsx`

**Features:**
- Vertical timeline dengan center line
- Alternating left/right layout
- Animated dots
- Hover scale effect
- Responsive (single column di mobile)

**Customization:**
```jsx
const experiences = [
  {
    year: '2024',
    title: 'Job Title',
    company: 'Company Name',
    description: 'Description',
    icon: '💼'
  }
];
```

### 5. Floating Dock
macOS-style navigation dock yang floating di bottom.

**Lokasi:** `src/components/ui/FloatingDock.jsx`

**Features:**
- Magnetic hover effect
- Scale animation
- Tooltip labels
- Smooth navigation
- Desktop only (hidden di mobile)

**Customization:**
```jsx
const dockItems = [
  { icon: '🏠', label: 'Home', href: '#' },
  { icon: '👤', label: 'About', href: '#about' }
];
```

### 6. Shiny Button
Button dengan animated shine effect.

**Lokasi:** `src/components/ui/ShinyButton.jsx`

**Features:**
- Shine animation on hover
- Gradient background
- Lift effect
- Customizable

**Contoh:**
```jsx
<ShinyButton onClick={handleClick}>
  Click Me
</ShinyButton>
```

### 7. Glowing Card
Card dengan mouse-follow glow effect.

**Lokasi:** `src/components/ui/GlowingCard.jsx`

**Features:**
- Mouse position tracking
- Radial gradient glow
- Smooth transitions

**Contoh:**
```jsx
<GlowingCard>
  <YourContent />
</GlowingCard>
```

### 8. Text Reveal
Character-by-character text reveal animation.

**Lokasi:** `src/components/ui/TextReveal.jsx`

**Features:**
- Intersection Observer trigger
- Stagger character animation
- Customizable delay

**Contoh:**
```jsx
<TextReveal text="Hello World" />
```

### 9. Gradient Border
Animated gradient border wrapper.

**Lokasi:** `src/components/ui/GradientBorder.jsx`

**Features:**
- Animated gradient
- Customizable colors
- Smooth animation

**Contoh:**
```jsx
<GradientBorder>
  <YourContent />
</GradientBorder>
```

## 🎨 Styling

Semua styling untuk komponen React Bits ada di `src/App.css` dalam section:
```css
/* ============================================
   REACT BITS INSPIRED COMPONENTS
   ============================================ */
```

## 🎯 Best Practices

### Performance
1. **Intersection Observer**: Semua animasi menggunakan IO untuk trigger hanya saat visible
2. **CSS Animations**: Prefer CSS animations over JS untuk performa
3. **Conditional Rendering**: Hide complex components di mobile jika perlu

### Accessibility
1. **Reduced Motion**: Respect `prefers-reduced-motion`
2. **Keyboard Navigation**: Semua interactive elements accessible via keyboard
3. **ARIA Labels**: Proper labels untuk screen readers

### Customization
1. **CSS Variables**: Gunakan CSS variables untuk theming
2. **Props**: Semua komponen accept props untuk customization
3. **Modular**: Easy to add/remove components

## 📱 Responsive Behavior

### Desktop (> 768px)
- Full animations
- Floating Dock visible
- Multi-column layouts
- Mouse follower active

### Mobile (≤ 768px)
- Simplified animations
- Floating Dock hidden
- Single column layouts
- Touch-optimized

## 🔧 Customization Guide

### Mengubah Warna
Edit CSS variables di `src/index.css`:
```css
:root {
  --accent: #aa3bff;
  --accent-bg: rgba(170, 59, 255, 0.1);
  --accent-border: rgba(170, 59, 255, 0.5);
}
```

### Mengubah Timing
Edit animation duration di CSS:
```css
.marquee-content {
  animation: marquee 30s linear infinite; /* Change 30s */
}
```

### Menambah/Mengurangi Items
Edit array di masing-masing component:
```jsx
// BentoGrid.jsx
const features = [...]; // Add/remove items

// MarqueeLogos.jsx
const technologies = [...]; // Add/remove items

// Timeline.jsx
const experiences = [...]; // Add/remove items
```

## 🎓 Learning Resources

Komponen-komponen ini terinspirasi dari:
- [React Bits](https://reactbits.dev) - Original library
- [Framer Motion](https://www.framer.com/motion/) - Animation patterns
- [Aceternity UI](https://ui.aceternity.com/) - Modern components
- [Magic UI](https://magicui.design/) - Animated components

## 💡 Tips

1. **Start Simple**: Mulai dengan beberapa komponen, tambahkan gradually
2. **Test Performance**: Monitor performance di berbagai devices
3. **User Feedback**: Animasi harus enhance, bukan distract
4. **Consistency**: Gunakan timing dan easing yang konsisten
5. **Accessibility First**: Selalu test dengan keyboard dan screen readers

## 🐛 Troubleshooting

### Animasi tidak smooth
- Check browser hardware acceleration
- Reduce particle count di ParticleBackground
- Simplify animations di mobile

### Layout issues
- Check responsive breakpoints
- Verify grid/flex properties
- Test di berbagai screen sizes

### Performance issues
- Disable ParticleBackground
- Reduce animation complexity
- Use `will-change` CSS property sparingly

---

Enjoy building with React Bits inspired components! 🚀
