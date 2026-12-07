import { useEffect, useState } from 'react';
import { Command } from 'cmdk';
import {
  ArrowUpRight,
  Briefcase,
  Check,
  Code2,
  Copy,
  FileText,
  FolderGit2,
  Layers,
  Mail,
  Moon,
  PenLine,
  Sun,
  X,
} from 'lucide-react';

const CommandPalette = ({ open, onOpenChange, isDarkMode, onToggleTheme }) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        onOpenChange((prev) => !prev);
      } else if (e.key === 'Escape' && open) {
        onOpenChange(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onOpenChange]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  if (!open) return null;

  const navigateTo = (selector) => {
    onOpenChange(false);
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('kasunnadeera100@gmail.com');
      setCopied(true);
      setTimeout(() => {
        setCopied(false);
        onOpenChange(false);
      }, 900);
    } catch {
      onOpenChange(false);
    }
  };

  const openExternal = (url) => {
    window.open(url, '_blank', 'noopener,noreferrer');
    onOpenChange(false);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[14vh] bg-black/65 backdrop-blur-sm"
      onClick={() => onOpenChange(false)}
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
    >
      <div className="w-full max-w-lg" onClick={(e) => e.stopPropagation()}>
        <Command label="Command Menu">
          <div className="relative flex items-center">
            <Command.Input placeholder="Type a command or search sections..." autoFocus />
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              className="absolute right-3 p-1 rounded text-[var(--text-steel)] hover:text-[var(--text-platinum)] transition-colors"
              aria-label="Close command palette"
            >
              <X size={15} strokeWidth={1.5} />
            </button>
          </div>

          <Command.List>
            <Command.Empty>No matching commands found.</Command.Empty>

            <Command.Group heading="Navigation">
              <Command.Item onSelect={() => navigateTo('#projects')}>
                <span className="flex items-center gap-2.5">
                  <FolderGit2 size={15} strokeWidth={1.5} />
                  Selected Work
                </span>
                <span className="font-mono-meta">03</span>
              </Command.Item>
              <Command.Item onSelect={() => navigateTo('#experience')}>
                <span className="flex items-center gap-2.5">
                  <Briefcase size={15} strokeWidth={1.5} />
                  Experience & Credentials
                </span>
                <span className="font-mono-meta">02</span>
              </Command.Item>
              <Command.Item onSelect={() => navigateTo('#about')}>
                <span className="flex items-center gap-2.5">
                  <Layers size={15} strokeWidth={1.5} />
                  Profile & Tech Stack
                </span>
                <span className="font-mono-meta">01</span>
              </Command.Item>
              <Command.Item onSelect={() => navigateTo('#articles')}>
                <span className="flex items-center gap-2.5">
                  <PenLine size={15} strokeWidth={1.5} />
                  Technical Writing
                </span>
                <span className="font-mono-meta">04</span>
              </Command.Item>
              <Command.Item onSelect={() => navigateTo('#contact-section')}>
                <span className="flex items-center gap-2.5">
                  <Mail size={15} strokeWidth={1.5} />
                  Contact & Inquiries
                </span>
                <span className="font-mono-meta">06</span>
              </Command.Item>
            </Command.Group>

            <Command.Group heading="Actions">
              <Command.Item onSelect={handleCopyEmail}>
                <span className="flex items-center gap-2.5">
                  {copied ? (
                    <Check size={15} strokeWidth={1.75} className="text-[var(--signal-emerald)]" />
                  ) : (
                    <Copy size={15} strokeWidth={1.5} />
                  )}
                  {copied ? 'Copied kasunnadeera100@gmail.com' : 'Copy Email Address'}
                </span>
                <span className="font-mono-meta">CLIPBOARD</span>
              </Command.Item>
              <Command.Item
                onSelect={() => {
                  openExternal('/Kasun_Nadeera_Software_Engineer_CV.pdf');
                }}
              >
                <span className="flex items-center gap-2.5">
                  <FileText size={15} strokeWidth={1.5} />
                  Open Resume (PDF)
                </span>
                <ArrowUpRight size={14} strokeWidth={1.5} />
              </Command.Item>
              <Command.Item
                onSelect={() => {
                  onToggleTheme();
                  onOpenChange(false);
                }}
              >
                <span className="flex items-center gap-2.5">
                  {isDarkMode ? <Sun size={15} strokeWidth={1.5} /> : <Moon size={15} strokeWidth={1.5} />}
                  Switch to {isDarkMode ? 'Light' : 'Dark'} Mode
                </span>
                <span className="font-mono-meta">THEME</span>
              </Command.Item>
            </Command.Group>

            <Command.Group heading="External">
              <Command.Item onSelect={() => openExternal('https://github.com/nadeera-se22018')}>
                <span className="flex items-center gap-2.5">
                  <Code2 size={15} strokeWidth={1.5} />
                  GitHub — nadeera-se22018
                </span>
                <ArrowUpRight size={14} strokeWidth={1.5} />
              </Command.Item>
              <Command.Item onSelect={() => openExternal('https://www.linkedin.com/in/kasun-nadeera-6bb48530a')}>
                <span className="flex items-center gap-2.5">
                  <ArrowUpRight size={15} strokeWidth={1.5} />
                  LinkedIn Profile
                </span>
                <ArrowUpRight size={14} strokeWidth={1.5} />
              </Command.Item>
              <Command.Item onSelect={() => openExternal('https://medium.com/@kasunnadeera100')}>
                <span className="flex items-center gap-2.5">
                  <PenLine size={15} strokeWidth={1.5} />
                  Medium Articles
                </span>
                <ArrowUpRight size={14} strokeWidth={1.5} />
              </Command.Item>
            </Command.Group>
          </Command.List>
        </Command>
      </div>
    </div>
  );
};

export default CommandPalette;
