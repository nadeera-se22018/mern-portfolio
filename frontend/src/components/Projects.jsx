import { useState } from 'react';
import { motion as Motion } from 'motion/react';
import { ArrowUpRight, Expand } from 'lucide-react';
import { GithubIcon } from './BrandIcons';
import hackSphereImg from '../assets/hacksphere-ui.jpg';
import smartStockImg from '../assets/smartstock-ui.jpg';
import project1Img from '../assets/project_1_img_new.png';
import project2Img from '../assets/project_2_img_new.png';
import project3Img from '../assets/Book Fair Reservation System UI2.png';
import project4Img from '../assets/Binkeyit app UI.png';
import SpotlightCard from './SpotlightCard';
import Reveal from './Reveal';
import ProjectDrawer from './ProjectDrawer';

const flagshipProjects = [
  {
    id: 'hacksphere',
    index: '01',
    tier: 1,
    year: '2026',
    title: 'HackSphere — Hackathon Management Platform',
    category: 'Microservices',
    tag: 'DISTRIBUTED MICROSERVICES · JUN – JUL 2026',
    domainLabel: 'hacksphere.azurewebsites.net',
    status: 'Completed',
    isLive: false,
    summary:
      'Distributed event and hackathon platform powered by four independent backend services across Node.js, FastAPI, and .NET Core, featuring real-time SignalR leaderboards and Redis caching.',
    problemStatement:
      'Hackathons require concurrent team formation, project submissions, multi-criteria judging, and low-latency leaderboard updates under heavy load without tight service coupling.',
    highlights: [
      'Architected four independent microservices across Node.js/Express, Python FastAPI, and .NET Core.',
      'Implemented real-time live leaderboards using SignalR and Redis caching alongside team formation and judging panels.',
      'Built a responsive frontend with Next.js and Redux Toolkit (RTK Query) deployed across Vercel and Azure App Service.',
    ],
    techStack: ['Node.js', 'FastAPI', '.NET Core', 'Next.js', 'RTK Query', 'PostgreSQL', 'MongoDB', 'Redis', 'SignalR', 'Azure'],
    githubLink: 'https://github.com/nadeera-se22018/hacksphere-platform',
    liveDemo: null,
    image: hackSphereImg,
  },
  {
    id: 'smartstock',
    index: '02',
    tier: 1,
    year: '2026',
    title: 'SmartStock — Inventory & Sales System',
    category: 'Enterprise',
    tag: 'LAYERED ARCHITECTURE · IN PROGRESS',
    domainLabel: 'smartstock.local/dashboard',
    status: 'In Progress',
    isLive: false,
    summary:
      'Layered full-stack retail management platform replacing manual stock and sales tracking with multi-role RBAC, POS invoicing, transaction-safe inventory updates, and PDF/CSV analytics exports.',
    problemStatement:
      'Small retail operations face overselling, unverified stock adjustments, and manual billing errors when tracking supplier purchase orders and point-of-sale transactions in spreadsheets.',
    highlights: [
      'Architected strict Presentation, REST API, Business Logic, and Data Access layers using Spring Boot and React.js.',
      'Designed multi-role RBAC (Admin, Manager, Sales, Inventory), barcode catalogs, supplier POs, and POS invoicing with tax/discount logic.',
      'Engineered transaction-safe stock deductions, automated low-stock/expiry alerts, audit logs, and OpenAPI/Swagger documentation.',
    ],
    techStack: ['Java', 'Spring Boot', 'Spring Security (JWT)', 'React.js', 'MySQL', 'REST APIs', 'Swagger', 'Docker'],
    githubLink: 'https://github.com/nadeera-se22018/SmartStock.git',
    liveDemo: null,
    image: smartStockImg,
  },
  {
    id: 'lankagrocery',
    index: '03',
    tier: 1,
    year: '2026',
    title: 'LankaGrocery — Online Grocery Platform',
    category: 'Full-Stack',
    tag: 'MERN + OAUTH 2.0 · LIVE DEPLOYMENT',
    domainLabel: 'lankagrocery.vercel.app',
    status: 'Live',
    isLive: true,
    summary:
      'Full-stack MERN e-commerce grocery platform tailored for the Sri Lankan market with mobile-first responsive UI, Google OAuth 2.0 authentication, Zustand state management, and Cloudinary media optimization.',
    problemStatement:
      'Built to deliver a fast, mobile-first online grocery shopping experience with frictionless authentication, clean cart state synchronization, and optimized product imagery.',
    highlights: [
      'Engineered full-stack MERN architecture with product filtering, dynamic cart/checkout flows, and responsive layouts.',
      'Integrated Google OAuth 2.0 authentication and lightweight Zustand global state management.',
      'Implemented Cloudinary API media delivery and deployed production builds on Vercel.',
    ],
    techStack: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Tailwind CSS', 'Zustand', 'Cloudinary', 'Google OAuth', 'Vercel'],
    githubLink: 'https://github.com/nadeera-se22018/LankaGrocery.git',
    liveDemo: 'https://lankagrocery.vercel.app/',
    image: project1Img,
  },
];

const archiveProjects = [
  {
    id: 'lktranslator',
    index: '04',
    tier: 2,
    year: '2026',
    title: 'LkTranslaterAI — AI Language Translator',
    category: 'AI',
    tag: 'DUAL-LLM INFERENCE · APR – MAY 2026',
    domainLabel: 'lk-translater-ai.vercel.app',
    status: 'Live',
    isLive: true,
    architectureLabel: 'Dual-LLM · Gemini + Groq',
    summary:
      'Low-latency AI translation web application integrating Google Gemini and Groq inference engines with centralized Redux state and persistent history.',
    problemStatement:
      'Standard translation tools often lack fast multi-model fallback and persistent session history for iterative cross-lingual workflows.',
    highlights: [
      'Integrated Google Gemini and Groq inference engines behind a clean Node.js REST API for real-time translation.',
      'Built a glassmorphic React + Vite UI with centralized Redux state management and persistent translation history.',
    ],
    techStack: ['React', 'Redux', 'Tailwind CSS', 'Vite', 'Node.js', 'Google Gemini API', 'Groq API', 'REST APIs'],
    githubLink: 'https://github.com/nadeera-se22018/ai-translator-mern.git',
    liveDemo: 'https://lk-translater-ai.vercel.app/',
    image: project2Img,
  },
  {
    id: 'bookfair',
    index: '05',
    tier: 2,
    year: '2025',
    title: 'Book Fair Reservation System',
    category: 'Enterprise',
    tag: 'SPRING BOOT REST BACKEND · 2025',
    domainLabel: 'github.com/nadeera-se22018/sa-project',
    status: 'Completed',
    isLive: false,
    architectureLabel: 'Spring Boot · QR Engine',
    summary:
      'Backend-focused stall reservation system featuring concurrency-safe booking logic, RESTful endpoints, and automated QR pass generation.',
    problemStatement:
      'Large book fair exhibitions require deterministic stall allocation and verifiable entry passes for exhibitors.',
    highlights: [
      'Designed RESTful reservation endpoints in Java / Spring Boot with domain validation.',
      'Implemented automated QR code generation for confirmed stall bookings.',
    ],
    techStack: ['Java', 'Spring Boot', 'REST APIs'],
    githubLink: 'https://github.com/nadeera-se22018/sa-project.git',
    liveDemo: null,
    image: project3Img,
  },
  {
    id: 'binkeyit',
    index: '06',
    tier: 2,
    year: '2025',
    title: 'BinkeyitApp — E-Commerce Platform',
    category: 'Full-Stack',
    tag: 'MERN E-COMMERCE · 2025',
    domainLabel: 'github.com/nadeera-se22018/BinkeyitApp',
    status: 'Completed',
    isLive: false,
    architectureLabel: 'MERN Stack · Commerce',
    summary:
      'Full-stack e-commerce application delivering catalog browsing, cart state management, and order workflows.',
    problemStatement:
      'Built as an end-to-end MERN commerce storefront to validate full-stack CRUD workflows and responsive catalog navigation.',
    highlights: [
      'Built RESTful backend endpoints with Node.js, Express.js, and MongoDB.',
      'Created responsive React storefront views for product discovery and cart management.',
    ],
    techStack: ['MongoDB', 'Express.js', 'React', 'Node.js'],
    githubLink: 'https://github.com/nadeera-se22018/BinkeyitApp.git',
    liveDemo: null,
    image: project4Img,
  },
];

const filterTabs = ['All', 'Microservices', 'Enterprise', 'Full-Stack', 'AI'];

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const visibleFlagship =
    activeFilter === 'All'
      ? flagshipProjects
      : flagshipProjects.filter((p) => p.category === activeFilter);

  const visibleArchive =
    activeFilter === 'All'
      ? archiveProjects
      : archiveProjects.filter((p) => p.category === activeFilter);

  return (
    <section
      id="projects"
      className="relative border-b border-[var(--border-hairline)] py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="font-mono-meta">// 03 — SELECTED WORK</span>
              <h2 className="mt-2 text-2xl font-semibold tracking-[-0.03em] text-[var(--text-platinum)] sm:text-3xl">
                Systems &amp; Product Engineering
              </h2>
            </div>

            {/* Minimal Underline Filter Bar */}
            <div
              className="flex flex-wrap items-center gap-1 border-b border-[var(--border-hairline)]"
              role="tablist"
              aria-label="Filter projects"
            >
              {filterTabs.map((tab) => {
                const isActive = activeFilter === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(tab)}
                    className={`relative px-3 pb-2.5 pt-1 text-[13px] font-medium transition-colors cursor-pointer ${
                      isActive
                        ? 'text-[var(--text-platinum)]'
                        : 'text-[var(--text-steel)] hover:text-[var(--text-muted)]'
                    }`}
                  >
                    {tab}
                    {isActive && (
                      <Motion.div
                        layoutId="projectFilterUnderline"
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute bottom-[-1px] left-0 right-0 h-[2px] bg-[var(--text-titanium)]"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Tier 1: Flagship Case Studies (Asymmetric Split Cards) */}
        {visibleFlagship.length > 0 && (
          <div className="mt-10 space-y-6">
            {visibleFlagship.map((project, idx) => (
              <Reveal key={project.id} delay={idx * 0.04}>
                <SpotlightCard className="rounded-[12px]">
                  <div className="grid grid-cols-1 lg:grid-cols-12">
                    {/* Visual Side: Minimal Browser Frame (7 cols) */}
                    <div
                      onClick={() => setSelectedProject(project)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') setSelectedProject(project);
                      }}
                      aria-label={`Inspect ${project.title} architecture and UI`}
                      className="lg:col-span-7 border-b lg:border-b-0 lg:border-r border-[var(--border-hairline)] bg-[var(--bg-canvas)]/60 p-4 sm:p-5 cursor-pointer group/frame"
                    >
                      <div className="overflow-hidden rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)]">
                        <div className="flex items-center justify-between border-b border-[var(--border-hairline)] px-3.5 py-2">
                          <div className="flex items-center gap-1.5">
                            <span className="h-2 w-2 rounded-full bg-[var(--border-strong)]" />
                            <span className="h-2 w-2 rounded-full bg-[var(--border-strong)]" />
                            <span className="h-2 w-2 rounded-full bg-[var(--border-strong)]" />
                          </div>
                          <span className="font-mono-meta text-[10px] truncate max-w-[180px] sm:max-w-none">
                            {project.domainLabel}
                          </span>
                          <span className="inline-flex items-center gap-1 font-mono-meta text-[10px] text-[var(--text-titanium)] opacity-80 group-hover/frame:opacity-100">
                            <Expand size={11} strokeWidth={1.5} />
                            Inspect
                          </span>
                        </div>
                        <div className="relative flex h-[190px] sm:h-[260px] items-center justify-center overflow-hidden p-2.5 sm:p-3">
                          <img
                            src={project.image}
                            alt={project.title}
                            className="h-full w-full object-contain rounded-[4px] transition-transform duration-500 group-hover/frame:scale-[1.02]"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Content Side (5 cols) */}
                    <div className="lg:col-span-5 flex flex-col justify-between p-5 sm:p-7">
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono-meta text-[var(--text-titanium)]">
                            {project.index} · {project.tag}
                          </span>
                          {project.isLive && (
                            <span className="inline-flex items-center gap-1.5 font-mono-meta text-[10px] text-[var(--signal-emerald)]">
                              <span
                                className="h-1.5 w-1.5 rounded-full"
                                style={{ backgroundColor: 'var(--signal-emerald)' }}
                              />
                              LIVE
                            </span>
                          )}
                        </div>

                        <h3 className="mt-3 text-xl font-semibold tracking-[-0.025em] text-[var(--text-platinum)]">
                          {project.title}
                        </h3>

                        <p className="mt-2.5 text-[14px] leading-[1.65] text-[var(--text-muted)]">
                          {project.summary}
                        </p>

                        <div className="mt-5 flex flex-wrap gap-1.5">
                          {project.techStack.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2 py-0.5 font-['Geist_Mono'] text-[11px] text-[var(--text-muted)]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mt-7 flex flex-wrap items-center gap-2.5 pt-5 border-t border-[var(--border-hairline)]">
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="inline-flex items-center gap-1.5 rounded-[6px] px-3.5 py-2 text-xs font-semibold transition-opacity hover:opacity-90 cursor-pointer"
                          style={{
                            backgroundColor: 'var(--btn-primary-bg)',
                            color: 'var(--btn-primary-fg)',
                          }}
                        >
                          <Expand size={13} strokeWidth={1.75} />
                          <span>Inspect UI</span>
                        </button>

                        <a
                          href={project.githubLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-[6px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2 text-xs font-medium text-[var(--text-platinum)] transition-colors hover:border-[var(--text-titanium)] no-underline"
                        >
                          <GithubIcon size={13} />
                          <span>GitHub</span>
                          <ArrowUpRight size={13} strokeWidth={1.5} />
                        </a>

                        {project.liveDemo && (
                          <a
                            href={project.liveDemo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-[6px] border border-[var(--border-hairline)] px-3 py-2 text-xs font-medium text-[var(--text-titanium)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-platinum)] no-underline"
                          >
                            <span>Live Demo</span>
                            <ArrowUpRight size={13} strokeWidth={1.5} />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        )}

        {/* Tier 2: Engineering Archive (Interactive Ledger Rows) */}
        {visibleArchive.length > 0 && (
          <Reveal delay={0.1} className="mt-12">
            <div className="flex items-center justify-between">
              <span className="font-mono-meta">// ENGINEERING ARCHIVE</span>
              <span className="font-mono-meta">{visibleArchive.length} SYSTEMS</span>
            </div>

            <div className="mt-3 divide-y divide-[var(--border-hairline)] rounded-[10px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] overflow-hidden">
              {visibleArchive.map((project) => (
                <div
                  key={project.id}
                  onClick={() => setSelectedProject(project)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') setSelectedProject(project);
                  }}
                  className="group flex flex-col gap-3 px-5 py-4 transition-colors hover:bg-[var(--bg-surface-elevated)] md:grid md:grid-cols-12 md:items-center md:gap-4 cursor-pointer"
                >
                  <div className="md:col-span-1 font-mono-meta">{project.year}</div>

                  <div className="md:col-span-4 flex items-center gap-2.5">
                    <span className="text-[14.5px] font-medium text-[var(--text-platinum)]">
                      {project.title}
                    </span>
                    {project.isLive && (
                      <span
                        className="h-1.5 w-1.5 rounded-full shrink-0"
                        style={{ backgroundColor: 'var(--signal-emerald)' }}
                        title="Live deployment"
                      />
                    )}
                  </div>

                  <div className="md:col-span-4 font-mono-meta text-[var(--text-muted)]">
                    {project.architectureLabel}
                  </div>

                  <div
                    className="md:col-span-3 flex items-center justify-start md:justify-end gap-3"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[var(--text-titanium)] hover:text-[var(--text-platinum)] cursor-pointer"
                    >
                      <Expand size={12} strokeWidth={1.5} />
                      <span>Preview</span>
                    </button>

                    <a
                      href={project.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text-platinum)] no-underline"
                    >
                      <span>GitHub</span>
                      <ArrowUpRight size={12} strokeWidth={1.5} />
                    </a>

                    {project.liveDemo && (
                      <a
                        href={project.liveDemo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-[var(--text-platinum)] hover:underline no-underline"
                      >
                        <span>Live</span>
                        <ArrowUpRight size={12} strokeWidth={1.5} />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        )}
      </div>

      {/* Slide-Over Architecture & UI Drawer */}
      <ProjectDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};

export default Projects;
