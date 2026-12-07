import { ArrowDownRight, BookOpen, Download, Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import heroPhoto from '../assets/MyNewProfessionalPhoto - Edited.png';
import SpotlightCard from './SpotlightCard';
import Reveal from './Reveal';

const Hero = () => {
  return (
    <section
      id="home"
      className="relative border-b border-[var(--border-hairline)] pt-24 pb-14 sm:pt-28 sm:pb-20 lg:pt-36 lg:pb-28"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12">
        {/* Left on Desktop, Bottom on Mobile: Editorial Copy (7 columns) */}
        <Reveal className="order-2 lg:order-1 lg:col-span-7">
          <div className="inline-flex max-w-full items-center gap-2.5 rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1.5">
            <span
              className="h-2 w-2 shrink-0 rounded-full animate-pulse"
              style={{ backgroundColor: 'var(--signal-emerald)' }}
              aria-hidden="true"
            />
            <span className="font-mono-meta text-[10px] sm:text-[11px] leading-snug text-[var(--text-titanium)]">
              Software Engineer Intern @ Navitsa Technologies · Colombo, LK
            </span>
          </div>

          <h1 className="mt-6 text-4xl font-semibold tracking-[-0.035em] leading-[1.06] sm:text-5xl lg:text-[58px] headline-metallic">
            Kasun Nadeera
          </h1>

          <p className="mt-4 max-w-xl text-lg font-medium leading-snug tracking-[-0.015em] text-[var(--text-titanium)] sm:text-xl">
            Full-Stack &amp; Enterprise Software Engineer building .NET ERP systems and distributed microservices.
          </p>

          <p className="mt-3.5 max-w-xl text-[15px] leading-[1.65] text-[var(--text-muted)]">
            Final-year B.Sc. (Hons.) Software Engineering undergraduate at the University of Kelaniya.
            Architecting production enterprise workflows, layered APIs, and responsive web applications across
            C#/.NET, Java/Spring Boot, Node.js, FastAPI, React, and Next.js.
          </p>

          <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-2 rounded-[6px] px-5 py-2.5 text-sm font-semibold tracking-[-0.01em] transition-opacity hover:opacity-90 no-underline"
              style={{
                backgroundColor: 'var(--btn-primary-bg)',
                color: 'var(--btn-primary-fg)',
              }}
            >
              <span>Selected Projects</span>
              <ArrowDownRight size={16} strokeWidth={1.75} />
            </a>

            <a
              href="/Kasun_Nadeera_Software_Engineer_CV.pdf"
              download="Kasun_Nadeera_Software_Engineer_CV.pdf"
              className="inline-flex items-center justify-center gap-2 rounded-[6px] border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-2.5 text-sm font-medium text-[var(--text-platinum)] transition-colors hover:border-[var(--text-titanium)] hover:bg-[var(--bg-surface-elevated)] no-underline"
            >
              <Download size={15} strokeWidth={1.5} />
              <span>Download CV</span>
            </a>
          </div>

          <div className="mt-8 sm:mt-9 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-[var(--border-hairline)] pt-5 sm:pt-6">
            <a
              href="https://github.com/nadeera-se22018"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--text-platinum)] no-underline"
            >
              <GithubIcon size={15} />
              <span>GitHub</span>
            </a>
            <a
              href="https://www.linkedin.com/in/kasun-nadeera-6bb48530a"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--text-platinum)] no-underline"
            >
              <LinkedinIcon size={15} />
              <span>LinkedIn</span>
            </a>
            <a
              href="https://medium.com/@kasunnadeera100"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--text-platinum)] no-underline"
            >
              <BookOpen size={15} strokeWidth={1.5} />
              <span>Medium</span>
            </a>
            <a
              href="mailto:kasunnadeera100@gmail.com"
              className="inline-flex items-center gap-2 text-xs font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--text-platinum)] no-underline"
            >
              <Mail size={15} strokeWidth={1.5} />
              <span>kasunnadeera100@gmail.com</span>
            </a>
          </div>
        </Reveal>

        {/* Right on Desktop, Top on Mobile: Editorial Framed Portrait Card (5 columns) */}
        <Reveal delay={0.08} className="order-1 lg:order-2 lg:col-span-5">
          <SpotlightCard className="mx-auto max-w-[300px] sm:max-w-md rounded-[12px]">
            <div className="arch-grid-bg relative flex flex-col justify-end pt-5 px-5 sm:pt-6 sm:px-6 overflow-hidden">
              <div className="relative mx-auto w-full max-w-[320px] aspect-[4/4.6] flex items-end justify-center">
                <img
                  src={heroPhoto}
                  alt="Kasun Nadeera — Software Engineer"
                  className="h-full w-full object-contain object-bottom filter grayscale-[30%] contrast-[1.05] transition-all duration-500 group-hover:grayscale-0"
                />
              </div>
            </div>
            <div className="flex items-center justify-between border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-3">
              <span className="font-mono-meta">// SYS.ENG — FULL-STACK</span>
              <span className="font-mono-meta text-[var(--text-titanium)]">UOK · FINAL YEAR</span>
            </div>
          </SpotlightCard>
        </Reveal>
      </div>
    </section>
  );
};

export default Hero;
