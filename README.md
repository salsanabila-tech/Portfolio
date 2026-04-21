# Portfolio Website - Salsa Nabila

Portfolio website modern dan aesthetic yang dibangun dengan React (Vite) untuk menampilkan skills, projects, dan informasi kontak.

## ✨ Fitur

- **Responsive Design** - Tampil sempurna di desktop dan mobile
- **Modern UI/UX** - Desain clean dengan animasi smooth
- **Dark Mode Support** - Otomatis menyesuaikan dengan preferensi sistem
- **Dynamic Projects** - Mengambil data project dari API
- **Smooth Scrolling** - Navigasi yang halus antar section
- **Interactive Components** - Hover effects dan animasi yang engaging
- **Liquid Ether Background** - Animated gradient background di Hero section (React Bits inspired)
- **React Bits Inspired Components**:
  - 🎨 Bento Grid - Modern grid layout untuk features
  - 🎭 Marquee Logos - Infinite scrolling tech stack
  - 📊 Stats Section - Animated counters
  - 📅 Timeline - Interactive experience timeline
  - 🎯 Floating Dock - macOS-style navigation dock
  - ✨ Shiny Button - Animated button dengan shine effect
  - 🌟 Glowing Card - Card dengan mouse-follow glow
  - 🌊 Liquid Ether - Animated liquid gradient background
  - 📝 Text Reveal - Character-by-character reveal
  - 🎨 Gradient Border - Animated gradient borders
- **Advanced Animations**:
  - Particle background dengan koneksi antar partikel
  - Custom mouse follower cursor
  - Scroll progress indicator
  - TypeWriter effect untuk hero role
  - Fade in, Slide in, Scale in animations
  - Animated skill progress bars
  - Floating cards decoration
  - Scroll to top button
  - Stagger animations untuk grid items
  - Shimmer effects pada cards
  - Gradient animations
  - Magnetic hover effects

## 🎨 Sections

1. **Hero** - Intro dengan TypeWriter effect dan ShinyButton
2. **Marquee Logos** - Infinite scrolling tech stack
3. **About** - Deskripsi singkat dan minat
4. **Bento Grid** - Feature highlights dalam grid layout
5. **Skills** - Skill cards dengan animated progress bars
6. **Stats** - Animated counters untuk achievements
7. **Projects** - Grid layout projects dari API
8. **Timeline** - Experience dan education timeline
9. **Contact** - Social media links
10. **Footer** - Copyright info
11. **Floating Dock** - macOS-style quick navigation (desktop only)

## 🚀 Cara Menjalankan

1. Install dependencies:
```bash
npm install
```

2. Jalankan development server:
```bash
npm run dev
```

3. Pastikan backend API berjalan di `http://127.0.0.1:8000/api/projects`

4. Buka browser di `http://localhost:5173`

## 📦 Build untuk Production

```bash
npm run build
```

File hasil build akan ada di folder `dist/`

## 🛠️ Teknologi

- React 19
- Vite
- CSS3 (dengan CSS Variables untuk theming)
- Fetch API untuk data fetching

## 📝 Struktur Project

```
src/
├── components/
│   ├── animations/
│   │   ├── FadeIn.jsx
│   │   ├── SlideIn.jsx
│   │   ├── ScaleIn.jsx
│   │   ├── StaggerContainer.jsx
│   │   ├── TypeWriter.jsx
│   │   ├── ParticleBackground.jsx
│   │   ├── MouseFollower.jsx
│   │   └── ScrollProgress.jsx
│   ├── backgrounds/
│   │   ├── LiquidEther.jsx (Canvas version)
│   │   └── LiquidEtherSimple.jsx (CSS version)
│   ├── ui/
│   │   ├── BentoGrid.jsx
│   │   ├── MarqueeLogos.jsx
│   │   ├── StatsSection.jsx
│   │   ├── AnimatedCounter.jsx
│   │   ├── Timeline.jsx
│   │   ├── FloatingDock.jsx
│   │   ├── ShinyButton.jsx
│   │   ├── GlowingCard.jsx
│   │   ├── SpotlightCard.jsx
│   │   ├── TextReveal.jsx
│   │   └── GradientBorder.jsx
│   ├── Navbar.jsx
│   ├── Hero.jsx (with Liquid Ether)
│   ├── About.jsx
│   ├── Skills.jsx
│   ├── Projects.jsx
│   ├── Contact.jsx
│   ├── Footer.jsx
│   └── ScrollToTop.jsx
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

## 🎯 Customization

### Mengubah Informasi Personal

Edit file-file berikut:
- `src/components/Hero.jsx` - Nama dan role
- `src/components/About.jsx` - Deskripsi dan interests
- `src/components/Skills.jsx` - Daftar skills
- `src/components/Contact.jsx` - Social media links

### Mengubah Warna

Edit CSS variables di `src/index.css`:
```css
:root {
  --accent: #aa3bff;  /* Warna utama */
  --accent-bg: rgba(170, 59, 255, 0.1);
  --accent-border: rgba(170, 59, 255, 0.5);
}
```

## 📱 Responsive Breakpoints

- Desktop: > 768px
- Mobile: ≤ 768px

## 🌟 Tips

- Pastikan API backend sudah berjalan sebelum menjalankan frontend
- Gunakan gambar dengan ukuran optimal untuk performa terbaik
- Update social media links dengan URL yang sesuai
- Sesuaikan warna gradient dengan brand personal Anda
- Animasi particle background dapat di-disable untuk performa lebih baik di device low-end
- Custom cursor hanya muncul di desktop (hidden di mobile)
- Semua animasi respect `prefers-reduced-motion` untuk accessibility

## 🎨 Animasi yang Tersedia

### Komponen Animasi Reusable:
- **FadeIn** - Fade in dengan direction (up, down, left, right)
- **SlideIn** - Slide in dari berbagai arah
- **ScaleIn** - Scale up dengan bounce effect
- **StaggerContainer** - Stagger animation untuk multiple children
- **TypeWriter** - Typing effect dengan auto-delete
- **ParticleBackground** - Animated particle network
- **MouseFollower** - Custom cursor follower
- **ScrollProgress** - Progress bar saat scroll

### Cara Menggunakan Animasi:
```jsx
import FadeIn from './components/animations/FadeIn';

<FadeIn delay={200} direction="up">
  <YourComponent />
</FadeIn>
```

## 📄 License

Free to use for personal portfolio

---

Made with ❤️ by Salsa Nabila
