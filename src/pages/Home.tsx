import React, { useEffect, useState } from 'react';
import {
  BRAND,
  IMG,
  MILESTONES,
  NEWS,
  PRODUCT_LINES,
  SOLUTIONS,
  STATS,
} from '../content/data';
import { audio } from '../utils/audio';
import {
  ArrowCircle,
  BgWord,
  DisplayTitle,
  GhostButton,
  GlowButton,
  Kicker,
  Pill,
  Reveal,
  StatChip,
  TechRule,
  useReveal,
  Wrap,
} from '../components/ui';

const HERO_SUB =
  'Quarry rock to aggregate, aggregate to concrete and asphalt, waste back to material — one continuous chain since 1997.';

// ------------------------------------------------------------- showcase -----
const SLIDES = PRODUCT_LINES.slice(0, 6);

function Showcase() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const slide = SLIDES[i];

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setI((v) => (v + 1) % SLIDES.length), 4600);
    return () => clearInterval(t);
  }, [paused]);

  return (
    <div
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="absolute -inset-3 rounded-[1.4rem] border border-white/8" aria-hidden />
      <div className="relative aspect-[16/11] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0a0a0a] shadow-2xl">
        {SLIDES.map((s, k) => (
          <img
            key={s.id}
            src={s.image}
            alt={s.title}
            loading={k === 0 ? 'eager' : 'lazy'}
            className={`absolute inset-0 h-full w-full object-contain p-6 transition-all duration-[1200ms] ease-out ${
              k === i ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-black/25" />

        {/* corner read-out */}
        <div className="absolute right-4 top-4 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.24em] text-white/70">
          <span className="h-1.5 w-1.5 rounded-full animate-pulse" style={{ backgroundColor: slide.accent }} />
          System {slide.index} / 06
        </div>

        {/* caption */}
        <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between gap-4 p-6 md:p-7">
          <div className="min-w-0">
            <div className="font-mono text-[10px] uppercase tracking-[0.3em]" style={{ color: slide.accent }}>
              {slide.code}
            </div>
            <h3 className="mt-1.5 font-display text-2xl uppercase leading-none tracking-wide text-white md:text-4xl">
              {slide.title}
            </h3>
            <p className="mt-2 max-w-md truncate text-xs text-gray-300/90 md:text-[13px]">{slide.tagline}</p>
          </div>
          <div className="flex shrink-0 gap-2.5">
            <ArrowCircle dir="prev" onClick={() => setI((v) => (v - 1 + SLIDES.length) % SLIDES.length)} />
            <ArrowCircle dir="next" onClick={() => setI((v) => (v + 1) % SLIDES.length)} />
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------- home -----
export const Home = ({ onEnquire }: { onEnquire: () => void }) => {
  const reveal = useReveal<HTMLDivElement>();
  const featuredNews = NEWS.slice(0, 3);

  return (
    <div ref={reveal}>
      {/* ========================================================== HERO === */}
      <section className="relative flex min-h-screen flex-col overflow-hidden">
        <div className="absolute inset-0 tech-grid opacity-70" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(208,16,32,0.10),transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(0,0,0,0.9),transparent_60%)]" />
        <BgWord className="right-[-2%] top-16 text-[30vw] opacity-[0.05] md:text-[18rem]">NFLG</BgWord>

        <Wrap className="relative z-10 flex flex-1 flex-col justify-center pb-16 pt-32 md:pt-36">
          <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
            {/* Copy */}
            <div className="fade-in">
              <Kicker>
                {BRAND.wordmarkB} · Since {BRAND.founded} · {BRAND.stock}
              </Kicker>

              <h1 className="mt-6 font-display uppercase leading-[0.9] tracking-tight">
                <span className="block text-[15vw] text-outline sm:text-7xl md:text-8xl">
                  FROM ROCK
                </span>
                <span className="mt-1 block text-[15vw] text-white sm:text-7xl md:text-8xl">
                  TO ROAD<span className="text-brand-orange">,</span>
                </span>
              </h1>

              <div className="mt-5 flex items-center gap-3">
                <span className="h-px w-10 bg-brand-orange" />
                <span className="font-display text-lg uppercase tracking-[0.16em] text-white md:text-2xl">
                  And back again.
                </span>
              </div>

              <p className="mt-7 max-w-lg text-sm leading-relaxed text-gray-300 md:text-[15px]">
                {HERO_SUB}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <GlowButton onClick={onEnquire}>Request a quote</GlowButton>
                <GhostButton href="#/products">Explore systems</GhostButton>
              </div>

              {/* mini facts */}
              <div className="mt-12 hidden gap-10 md:flex">
                {[
                  ['1000+', 'Plants installed'],
                  ['70+', 'Countries served'],
                  ['603280.SH', 'SSE listed 2022'],
                ].map(([v, l]) => (
                  <div key={l}>
                    <div className="font-display text-2xl text-white">{v}</div>
                    <div className="mt-1 font-mono text-[9px] uppercase tracking-[0.2em] text-gray-500">{l}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Showcase */}
            <div className="fade-in lg:pl-4">
              <Showcase />
              <div className="mt-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.24em] text-gray-500">
                <span>Rotating flagship systems</span>
                <span className="text-brand-orange">▼ scroll for systems</span>
              </div>
            </div>
          </div>
        </Wrap>
      </section>

      {/* ====================================================== STATS BAND === */}
      <section className="border-y border-white/10 bg-black/30">
        <Wrap className="grid grid-cols-2 gap-x-6 gap-y-10 py-12 sm:grid-cols-3 lg:grid-cols-6">
          {STATS.map((s, k) => (
            <Reveal key={s.label} delay={k * 80}>
              <StatChip value={s.value} label={s.label} />
            </Reveal>
          ))}
        </Wrap>
      </section>

      {/* ====================================================== PRODUCTS ===== */}
      <section className="relative py-24 md:py-32">
        <Wrap>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <Kicker>What we build</Kicker>
              <DisplayTitle className="mt-5">
                Six systems.
                <br />
                One material <span className="text-brand-orange">loop.</span>
              </DisplayTitle>
            </div>
            <Reveal delay={150} className="md:max-w-[16rem] md:text-right">
              <p className="text-sm leading-relaxed text-gray-400">
                Engineering mixing, aggregate shaping and crushing, and waste-to-building-material
                recycling — sold as equipment or as a whole production park.
              </p>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 md:grid-cols-2 lg:grid-cols-3">
            {PRODUCT_LINES.map((p, k) => (
              <a
                key={p.id}
                href={`#/products/${p.id}`}
                onMouseEnter={() => audio.playHover()}
                onClick={() => audio.playClick()}
                className="interactive group relative block overflow-hidden bg-[#0a0a0a] transition-colors duration-300 hover:bg-[#0e0e0e]"
              >
                <div className="relative aspect-[16/9] overflow-hidden">
                  <img
                    src={p.image}
                    alt={p.title}
                    loading="lazy"
                    className="h-full w-full object-contain p-4 transition-transform duration-[900ms] ease-out group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-black/30" />
                  <span
                    className="absolute right-4 top-4 font-display text-5xl opacity-25 transition-colors duration-300"
                    style={{ color: p.accent }}
                  >
                    {p.index}
                  </span>
                  <span className="absolute left-4 top-4">
                    <Pill>{p.code}</Pill>
                  </span>
                </div>
                <div className="relative p-6">
                  <h3 className="font-display text-xl uppercase leading-tight tracking-wide text-white transition-colors duration-300 group-hover:text-brand-orange">
                    {p.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-gray-400">{p.tagline}</p>
                  <div className="mt-5 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-gray-300 transition-colors duration-300 group-hover:text-brand-orange">
                    View system
                    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12l-7.5 7.5M21 12H3" />
                    </svg>
                  </div>
                </div>
              </a>
            ))}
          </div>

          <Reveal className="mt-12">
            <TechRule>SIX SYSTEMS · ONE LOOP</TechRule>
          </Reveal>
        </Wrap>
      </section>

      {/* ====================================================== SOLUTIONS ==== */}
      <section className="relative overflow-hidden py-24 md:py-32">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(208,16,32,0.05),transparent_60%)]" />
        <Wrap className="relative">
          <div className="text-center">
            <Kicker className="!justify-center">Solutions</Kicker>
            <DisplayTitle className="mt-5">
              From waste, build materials<span className="text-brand-orange">.</span>
            </DisplayTitle>
          </div>

          <div className="mt-16 space-y-20">
            {SOLUTIONS.map((s, k) => {
              const flip = k % 2 === 1;
              return (
                <div
                  key={s.id}
                  className={`grid items-center gap-10 md:grid-cols-2 md:gap-16 ${
                    flip ? 'md:[&>*:first-child]:order-2' : ''
                  }`}
                >
                  <Reveal dir={flip ? 'right' : 'left'}>
                    <a
                      href="#/solutions"
                      className="interactive group relative block overflow-hidden rounded-2xl border border-white/10"
                    >
                      <img
                        src={s.image}
                        alt={s.title}
                        loading="lazy"
                        className="aspect-[16/10] w-full object-cover transition-transform duration-[1100ms] group-hover:scale-[1.05]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-tr from-black/70 via-transparent to-transparent" />
                      <span className="absolute bottom-4 left-5 font-display text-lg uppercase tracking-wide text-white">
                        Solution {s.index}
                      </span>
                      <span
                        className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white backdrop-blur-sm transition-all duration-300 group-hover:bg-brand-orange group-hover:border-brand-orange"
                      >
                        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12l-7.5 7.5M21 12H3" />
                        </svg>
                      </span>
                    </a>
                  </Reveal>

                  <Reveal dir={flip ? 'left' : 'right'} delay={120}>
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-brand-orange">Solution {s.index}</div>
                      <h3 className="mt-3 font-display text-3xl uppercase leading-tight tracking-wide text-white md:text-4xl">
                        {s.title}
                      </h3>
                      <p className="mt-3 text-sm italic text-brand-orange/90">“{s.tagline}”</p>
                      <p className="mt-5 text-sm leading-relaxed text-gray-300">{s.intro}</p>
                      <div className="mt-7 grid grid-cols-2 gap-x-6 gap-y-5">
                        {s.bullets.map((b) => (
                          <div key={b.title} className="border-t border-white/10 pt-3">
                            <div className="font-display text-base uppercase tracking-wide text-white">{b.title}</div>
                            <p className="mt-1 text-xs leading-relaxed text-gray-500">{b.text}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </Reveal>
                </div>
              );
            })}
          </div>
        </Wrap>
      </section>

      {/* ================================================== MARQUEE STRIP ==== */}
      <Marquee />

      {/* ================================================== MEGA PROJECTS ==== */}
      <section className="py-24 md:py-32">
        <Wrap>
          <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
            <div>
              <Kicker>Proven at scale</Kicker>
              <DisplayTitle className="mt-5">
                Mega projects,
                <br />
                real <span className="text-brand-orange">tonnage.</span>
              </DisplayTitle>
              <p className="mt-6 max-w-md text-sm leading-relaxed text-gray-300">
                NFLG systems produce the aggregates and mixes behind the Hong Kong–Zhuhai–Macao
                Bridge, China’s first nuclear-power concrete plants, and circular-economy parks that
                recycle a million tonnes of construction waste a year.
              </p>
              <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-10">
                <Reveal>
                  <div className="font-display text-4xl text-white md:text-5xl">
                    1,000,000<span className="text-brand-orange">t</span>
                    <span className="text-xl text-gray-500">/y</span>
                  </div>
                  <div className="mt-2 text-[10px] uppercase tracking-[0.2em] text-gray-500">C&D waste — Beijing Daxing park</div>
                </Reveal>
                <Reveal delay={100}>
                  <div className="font-display text-4xl text-white md:text-5xl">
                    600,000<span className="text-brand-orange">m³</span>
                  </div>
                  <div className="mt-2 text-[10px] uppercase tracking-[0.2em] text-gray-500">Recycled concrete output</div>
                </Reveal>
                <Reveal delay={200}>
                  <div className="font-display text-4xl text-white md:text-5xl">
                    2015<span className="text-brand-orange">→</span>
                  </div>
                  <div className="mt-2 text-[10px] uppercase tracking-[0.2em] text-gray-500">Aggregates for Hong Kong–Zhuhai–Macao Bridge</div>
                </Reveal>
                <Reveal delay={300}>
                  <div className="font-display text-4xl text-white md:text-5xl">
                    5×<span className="text-brand-orange">*</span>
                  </div>
                  <div className="mt-2 text-[10px] uppercase tracking-[0.2em] text-gray-500">Rotor life of V7 sand-making</div>
                </Reveal>
              </div>
            </div>

            <div className="grid gap-4">
              {[
                { img: IMG.m2015, cap: 'Hong Kong–Zhuhai–Macao Bridge · aggregates 2015' },
                { img: IMG.caseDaxing, cap: 'Beijing Daxing C&D recycling · 1 Mt/y' },
                { img: IMG.caseHebei, cap: 'Hebei green concrete solutions' },
              ].map((c, k) => (
                <Reveal key={c.cap} dir="right" delay={k * 120}>
                  <figure className="group relative overflow-hidden rounded-xl border border-white/10">
                    <img
                      src={c.img}
                      alt={c.cap}
                      loading="lazy"
                      className="h-44 w-full object-cover transition-transform duration-[1100ms] group-hover:scale-[1.04] md:h-48"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 to-transparent" />
                    <figcaption className="absolute bottom-3 left-4 right-4 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-white/85">
                      <span className="h-1 w-1 rounded-full bg-brand-orange" />
                      {c.cap}
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </Wrap>
      </section>

      {/* ========================================================= MILESTONE */}
      <section className="relative overflow-hidden border-y border-white/10 bg-black/30 py-24 md:py-28">
        <Wrap className="relative">
          <div className="flex items-end justify-between">
            <div>
              <Kicker>Since 1997</Kicker>
              <DisplayTitle className="mt-5">
                Three decades of
                <br />
                firsts<span className="text-brand-orange">.</span>
              </DisplayTitle>
            </div>
            <div className="hidden md:block">
              <GhostButton href="#/about" small>
                Full story
              </GhostButton>
            </div>
          </div>

          <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {MILESTONES.filter((m) => m.year !== '1980')
              .slice(0, 4)
              .map((m) => (
                <div key={m.year} className="group relative bg-[#0a0a0a] p-7">
                  <div className="font-display text-6xl text-outline transition-colors duration-300 group-hover:[-webkit-text-stroke-color:rgba(208,16,32,0.7)] md:text-7xl">
                    {m.year}
                  </div>
                  <h3 className="mt-4 font-display text-lg uppercase tracking-wide text-white">{m.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-gray-500">{m.note}</p>
                </div>
              ))}
          </div>
        </Wrap>
      </section>

      {/* ============================================================ NEWS === */}
      <section className="py-24 md:py-32">
        <Wrap>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <Kicker>Newsroom</Kicker>
              <DisplayTitle className="mt-5">
                What’s moving<span className="text-brand-orange">.</span>
              </DisplayTitle>
            </div>
            <GhostButton href="#/news" small>
              All news
            </GhostButton>
          </div>

          <div className="mt-12 divide-y divide-white/10 border-y border-white/10">
            {featuredNews.map((n, k) => (
              <a
                key={n.url}
                href={n.url}
                target="_blank"
                rel="noreferrer"
                onMouseEnter={() => audio.playHover()}
                onClick={() => audio.playClick()}
                className="interactive group flex items-baseline justify-between gap-6 py-6 transition-colors duration-300 hover:bg-white/[0.02] md:py-7"
              >
                <div className="flex min-w-0 items-baseline gap-5">
                  <span className="hidden shrink-0 font-mono text-[11px] text-gray-500 sm:block">{n.date}</span>
                  <span className="truncate text-[15px] font-medium text-white transition-colors duration-300 group-hover:text-brand-orange md:text-base">
                    {n.title}
                  </span>
                </div>
                <div className="flex shrink-0 items-center gap-4">
                  <Pill>{n.cat}</Pill>
                  <svg viewBox="0 0 24 24" className="h-4 w-4 text-gray-600 transition-all duration-300 group-hover:translate-x-1 group-hover:text-brand-orange" fill="none" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12l-7.5 7.5M21 12H3" />
                  </svg>
                </div>
              </a>
            ))}
          </div>
        </Wrap>
      </section>

      {/* ======================================================= FINAL CTA === */}
      <section className="relative flex min-h-[80vh] items-center justify-center overflow-hidden border-t border-white/10">
        <div className="absolute inset-0 tech-grid opacity-60" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(208,16,32,0.12),transparent_60%)]" />
        <BgWord className="left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-[24vw] opacity-[0.04] md:text-[16rem]">
          BUILD
        </BgWord>

        <div className="relative z-10 mx-auto max-w-4xl px-6 py-24 text-center">
          <Kicker className="!justify-center">{BRAND.motto}</Kicker>
          <h2 className="mt-8 font-display uppercase leading-[0.85] tracking-tight">
            <span className="block text-[13vw] text-outline sm:text-7xl md:text-8xl">Let’s</span>
            <span className="block text-[13vw] text-white sm:text-7xl md:text-8xl">
              build tomorrow<span className="text-brand-orange">.</span>
            </span>
          </h2>
          <p className="mx-auto mt-8 max-w-xl text-sm leading-relaxed text-gray-300 md:text-base">
            Tell us your material, your capacity and your site — we’ll engineer the mixing,
            crushing and recycling system that fits it. Or call us now, 24/7.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <GlowButton onClick={onEnquire}>Start your project</GlowButton>
            <GhostButton href="tel:+8659522905555">+86 595 2290 5555</GhostButton>
          </div>
          <div className="mt-14 font-display text-2xl tracking-[0.1em] text-white/90 md:text-3xl">
            400-887-7788<span className="ml-3 font-sans text-[10px] font-semibold uppercase tracking-[0.3em] text-gray-500">24h sales hotline</span>
          </div>
        </div>
      </section>
    </div>
  );
};

// --------------------------------------------------------------- marquee ----
function Marquee() {
  const words = ['Concrete', 'Asphalt', 'Sand Making', 'Crushing', 'Mortar', 'Recycling'];
  const row = [...words, ...words];
  return (
    <div className="relative overflow-hidden border-y border-white/10 bg-black/40 py-5 select-none" aria-hidden>
      <style>{`
        @keyframes marqueeScroll { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        .marquee-track { animation: marqueeScroll 34s linear infinite; }
      `}</style>
      <div className="marquee-track flex w-max items-center gap-10 whitespace-nowrap">
        {row.map((w, i) => (
          <span key={i} className="flex items-center gap-10 font-display text-2xl uppercase tracking-wide text-white/20">
            {w} <span className="text-brand-orange/50">●</span>
          </span>
        ))}
      </div>
    </div>
  );
}
