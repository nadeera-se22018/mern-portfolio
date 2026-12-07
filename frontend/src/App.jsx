import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutMe from './components/AboutMe';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Gallery from './components/Gallery';
import Articles from './components/Articles';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import heroPhoto from './assets/MyNewProfessionalPhoto - Edited.png';
import aboutPhoto from './assets/about-photo.png';

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [fadeActive, setFadeActive] = useState(false);

  useEffect(() => {
    let isMounted = true;
    const imagesToPreload = [heroPhoto, aboutPhoto];

    const preloadPromises = imagesToPreload.map((src) => {
      return new Promise((resolve) => {
        const img = new Image();
        img.src = src;
        img.onload = () => resolve(src);
        img.onerror = () => resolve(src);
      });
    });

    const triggerFadeOut = () => {
      if (!isMounted) return;
      setFadeActive(true);
      setTimeout(() => {
        if (isMounted) {
          setIsLoading(false);
        }
      }, 500);
    };

    const timeoutId = setTimeout(() => {
      triggerFadeOut();
    }, 3000);

    Promise.all(preloadPromises).then(() => {
      clearTimeout(timeoutId);
      triggerFadeOut();
    });

    return () => {
      isMounted = false;
      clearTimeout(timeoutId);
    };
  }, []);

  useEffect(() => {
    if (isLoading) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isLoading]);

  return (
    <div className="portfolio-app" style={{ minHeight: '100vh' }}>
      {isLoading && (
        <div className={`preloader-overlay ${fadeActive ? 'fade-out' : ''}`}>
          <div className="preloader-content">
            <div className="spinner">
              <div className="spinner-circle"></div>
              <div className="spinner-circle-inner"></div>
            </div>
            <div className="loading-text">Loading</div>
          </div>
        </div>
      )}
      <Navbar />
      <main style={{ paddingTop: '80px' }}>
        <Hero />
        <AboutMe />
        <Experience />
        <Skills />
        <Projects />
        <Gallery />
        <Articles />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
}

export default App;
