import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import AOS from 'aos';
import 'aos/dist/aos.css';
import LandingSection from './components/LandingSection';
import VideoSection from './components/VideoSection';
import MessageSection from './components/MessageSection';
import GallerySection from './components/GallerySection';
import EndingSection from './components/EndingSection';
import FloatingHearts from './components/FloatingHearts';
import MusicPlayer from './components/MusicPlayer';

function App() {
  const [currentSection, setCurrentSection] = useState(0);
  const sectionsRef = useRef([]);

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      offset: 100,
    });

    // Add scroll listener
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const windowHeight = window.innerHeight;
      
      sectionsRef.current.forEach((section, index) => {
        if (section) {
          const sectionTop = section.offsetTop;
          const sectionBottom = sectionTop + section.offsetHeight;
          
          if (scrollPosition >= sectionTop - windowHeight / 2 && 
              scrollPosition < sectionBottom - windowHeight / 2) {
            setCurrentSection(index);
          }
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (index) => {
    sectionsRef.current[index]?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="App">
      <MusicPlayer />
      <FloatingHearts />
      
      <div ref={el => sectionsRef.current[0] = el}>
        <LandingSection onNext={() => scrollToSection(1)} />
      </div>
      
      <div ref={el => sectionsRef.current[1] = el}>
        <VideoSection onNext={() => scrollToSection(2)} />
      </div>
      
      <div ref={el => sectionsRef.current[2] = el}>
        <MessageSection onNext={() => scrollToSection(3)} />
      </div>
      
      <div ref={el => sectionsRef.current[3] = el}>
        <GallerySection onNext={() => scrollToSection(4)} />
      </div>
      
      <div ref={el => sectionsRef.current[4] = el}>
        <EndingSection onReplay={() => scrollToSection(0)} />
      </div>
    </div>
  );
}

export default App;
