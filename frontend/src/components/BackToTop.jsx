import { useEffect, useState } from 'react';
import { AnimatePresence, motion as Motion } from 'motion/react';
import { ArrowUp } from 'lucide-react';

const BackToTop = () => {
  const [visible, setVisible] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 240);
    };

    const handleKeyDown = (e) => {
      const tag = document.activeElement?.tagName?.toLowerCase();
      const isEditing = tag === 'input' || tag === 'textarea' || document.activeElement?.isContentEditable;
      if (isEditing) return;

      if ((e.altKey && e.key === 'ArrowUp') || e.key === 'Home') {
        e.preventDefault();
        scrollToTop();
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <Motion.button
          type="button"
          onClick={scrollToTop}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          aria-label="Scroll back to top"
          title="Back to top (Home / Alt+↑)"
          className="fixed bottom-5 right-5 z-40 inline-flex h-10 w-10 items-center justify-center rounded-[8px] border border-[var(--border-strong)] bg-[var(--bg-surface)]/90 text-[var(--text-platinum)] backdrop-blur-md shadow-lg transition-colors hover:border-[var(--text-titanium)] hover:bg-[var(--bg-surface-elevated)] cursor-pointer sm:bottom-6 sm:right-6"
        >
          <ArrowUp size={16} strokeWidth={1.75} />
        </Motion.button>
      )}
    </AnimatePresence>
  );
};

export default BackToTop;
