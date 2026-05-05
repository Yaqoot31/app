import { useEffect, useRef } from 'react';
import initCodeRain from '@/lib/codeRain';
import Navigation from '@/sections/Navigation';
import Hero from '@/sections/Hero';
import Overview from '@/sections/Overview';
import CoreInsights from '@/sections/CoreInsights';
import PaperSections from '@/sections/PaperSections';
import AlfaOS from '@/sections/AlfaOS';
import NeuralVisual from '@/sections/NeuralVisual';
import DesignConcept from '@/sections/DesignConcept';
import Contact from '@/sections/Contact';
import Footer from '@/sections/Footer';
import CustomCursor from '@/sections/CustomCursor';

export default function App() {
  const codeRainContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!codeRainContainerRef.current) return;
    const cleanup = initCodeRain(codeRainContainerRef.current);
    return cleanup;
  }, []);

  return (
    <div ref={codeRainContainerRef} style={{ position: 'relative' }}>
      <CustomCursor />
      <Navigation />
      <Hero />
      <Overview />
      <CoreInsights />
      <PaperSections />
      <AlfaOS />
      <NeuralVisual />
      <DesignConcept />
      <Contact />
      <Footer />
    </div>
  );
}
