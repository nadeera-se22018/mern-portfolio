import galleryImg1 from '../assets/gallery1.jpeg';
import galleryImg2 from '../assets/gallery2.jpeg';
import galleryImg3 from '../assets/gallery3.jpeg';
import Reveal from './Reveal';

const galleryItems = [
  {
    fig: 'FIG. 01',
    src: galleryImg1,
    caption: 'Event Coordinator — Open Day 2025, Faculty of Science, University of Kelaniya',
  },
  {
    fig: 'FIG. 02',
    src: galleryImg2,
    caption: 'Organizing Committee Member — IEEEXtreme 19.0, University of Kelaniya',
  },
  {
    fig: 'FIG. 03',
    src: galleryImg3,
    caption: "Competitor — JuniorHack 7.0, Software Engineering Students' Association, UoK",
  },
];

const Gallery = () => {
  return (
    <section
      id="gallery"
      className="relative border-b border-[var(--border-hairline)] py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <span className="font-mono-meta">// 05 — LEADERSHIP &amp; COMMUNITY</span>
          <h2 className="mt-2 text-2xl font-semibold tracking-[-0.03em] text-[var(--text-platinum)] sm:text-3xl">
            Field Notes &amp; Academic Events
          </h2>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {galleryItems.map((item, idx) => (
            <Reveal key={item.fig} delay={idx * 0.05}>
              <figure className="titanium-surface group rounded-[10px] h-full flex flex-col">
                <div className="aspect-[4/3] w-full overflow-hidden border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)]">
                  <img
                    src={item.src}
                    alt={item.caption}
                    className="h-full w-full object-cover filter grayscale-[85%] contrast-[1.06] transition-all duration-500 group-hover:grayscale-0 group-hover:scale-[1.02]"
                  />
                </div>
                <figcaption className="flex flex-col gap-1.5 p-4">
                  <span className="font-mono-meta text-[var(--text-titanium)]">{item.fig}</span>
                  <p className="text-[13px] leading-[1.55] text-[var(--text-muted)]">
                    {item.caption}
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
