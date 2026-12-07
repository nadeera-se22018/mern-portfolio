import { ArrowUpRight } from 'lucide-react';
import navitsaLogo from '../assets/navitsa-logo.png';
import uokLogo from '../assets/uok-logo.png';
import sastralayaLogo from '../assets/sastralaya-logo.jpg';
import Reveal from './Reveal';

const experienceBullets = [
  'Contribute to the end-to-end development and enhancement of enterprise ERP business applications using C# and .NET.',
  'Design, build, and maintain RESTful APIs to support seamless communication across internal ERP modules and external integrations.',
  'Develop and optimize SQL Server database schemas, complex queries, and stored procedures to improve data integrity and performance.',
  'Diagnose and resolve production software defects, enhance existing workflows, and collaborate with senior engineers via Git team workflows.',
];

const educationList = [
  {
    degree: 'B.Sc. (Hons.) in Software Engineering',
    institution: 'University of Kelaniya',
    url: 'https://www.kln.ac.lk/',
    logo: uokLogo,
    period: 'APR 2024 — PRESENT (FINAL YEAR)',
    location: 'Kelaniya, Sri Lanka',
    details:
      'Specialization Domains: Net-Centric Applications, Data Science & Engineering Applications, Health Informatics Applications.',
  },
  {
    degree: 'G.C.E. Advanced Level (Physical Science)',
    institution: 'Ananda Sastralaya National School',
    url: 'https://sastralaya.lk/',
    logo: sastralayaLogo,
    period: 'FEB 2008 — JAN 2022',
    location: 'Matugama, Sri Lanka',
    details: 'Z-Score: 1.5365',
  },
];

const certifications = [
  {
    title: 'Introduction to Cloud',
    issuer: 'AWS Educate',
    url: 'https://www.credly.com/badges/264dd7dd-92cc-4c6b-8a09-18608933baae/linked_in_profile',
  },
  {
    title: 'Java Intermediate',
    issuer: 'Sololearn',
    url: 'https://www.sololearn.com/en/certificates/CC-EGM0R4JB',
  },
  {
    title: 'Kubernetes for Absolute Beginners',
    issuer: 'KodeKloud',
    url: 'https://learn.kodekloud.com/certificate/55ac2a34-994a-495b-89c8-953ebdf62d7e',
  },
];

const leadership = [
  {
    role: 'Student Ambassador',
    org: 'IEEE Innovation Nation Sri Lanka',
    period: 'APR 2025 — MAR 2026',
  },
  {
    role: 'Organizing Committee Member',
    org: 'IEEE Xtreme 19.0 Global Programming Competition',
    period: 'SEP — OCT 2025',
  },
  {
    role: 'Event Coordinator',
    org: 'Open Day 2025, Faculty of Science, University of Kelaniya',
    period: 'APR — MAY 2025',
  },
];

const Experience = () => {
  return (
    <section
      id="experience"
      className="relative border-b border-[var(--border-hairline)] py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <span className="font-mono-meta">// 02 — EXPERIENCE &amp; CREDENTIALS</span>
          <h2 className="mt-2 text-2xl font-semibold tracking-[-0.03em] text-[var(--text-platinum)] sm:text-3xl">
            Career Trajectory &amp; Academic Foundation
          </h2>
        </Reveal>

        {/* Swiss Ledger: Professional Experience */}
        <Reveal delay={0.05}>
          <div className="mt-10 border-t border-b border-[var(--border-hairline)] py-9 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Left Sticky Timeframe Column (3 cols) */}
            <div className="lg:col-span-3 lg:sticky lg:top-24 lg:self-start">
              <div className="font-mono-meta text-[var(--text-platinum)]">
                AUG 2026 — PRESENT
              </div>
              <div className="mt-1.5 font-mono-meta">
                MAHARAGAMA, LK · HYBRID
              </div>
              <div className="mt-1 font-mono-meta">
                FULL-TIME INTERNSHIP
              </div>
            </div>

            {/* Right Role & Impact Column (9 cols) */}
            <div className="lg:col-span-9">
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="https://navitsa.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Navitsa Technologies"
                  className="flex h-10 w-16 shrink-0 items-center justify-center rounded-[6px] border border-[var(--border-hairline)] bg-white px-2 py-1 transition-transform hover:scale-105"
                >
                  <img
                    src={navitsaLogo}
                    alt="Navitsa Technologies"
                    className="h-full w-full object-contain"
                  />
                </a>
                <div>
                  <h3 className="text-lg font-semibold tracking-[-0.02em] text-[var(--text-platinum)]">
                    Software Engineer Intern
                  </h3>
                  <a
                    href="https://navitsa.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm font-medium text-[var(--text-titanium)] transition-colors hover:text-[var(--text-platinum)] no-underline"
                  >
                    <span>Navitsa Technologies</span>
                    <ArrowUpRight size={14} strokeWidth={1.5} />
                  </a>
                </div>
              </div>

              <ul className="mt-5 space-y-2.5">
                {experienceBullets.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-[14.5px] leading-[1.65] text-[var(--text-muted)]"
                  >
                    <span className="mt-[2px] text-[var(--text-steel)] select-none" aria-hidden="true">
                      —
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 font-mono-meta text-[var(--text-titanium)]">
                C# · .NET · ASP.NET · SQL SERVER · RESTFUL APIS · GIT
              </div>
            </div>
          </div>
        </Reveal>

        {/* Compact 2-Column Index: Education (Left) + Certifications & Leadership (Right) */}
        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Education Column */}
          <Reveal delay={0.08} className="lg:col-span-6">
            <span className="font-mono-meta">// EDUCATION</span>
            <div className="mt-4 divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)]">
              {educationList.map((edu) => (
                <div key={edu.degree} className="py-5">
                  <div className="flex items-start gap-3.5">
                    <a
                      href={edu.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={edu.institution}
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-white p-1 transition-transform hover:scale-105 overflow-hidden"
                    >
                      <img
                        src={edu.logo}
                        alt={edu.institution}
                        className="h-full w-full object-contain rounded-full"
                      />
                    </a>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="text-[15px] font-semibold tracking-[-0.015em] text-[var(--text-platinum)]">
                          {edu.degree}
                        </h3>
                        <span className="font-mono-meta shrink-0">{edu.period}</span>
                      </div>
                      <a
                        href={edu.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-0.5 inline-flex items-center gap-1 text-[13.5px] font-medium text-[var(--text-titanium)] hover:text-[var(--text-platinum)] no-underline"
                      >
                        <span>{edu.institution}</span>
                        <ArrowUpRight size={13} strokeWidth={1.5} />
                      </a>
                      <p className="mt-2 text-[13.5px] leading-[1.6] text-[var(--text-muted)]">
                        {edu.details}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Certifications & Leadership Column */}
          <Reveal delay={0.12} className="lg:col-span-6 space-y-8">
            <div>
              <span className="font-mono-meta">// VERIFIED CERTIFICATIONS</span>
              <div className="mt-4 divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)]">
                {certifications.map((cert) => (
                  <a
                    key={cert.title}
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-4 py-3.5 transition-colors hover:bg-[var(--bg-surface-elevated)] px-2 mx-0 sm:-mx-2 rounded-[6px] no-underline"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="text-[14px] font-medium text-[var(--text-platinum)]">
                        {cert.title}
                      </span>
                      <ArrowUpRight
                        size={14}
                        strokeWidth={1.5}
                        className="shrink-0 text-[var(--text-steel)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--text-platinum)]"
                      />
                    </div>
                    <span className="font-mono-meta shrink-0">{cert.issuer}</span>
                  </a>
                ))}
              </div>
            </div>

            <div>
              <span className="font-mono-meta">// LEADERSHIP &amp; VOLUNTEERING</span>
              <div className="mt-4 divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)]">
                {leadership.map((item) => (
                  <div
                    key={item.role}
                    className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-4 py-3.5"
                  >
                    <div className="text-[14px] text-[var(--text-muted)]">
                      <span className="font-medium text-[var(--text-platinum)]">{item.role}</span>
                      {' — '}
                      <span>{item.org}</span>
                    </div>
                    <span className="font-mono-meta shrink-0">{item.period}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Experience;
