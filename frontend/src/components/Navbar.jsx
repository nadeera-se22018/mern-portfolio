import { useState } from 'react';
import {
  ArrowUpRight,
  Briefcase,
  Command,
  FolderGit2,
  Layers,
  Mail,
  Menu,
  Moon,
  PenLine,
  Sun,
  X,
} from 'lucide-react';

const navLinks = [
  { label: 'Stack', href: '#about', icon: Layers },
  { label: 'Experience', href: '#experience', icon: Briefcase },
  { label: 'Work', href: '#projects', icon: FolderGit2 },
  { label: 'Writing', href: '#articles', icon: PenLine },
  { label: 'Contact', href: '#contact-section', icon: Mail },
];

const Navbar = ({ isDarkMode, onToggleTheme, onOpenCommandPalette }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-40 h-16 border-b border-[var(--border-hairline)] backdrop-blur-md transition-colors duration-200"
      style={{ backgroundColor: 'var(--bg-nav)' }}
    >
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        {/* Left: Monogram & Name */}
        <a
          href="#home"
          className="flex shrink-0 items-center gap-2.5 text-[var(--text-platinum)] no-underline group"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-[6px] border border-[var(--border-strong)] bg-[var(--bg-surface)] font-['Geist_Mono'] text-[11px] font-semibold tracking-wider text-[var(--text-titanium)] transition-colors group-hover:border-[var(--text-titanium)]">
            KN
          </span>
          <span className="text-sm font-medium tracking-[-0.02em] whitespace-nowrap">
            Kasun Nadeera
          </span>
        </a>

        {/* Center: Ordered Navigation Links (matches page flow) */}
        <nav className="hidden md:flex items-center gap-6 lg:gap-7" aria-label="Primary navigation">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[13.5px] font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--text-platinum)] no-underline whitespace-nowrap"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right: Ordered Action Controls (Command Palette -> Theme -> Resume -> Mobile Menu) */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onOpenCommandPalette}
            className="inline-flex h-8 items-center gap-1.5 rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 text-xs text-[var(--text-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-platinum)] cursor-pointer"
            aria-label="Open command palette"
            title="Command Palette (Ctrl+K / ⌘K)"
          >
            <Command size={13} strokeWidth={1.5} />
            <span className="hidden sm:inline font-['Geist_Mono'] text-[11px]">K</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex h-8 w-8 items-center justify-center rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-platinum)] cursor-pointer"
            aria-label="Toggle color theme"
            title={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {isDarkMode ? <Sun size={15} strokeWidth={1.5} /> : <Moon size={15} strokeWidth={1.5} />}
          </button>

          <a
            href="/Kasun_Nadeera_Software_Engineer_CV.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex h-8 items-center gap-1 rounded-[6px] px-3 text-[13px] font-semibold tracking-[-0.01em] transition-opacity hover:opacity-90 no-underline whitespace-nowrap"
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
          className="md:hidden border-b border-[var(--border-hairline)] px-4 py-4 shadow-xl"
          style={{ backgroundColor: 'var(--bg-surface)' }}
        >
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {navLinks.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-3 rounded-[6px] px-2.5 py-2.5 text-sm font-medium text-[var(--text-muted)] transition-colors hover:bg-[var(--bg-surface-elevated)] hover:text-[var(--text-platinum)] no-underline"
                >
                  <Icon size={15} strokeWidth={1.5} className="text-[var(--text-steel)]" />
                  <span>{item.label}</span>
                </a>
              );
            })}
          </nav>

          <div className="mt-3 flex items-center gap-2.5 pt-3 border-t border-[var(--border-hairline)]">
            <a
              href="/Kasun_Nadeera_Software_Engineer_CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-[6px] px-3 py-2.5 text-xs font-semibold no-underline"
              style={{
                backgroundColor: 'var(--btn-primary-bg)',
                color: 'var(--btn-primary-fg)',
              }}
            >
              <span>Resume (PDF)</span>
              <ArrowUpRight size={13} strokeWidth={1.75} />
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
