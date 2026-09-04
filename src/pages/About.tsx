import React from 'react';
import { BRAND, HONORS, IMG, MILESTONES, STATS } from '../content/data';
import {
  BgWord,
  DisplayTitle,
  GlowButton,
  Kicker,
  Pill,
  Reveal,
  useReveal,
  Wrap,
} from '../components/ui';

const TimelineItem = ({ m, k }: { m: (typeof MILESTONES)[number]; k: number; key?: React.Key }) => {
  const hasImg = Boolean(m.image);
  return (
    <div className="grid gap-5 md:grid-cols-[7rem_1fr]">
      {/* year */}
      <Reveal dir="left" delay={k % 2 ? 0 : 60}>
        <div className="flex items-baseline gap-3 md:block">
          <span className="font-display text-5xl text-white md:text-6xl">
            <span className={k % 2 === 0 ? '' : 'text-outline'}>{m.year}</span>
          </span>
        </div>
      </Reveal>
      {/* card */}
      <Reveal dir="right" delay={k % 2 ? 60 : 0}>
        <div className="relative mb-10 ml-1 rounded-xl border border-white/10 bg-white/[0.02] p-6 md:ml-6">
          <span className="absolute -left-px top-8 h-px w-6 bg-brand-orange/60 md:-left-6" />
          <div className="flex flex-col gap-5 sm:flex-row">
            {hasImg && (
              <img
                src={m.image}
                alt={`NFLG ${m.year}`}
                loading="lazy"
                className="h-28 w-full shrink-0 rounded-lg object-cover sm:h-24 sm:w-40"
              />
            )}
            <div>
              <div className="font-display text-lg uppercase tracking-wide text-white">{m.title}</div>
              <p className="mt-2 text-[13px] leading-relaxed text-gray-400">{m.note}</p>
            </div>
          </div>
        </div>
      </Reveal>
    </div>
  );
};

export const About = ({ onEnquire }: { onEnquire: () => void }) => {
  const reveal = useReveal<HTMLDivElement>();
  const timeline = MILESTONES.filter((m) => m.year !== '1980');

  return (
    <div ref={reveal}>
      {/* header */}
      <section className="relative overflow-hidden pb-12 pt-36">
        <div className="absolute inset-0 tech-grid opacity-60" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(208,16,32,0.08),transparent_55%)]" />
        <BgWord className="right-[-4%] top-4 text-[24vw] opacity-[0.05] md:text-[16rem]">1997</BgWord>
        <Wrap className="relative">
          <Kicker>About {BRAND.wordmarkA}</Kicker>
          <DisplayTitle className="mt-6">
            {BRAND.wordmarkB}
            <br />
            <span className="text-brand-orange">Machinery.</span>
          </DisplayTitle>
          <div className="mt-8 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <p className="max-w-xl text-sm leading-relaxed text-gray-300 md:text-[15px]">
              {BRAND.legal} — NFLG — was founded in {BRAND.founded} in Quanzhou, China, and listed on
              the Shanghai Stock Exchange main board in 2022. Three sectors, one ambition:{' '}
              <span className="text-white">material processing, engineering mixing and solid-waste
              treatment</span>, engineered toward a safer, greener, more efficient and smarter future.
            </p>
            <Pill orange className="shrink-0">{BRAND.stock} · SSE main board</Pill>
          </div>
        </Wrap>
      </section>

      {/* story + image */}
      <section className="border-t border-white/10">
        <Wrap className="py-20 md:py-28">
          <div className="grid items-center gap-14 lg:grid-cols-[0.95fr_1.05fr]">
            <Reveal dir="left">
              <div className="relative overflow-hidden rounded-2xl border border-white/10">
                <img src={IMG.factory} alt="NFLG factory" loading="lazy" className="aspect-[4/3] w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-tr from-black/60 to-transparent" />
                <div className="absolute bottom-5 left-5 font-mono text-[10px] uppercase tracking-[0.22em] text-white/90">
                  Manufacturing base · 300,000+ m²
                </div>
              </div>
              <div className="mt-5 grid grid-cols-3 divide-x divide-white/10 rounded-xl border border-white/10 bg-black/40">
                {STATS.slice(0, 3).map((s) => (
                  <div key={s.label} className="px-4 py-4">
                    <div className="font-display text-xl text-white">{s.value}</div>
                    <div className="mt-1 text-[9px] uppercase tracking-[0.14em] text-gray-500">{s.label}</div>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal dir="right" delay={100}>
              <div>
                <Kicker>Who we are</Kicker>
                <h3 className="mt-4 font-display text-3xl uppercase leading-tight tracking-wide text-white md:text-5xl">
                  One closed loop,
                  <br />
                  built <span className="text-brand-orange">to last.</span>
                </h3>
                <div className="mt-6 space-y-5 text-sm leading-relaxed text-gray-400 md:text-[15px]">
                  <p>
                    “{BRAND.headline}” is not a slogan — it is the brief. NFLG engineers the whole
                    chain of making building materials: crushing and shaping aggregate, mixing
                    concrete, asphalt and mortar, and turning construction waste back into saleable
                    aggregate and mixes.
                  </p>
                  <p>
                    A national enterprise technology R&D center, an intelligent-equipment research
                    institute and a post-doctoral research station sit behind 1,200+ authorized
                    patents — and more than {STATS[4].value} countries run on the results.
                  </p>
                </div>
                <div className="mt-8 flex flex-wrap gap-2.5">
                  {BRAND.sectors.map((s, i) => (
                    <span key={s} className="flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-gray-300">
                      <span className="text-brand-orange">0{i + 1}</span> {s}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </Wrap>
      </section>

      {/* numbers band */}
      <section className="border-y border-white/10 bg-black/30">
        <Wrap className="grid grid-cols-2 gap-x-6 gap-y-10 py-14 sm:grid-cols-3 lg:grid-cols-6">
          {STATS.map((s, k) => (
            <Reveal key={s.label} delay={k * 70}>
              <div>
                <div className="font-display text-4xl text-white">{s.value}</div>
                <div className="mt-1 font-mono text-[9px] uppercase tracking-[0.2em] text-gray-500">{s.label}</div>
              </div>
            </Reveal>
          ))}
        </Wrap>
      </section>

      {/* timeline */}
      <section className="relative py-20 md:py-28">
        <Wrap className="relative">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <Kicker>Milestones</Kicker>
              <DisplayTitle className="mt-5">
                The road so <span className="text-brand-orange">far.</span>
              </DisplayTitle>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-gray-500 md:text-right">
              Firsts that became the industry standard — from China’s first twin-spiral plant to the
              country’s first hot-mix asphalt recycling line.
            </p>
          </div>

          <div className="mt-16 space-y-2">
            {timeline.map((m, k) => (
              <TimelineItem key={m.year} m={m} k={k} />
            ))}
          </div>
        </Wrap>
      </section>

      {/* honors */}
      <section className="relative overflow-hidden border-y border-white/10 bg-black/30 py-20 md:py-24">
        <Wrap className="relative">
          <Kicker light>Recognition</Kicker>
          <DisplayTitle className="mt-5">
            150+ honors &<br />
            counting<span className="text-brand-orange">.</span>
          </DisplayTitle>
          <div className="mt-12 grid gap-x-12 gap-y-4 md:grid-cols-2">
            {HONORS.map((h, i) => (
              <Reveal key={h} delay={(i % 5) * 60}>
                <div className="flex items-start gap-4 border-b border-white/8 py-3">
                  <span className="font-mono text-[11px] text-brand-orange">0{i + 1}</span>
                  <span className="text-sm text-gray-200">{h}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </Wrap>
      </section>

      {/* motto */}
      <section className="relative flex flex-col items-center justify-center overflow-hidden py-28 text-center md:py-40">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(208,16,32,0.10),transparent_60%)]" />
        <BgWord className="text-[22vw] opacity-[0.05] md:text-[12rem]">NFLG</BgWord>
        <Wrap className="relative">
          <Reveal dir="scale">
            <div className="font-mono text-sm uppercase tracking-[0.4em] text-brand-orange">Culture</div>
            <h2 className="mx-auto mt-8 max-w-5xl font-display text-4xl uppercase leading-[1.02] tracking-wide text-white sm:text-5xl md:text-6xl">
              {BRAND.motto}
            </h2>
            <div className="mx-auto mt-10 flex max-w-3xl items-center gap-4">
              <span className="h-px flex-1 bg-gradient-to-r from-transparent to-white/25" />
              <span className="text-center font-mono text-sm uppercase tracking-[0.3em] text-white/75 sm:text-base md:text-lg">
                DOING IT RIGHT, EVERY DAY, FOR 30 YEARS
              </span>
              <span className="h-px flex-1 bg-gradient-to-l from-transparent to-white/25" />
            </div>
            <div className="mt-10 flex justify-center">
              <GlowButton onClick={onEnquire}>Work with NFLG</GlowButton>
            </div>
          </Reveal>
        </Wrap>
      </section>
    </div>
  );
};
