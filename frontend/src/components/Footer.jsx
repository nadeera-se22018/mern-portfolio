import { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

const formatColomboTime = () =>
  new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Colombo',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(new Date());

const Footer = () => {
  const [colomboTime, setColomboTime] = useState(formatColomboTime);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setColomboTime(formatColomboTime());
    }, 1000);
    return () => clearInterval(intervalId);
  }, []);

  return (
    <footer className="border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)] py-7 sm:py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 sm:gap-4 px-4 sm:px-6 text-center sm:flex-row sm:text-left">
        <div className="text-[13px] text-[var(--text-muted)]">
          &copy; {new Date().getFullYear()} Kasun Nadeera
        </div>

        <div className="inline-flex items-center gap-2 font-mono-meta">
          <span
            className="h-1.5 w-1.5 rounded-full"
            style={{ backgroundColor: 'var(--signal-emerald)' }}
            aria-hidden="true"
          />
          <span>COLOMBO, LK · {colomboTime} · UTC+5:30</span>
        </div>

        <div className="flex items-center gap-5">
          <a
            href="https://github.com/nadeera-se22018"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[13px] font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--text-platinum)] no-underline"
          >
            <span>GitHub</span>
            <ArrowUpRight size={13} strokeWidth={1.5} />
          </a>
          <a
            href="https://www.linkedin.com/in/kasun-nadeera-6bb48530a"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[13px] font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--text-platinum)] no-underline"
          >
            <span>LinkedIn</span>
            <ArrowUpRight size={13} strokeWidth={1.5} />
          </a>
          <a
            href="https://medium.com/@kasunnadeera100"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[13px] font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--text-platinum)] no-underline"
          >
            <span>Medium</span>
            <ArrowUpRight size={13} strokeWidth={1.5} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
