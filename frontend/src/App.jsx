import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import CommandPalette from './components/CommandPalette';
import Hero from './components/Hero';
import BentoAboutStack from './components/BentoAboutStack';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Articles from './components/Articles';
import Gallery from './components/Gallery';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';

function App() {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    return localStorage.getItem('theme') !== 'light';
  });
  const [isCmdOpen, setIsCmdOpen] = useState(false);

  useEffect(() => {
    const themeValue = isDarkMode ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', themeValue);
    localStorage.setItem('theme', themeValue);
  }, [isDarkMode]);

  const toggleTheme = () => setIsDarkMode((prev) => !prev);

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-platinum)]">
      <Navbar
        isDarkMode={isDarkMode}
        onToggleTheme={toggleTheme}
        onOpenCommandPalette={() => setIsCmdOpen(true)}
      />

      <CommandPalette
        open={isCmdOpen}
        onOpenChange={setIsCmdOpen}
        isDarkMode={isDarkMode}
        onToggleTheme={toggleTheme}
      />

      <main>
        <Hero />
        <BentoAboutStack />
        <Experience />
        <Projects />
        <Articles />
        <Gallery />
        <ContactForm />
      </main>

      <Footer />
      <BackToTop />
    </div>
  );
}

export default App;
