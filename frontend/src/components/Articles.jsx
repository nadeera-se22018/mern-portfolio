import { ArrowUpRight } from 'lucide-react';
import Reveal from './Reveal';

const articlesData = [
  {
    index: '01',
    topic: 'MACHINE LEARNING',
    title: 'An In-Depth Guide to Machine Learning: From Fundamentals to Your First Model',
    takeaway:
      'Core supervised and unsupervised workflows, feature pipelines, and end-to-end model evaluation with practical implementation notes.',
    link: 'https://medium.com/@kasunnadeera100/an-in-depth-guide-to-machine-learning-from-fundamental-concepts-to-your-first-model-53db7d1dccb6',
  },
  {
    index: '02',
    topic: 'REACT ARCHITECTURE',
    title: 'Mastering React Performance Optimization: The Ultimate Guide',
    takeaway:
      'Preventing unnecessary reconciliation cycles via memoization boundaries, code-splitting strategies, and predictable UI state architecture.',
    link: 'https://medium.com/@kasunnadeera100/mastering-react-performance-optimization-the-ultimate-guide-60d6c48dbef8',
  },
];

const Articles = () => {
  return (
    <section
      id="articles"
      className="relative border-b border-[var(--border-hairline)] py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <span className="font-mono-meta">// 04 — TECHNICAL WRITING</span>
          <h2 className="mt-2 text-2xl font-semibold tracking-[-0.03em] text-[var(--text-platinum)] sm:text-3xl">
            Engineering Notes &amp; Publications
          </h2>
        </Reveal>

        <Reveal delay={0.06}>
          <div className="mt-8 divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)]">
            {articlesData.map((article) => (
              <a
                key={article.index}
                href={article.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid grid-cols-1 gap-3 sm:gap-4 py-6 sm:py-7 px-3 mx-0 sm:-mx-3 rounded-[8px] transition-colors hover:bg-[var(--bg-surface)] md:grid-cols-12 md:items-center md:gap-6 no-underline"
              >
                <div className="md:col-span-3 flex items-center gap-3">
                  <span className="font-mono-meta text-[var(--text-titanium)]">
                    {article.index}
                  </span>
                  <span className="font-mono-meta">{article.topic}</span>
                </div>

                <div className="md:col-span-7">
                  <h3 className="text-[17px] font-semibold tracking-[-0.02em] text-[var(--text-platinum)] group-hover:underline decoration-[var(--border-strong)] underline-offset-4">
                    {article.title}
                  </h3>
                  <p className="mt-1.5 text-[14px] leading-[1.6] text-[var(--text-muted)]">
                    {article.takeaway}
                  </p>
                </div>

                <div className="md:col-span-2 flex md:justify-end">
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-titanium)] transition-colors group-hover:text-[var(--text-platinum)]">
                    <span>Medium</span>
                    <ArrowUpRight
                      size={14}
                      strokeWidth={1.5}
                      className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Articles;
