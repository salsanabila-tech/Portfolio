import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ParticleBackground from './components/animations/ParticleBackground';
import ScrollToTop from './components/ScrollToTop';
import BentoGrid from './components/ui/BentoGrid';
import MarqueeLogos from './components/ui/MarqueeLogos';
import StatsSection from './components/ui/StatsSection';
import Timeline from './components/ui/Timeline';
import './App.css';

function App() {
  return (
    <div className="app">
      <ScrollToTop />
      <Navbar />
      <main className="main-content">
        <Hero />
        <MarqueeLogos />
        <About />
        <BentoGrid />
        <Skills />
        <StatsSection />
        <Projects />
        <Timeline />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;