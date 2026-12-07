import { useState } from 'react';
import { ArrowUpRight, Command, Menu, Moon, Sun, X } from 'lucide-react';

const navLinks = [
  { label: 'Work', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Stack', href: '#about' },
  { label: 'Writing', href: '#articles' },
  { label: 'Contact', href: '#contact-section' },
];

const Navbar = ({ isDarkMode, onToggleTheme, onOpenCommandPalette }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-40 h-16 border-b border-[var(--border-hairline)] backdrop-blur-md transition-colors duration-200"
      style={{ backgroundColor: 'var(--bg-nav)' }}
    >
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between px-6">
        {/* Left: Monogram & Name */}
        <a
          href="#home"
          className="flex items-center gap-2.5 text-[var(--text-platinum)] no-underline group"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-[6px] border border-[var(--border-strong)] bg-[var(--bg-surface)] font-['Geist_Mono'] text-[11px] font-semibold tracking-wider text-[var(--text-titanium)] transition-colors group-hover:border-[var(--text-titanium)]">
            KN
          </span>
          <span className="text-sm font-medium tracking-[-0.02em]">
            Kasun Nadeera
          </span>
        </a>

        {/* Center: Minimal Navigation Links */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Primary navigation">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[13.5px] font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--text-platinum)] no-underline"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right: Command Palette, Theme Toggle, Liquid Platinum Resume CTA */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenCommandPalette}
            className="hidden sm:inline-flex items-center gap-2 rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-xs text-[var(--text-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-platinum)] cursor-pointer"
            aria-label="Open command palette"
          >
            <Command size={13} strokeWidth={1.5} />
            <span className="font-['Geist_Mono'] text-[11px]">K</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex h-8 w-8 items-center justify-center rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-platinum)] cursor-pointer"
            aria-label="Toggle color theme"
          >
            {isDarkMode ? <Sun size={15} strokeWidth={1.5} /> : <Moon size={15} strokeWidth={1.5} />}
          </button>

          <a
            href="/Kasun_Nadeera_Software_Engineer_CV.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1 rounded-[6px] px-3 py-1.5 text-[13px] font-semibold tracking-[-0.01em] transition-opacity hover:opacity-90 no-underline"
            style={{
              backgroundColor: 'var(--btn-primary-bg)',
              color: 'var(--btn-primary-fg)',
            }}
          >
            <span>Resume</span>
            <ArrowUpRight size={14} strokeWidth={1.75} />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex md:hidden h-8 w-8 items-center justify-center rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-platinum)] cursor-pointer"
            aria-label="Toggle mobile menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={16} strokeWidth={1.5} /> : <Menu size={16} strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileOpen && (
        <div
          className="md:hidden border-b border-[var(--border-hairline)] px-6 py-4"
          style={{ backgroundColor: 'var(--bg-surface)' }}
        >
          <div className="flex flex-col gap-3">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-1 text-sm font-medium text-[var(--text-muted)] hover:text-[var(--text-platinum)] no-underline"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-2 flex items-center gap-2.5 pt-3 border-t border-[var(--border-hairline)]">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenCommandPalette();
                }}
                className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-2 text-xs text-[var(--text-muted)] cursor-pointer"
              >
                <Command size={13} strokeWidth={1.5} />
                <span>Command Menu</span>
              </button>
              <a
                href="/Kasun_Nadeera_Software_Engineer_CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="flex-1 inline-flex items-center justify-center gap-1 rounded-[6px] px-3 py-2 text-xs font-semibold no-underline"
                style={{
                  backgroundColor: 'var(--btn-primary-bg)',
                  color: 'var(--btn-primary-fg)',
                }}
              >
                <span>Resume</span>
                <ArrowUpRight size={13} strokeWidth={1.75} />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
