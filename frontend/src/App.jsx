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
  const [isCmdOpen, setIsCmdOpen] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', 'dark');
  }, []);

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-platinum)]">
      <Navbar onOpenCommandPalette={() => setIsCmdOpen(true)} />

      <CommandPalette open={isCmdOpen} onOpenChange={setIsCmdOpen} />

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
