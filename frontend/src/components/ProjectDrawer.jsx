import { useEffect } from 'react';
import { AnimatePresence, motion as Motion } from 'motion/react';
import { ArrowUpRight, X } from 'lucide-react';
import { GithubIcon } from './BrandIcons';

const ProjectDrawer = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label={project.title}>
          {/* Backdrop */}
          <Motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
          />

          {/* Slide-Over Panel */}
          <Motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-full w-full max-w-2xl flex-col border-l border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-2xl overflow-y-auto"
          >
            {/* Header */}
            <div className="sticky top-0 z-20 flex items-start justify-between gap-4 border-b border-[var(--border-hairline)] bg-[var(--bg-surface)]/95 px-6 py-5 backdrop-blur-md">
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="font-mono-meta text-[var(--text-titanium)]">
                    {project.index} · {project.tag}
                  </span>
                </div>
                <h3 className="mt-1.5 text-xl font-semibold tracking-[-0.025em] text-[var(--text-platinum)]">
                  {project.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-platinum)] cursor-pointer"
                aria-label="Close architecture drawer"
              >
                <X size={16} strokeWidth={1.5} />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 space-y-7 p-6">
              {/* Browser Frame Preview */}
              <div className="overflow-hidden rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)]">
                <div className="flex items-center justify-between border-b border-[var(--border-hairline)] px-3.5 py-2">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[var(--border-strong)]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[var(--border-strong)]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[var(--border-strong)]" />
                  </div>
                  <span className="font-mono-meta text-[10px]">{project.domainLabel}</span>
                  <span className="w-8" />
                </div>
                <div className="p-3 bg-[var(--bg-canvas)]">
                  <img
                    src={project.image}
                    alt={`${project.title} UI preview`}
                    className="w-full max-h-[340px] object-contain rounded-[4px]"
                  />
                </div>
              </div>

              {/* Problem & Context */}
              <div>
                <span className="font-mono-meta">// PROBLEM &amp; CONTEXT</span>
                <p className="mt-2.5 text-[14.5px] leading-[1.7] text-[var(--text-muted)]">
                  {project.problemStatement}
                </p>
              </div>

              {/* Architectural Highlights */}
              <div>
                <span className="font-mono-meta">// ARCHITECTURAL HIGHLIGHTS</span>
                <ul className="mt-3 space-y-2.5">
                  {project.highlights.map((bullet, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-[14px] leading-[1.65] text-[var(--text-muted)]"
                    >
                      <span className="mt-[2px] text-[var(--text-steel)] select-none" aria-hidden="true">
                        —
                      </span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack */}
              <div>
                <span className="font-mono-meta">// TECHNOLOGY STACK</span>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 py-1 font-['Geist_Mono'] text-[11.5px] text-[var(--text-titanium)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="sticky bottom-0 flex flex-wrap items-center gap-3 border-t border-[var(--border-hairline)] bg-[var(--bg-surface)]/95 px-6 py-4 backdrop-blur-md">
              <a
                href={project.githubLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-[6px] px-4 py-2 text-xs font-semibold transition-opacity hover:opacity-90 no-underline"
                style={{
                  backgroundColor: 'var(--btn-primary-bg)',
                  color: 'var(--btn-primary-fg)',
                }}
              >
                <GithubIcon size={14} />
                <span>View Repository</span>
                <ArrowUpRight size={14} strokeWidth={1.75} />
              </a>

              {project.liveDemo && (
                <a
                  href={project.liveDemo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-[6px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-4 py-2 text-xs font-medium text-[var(--text-platinum)] transition-colors hover:border-[var(--text-titanium)] no-underline"
                >
                  <span>Open Live Deployment</span>
                  <ArrowUpRight size={14} strokeWidth={1.5} />
                </a>
              )}
            </div>
          </Motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ProjectDrawer;
