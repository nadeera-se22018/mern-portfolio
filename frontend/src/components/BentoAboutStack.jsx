import SpotlightCard from './SpotlightCard';
import Reveal from './Reveal';

const keyFacts = [
  { label: 'Current Role', value: 'Software Engineer Intern · Navitsa' },
  { label: 'Degree', value: 'B.Sc. (Hons.) Software Engineering' },
  { label: 'Institution', value: 'University of Kelaniya (Final Year)' },
  { label: 'Focus Domains', value: 'Net-Centric · Data Science · Health Info' },
  { label: 'Location', value: 'Colombo, Sri Lanka' },
  { label: 'Languages', value: 'English (Professional) · Sinhala (Native)' },
];

const techMatrix = [
  {
    category: 'Frontend',
    items: [
      'React.js',
      'Next.js',
      'TypeScript',
      'JavaScript (ES6+)',
      'Redux Toolkit (RTK Query)',
      'Zustand',
      'Tailwind CSS',
      'HTML5 / CSS3',
      'Vite',
    ],
  },
  {
    category: 'Backend & Enterprise',
    items: [
      'C#',
      '.NET Core / ASP.NET',
      'Java',
      'Spring Boot',
      'Spring Security (JWT)',
      'Node.js / Express.js',
      'Python / FastAPI',
      'SignalR',
      'RESTful APIs',
    ],
  },
  {
    category: 'Data & Caching',
    items: [
      'Microsoft SQL Server',
      'PostgreSQL (Supabase)',
      'MySQL',
      'MongoDB',
      'Redis',
    ],
  },
  {
    category: 'Cloud & Architecture',
    items: [
      'Docker',
      'Azure App Service',
      'AWS',
      'Vercel',
      'Microservices & RBAC',
      'Layered Architecture',
      'OpenAPI / Swagger',
      'Git / GitHub / JIRA',
      'Agile / Scrum',
    ],
  },
];

const BentoAboutStack = () => {
  return (
    <section
      id="about"
      className="relative border-b border-[var(--border-hairline)] py-14 sm:py-20 lg:py-24"
    >
      <div id="skills" className="sr-only" aria-hidden="true" />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <span className="font-mono-meta">// 01 — ARCHITECTURE &amp; STACK</span>
          <h2 className="mt-2 text-2xl font-semibold tracking-[-0.03em] text-[var(--text-platinum)] sm:text-3xl">
            Engineering Profile &amp; Technical Matrix
          </h2>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Panel 1: Biography (7 cols) */}
          <Reveal delay={0.04} className="lg:col-span-7">
            <SpotlightCard className="h-full p-6 sm:p-7">
              <span className="font-mono-meta">// ENGINEERING BIO</span>
              <div className="mt-4 space-y-4 text-[15px] leading-[1.7] text-[var(--text-muted)]">
                <p>
                  I am a final-year B.Sc. (Hons.) Software Engineering undergraduate at the{' '}
                  <span className="text-[var(--text-platinum)] font-medium">University of Kelaniya</span>{' '}
                  with hands-on industry experience delivering enterprise ERP solutions at{' '}
                  <span className="text-[var(--text-platinum)] font-medium">Navitsa Technologies</span>{' '}
                  using C#, .NET, and Microsoft SQL Server.
                </p>
                <p>
                  Alongside enterprise systems, I design and ship scalable full-stack web applications
                  and distributed microservices across Java/Spring Boot, Node.js, FastAPI, React, and
                  Next.js—focused on clean layered architecture, transaction safety, and low-latency
                  user interfaces.
                </p>
              </div>
            </SpotlightCard>
          </Reveal>

          {/* Panel 2: Key Facts Ledger (5 cols) */}
          <Reveal delay={0.08} className="lg:col-span-5">
            <SpotlightCard className="h-full p-6 sm:p-7">
              <span className="font-mono-meta">// KEY FACTS LEDGER</span>
              <dl className="mt-4 divide-y divide-[var(--border-hairline)]">
                {keyFacts.map((row) => (
                  <div
                    key={row.label}
                    className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5 sm:gap-4 py-2.5 first:pt-0 last:pb-0"
                  >
                    <dt className="font-mono-meta shrink-0">{row.label}</dt>
                    <dd className="sm:text-right text-[13.5px] font-medium text-[var(--text-platinum)]">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </SpotlightCard>
          </Reveal>

          {/* Panel 3: Structured Tech Stack Matrix (12 cols) */}
          <Reveal delay={0.12} className="lg:col-span-12">
            <SpotlightCard className="p-0">
              <div className="border-b border-[var(--border-hairline)] px-6 py-4 sm:px-7">
                <span className="font-mono-meta">// TECHNICAL STACK MATRIX</span>
              </div>
              <div className="grid grid-cols-1 divide-y divide-[var(--border-hairline)] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
                {techMatrix.map((group, idx) => (
                  <div
                    key={group.category}
                    className={`p-5 sm:p-7 border-[var(--border-hairline)] sm:odd:border-r lg:odd:border-r-0 ${
                      idx < 2 ? 'sm:border-b lg:border-b-0' : ''
                    }`}
                  >
                    <h3 className="font-mono-meta text-[var(--text-titanium)]">
                      {group.category}
                    </h3>
                    <ul className="mt-4 space-y-2">
                      {group.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2 text-[13.5px] text-[var(--text-muted)]"
                        >
                          <span
                            className="h-1 w-1 rounded-full bg-[var(--text-steel)] shrink-0"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default BentoAboutStack;
