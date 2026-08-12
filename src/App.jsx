import { useEffect } from 'react';
import { ScrollTrigger } from './gsapSetup';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ScrollExperience from './components/ScrollExperience';
import About from './components/About';
import GymExperience from './components/GymExperience';
import Founders from './components/Founders';
import Community from './components/Community';
import Gallery from './components/Gallery';
import InstagramCta from './components/InstagramCta';
import Reviews from './components/Reviews';
import Location from './components/Location';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  useEffect(() => {
    // Recalculate pinned/scroll-triggered sections after fonts and images
    // settle, so pin distances line up correctly on first load.
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    const t = setTimeout(refresh, 600);
    return () => {
      window.removeEventListener('load', refresh);
      clearTimeout(t);
    };
  }, []);

  return (
    <>
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <ScrollExperience />
        <About />
        <GymExperience />
        <Founders />
        <Community />
        <Gallery />
        <InstagramCta />
        <Reviews />
        <Location />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
