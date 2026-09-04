import React, { useEffect, useRef } from 'react';
import { IMG, SOLUTIONS } from '../content/data';
import { audio } from '../utils/audio';
import {
  BgWord,
  DisplayTitle,
  GhostButton,
  GlowButton,
  Kicker,
  Pill,
  Reveal,
  TechRule,
  useReveal,
  Wrap,
} from '../components/ui';

const CONFIGS = [
  ['0.1', 'Concrete plant'],
  ['0.2', 'Static crushing line'],
  ['0.3', 'Sand making & shaping'],
  ['0.4', 'Dry-mortar plant'],
  ['0.5', 'Asphalt + recycling'],
  ['0.6', 'Stabilized soil plant'],
] as const;

export const Solutions = ({ onEnquire, focusId }: { onEnquire: () => void; focusId?: string }) => {
  const reveal = useReveal<HTMLDivElement>();
  const doneFocus = useRef(false);

  useEffect(() => {
    if (focusId && !doneFocus.current) {
      doneFocus.current = true;
      const t = setTimeout(() => {
        document
          .getElementById(`solution-${focusId}`)
          ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
      return () => clearTimeout(t);
    }
  }, [focusId]);

  return (
    <div ref={reveal}>
      {/* header */}
      <section className="relative overflow-hidden pb-16 pt-36">
        <div className="absolute inset-0 tech-grid opacity-60" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(208,16,32,0.08),transparent_55%)]" />
        <BgWord className="right-[-4%] top-6 text-[24vw] opacity-[0.05] md:text-[16rem]">Green</BgWord>
        <Wrap className="relative">
          <Kicker>Solutions</Kicker>
          <DisplayTitle className="mt-6">
            The whole loop,
            <br />
            in one <span className="text-brand-orange">ecosystem.</span>
          </DisplayTitle>
          <p className="mt-7 max-w-2xl text-sm leading-relaxed text-gray-400 md:text-[15px]">
            NFLG solutions don’t stop at a machine. Material processing, engineering mixing and
            construction-waste treatment are designed as one circular building-materials ecology —
            from a single aggregate quarry to a fully digital green industrial park.
          </p>
        </Wrap>
      </section>

      {/* two solutions */}
      <section className="border-t border-white/10">
        <Wrap>
          {SOLUTIONS.map((s, k) => {
            const flip = k % 2 === 1;
            return (
              <div key={s.id} id={`solution-${s.id}`} className="scroll-mt-28 grid items-center gap-10 py-20 md:grid-cols-2 md:gap-16 md:py-28">
                <Reveal dir={flip ? 'right' : 'left'}>
                  <div className="group relative overflow-hidden rounded-2xl border border-white/10">
                    <img
                      src={s.image}
                      alt={s.title}
                      loading="lazy"
                      className="aspect-[4/3] w-full object-cover transition-transform duration-[1200ms] group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-tr from-black/75 via-transparent to-transparent" />
                    <div className="absolute left-6 top-6">
                      <Pill orange>Solution {s.index}</Pill>
                    </div>
                    <div className="absolute bottom-6 left-6 right-6">
                      <div className="font-display text-2xl uppercase leading-tight tracking-wide text-white md:text-3xl">
                        {s.title}
                      </div>
                      <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-brand-orange/90">
                        {s.tagline}
                      </div>
                    </div>
                  </div>
                </Reveal>

                <Reveal dir={flip ? 'left' : 'right'} delay={120}>
                  <div>
                    <Kicker>{k === 0 ? 'Waste → resource' : 'Materials → ecology'}</Kicker>
                    <h3 className="mt-4 font-display text-3xl uppercase leading-tight tracking-wide text-white md:text-5xl">
                      {s.title.split(' ').slice(0, 2).join(' ')}
                      <br />
                      {s.title.split(' ').slice(2).join(' ')}
                    </h3>
                    <p className="mt-5 text-sm leading-relaxed text-gray-300 md:text-[15px]">{s.intro}</p>
                    <div className="mt-7 space-y-4">
                      {s.bullets.map((b, bi) => (
                        <div key={b.title} className="flex gap-4">
                          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded border border-white/15 font-mono text-[10px] text-brand-orange">
                            0{bi + 1}
                          </span>
                          <div>
                            <div className="text-sm font-semibold text-white">{b.title}</div>
                            <p className="mt-0.5 text-xs leading-relaxed text-gray-500">{b.text}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </Reveal>
              </div>
            );
          })}
        </Wrap>
      </section>

      {/* circular ecology diagram */}
      <section className="relative overflow-hidden border-t border-white/10 py-24 md:py-32">
        <div className="absolute inset-0 bg-black/30" />
        <Wrap className="relative">
          <div className="grid items-center gap-14 lg:grid-cols-2">
            <div>
              <Kicker>Circular building materials</Kicker>
              <DisplayTitle className="mt-5">
                Six plants,
                <br />
                one closed <span className="text-brand-orange">flow.</span>
              </DisplayTitle>
              <p className="mt-6 max-w-md text-sm leading-relaxed text-gray-400">
                Pick any configuration 0.1 → 0.6. Each combination pairs aggregate production with
                the mixing and recycling plants that consume it — feedstock and product never leave
                the campus.
              </p>
              <div className="mt-9 grid grid-cols-2 gap-x-8 gap-y-5">
                {CONFIGS.map(([n, name]) => (
                  <div key={n} className="flex items-center gap-3">
                    <span className="font-display text-2xl text-brand-orange">{n}</span>
                    <span className="text-[13px] text-gray-300">{name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* rotating rings */}
            <Reveal dir="scale">
              <div className="relative mx-auto aspect-square w-full max-w-[420px]">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="font-display text-3xl uppercase tracking-wide text-white md:text-4xl">
                      Circular
                      <br />
                      ecology<span className="text-brand-orange">.</span>
                    </div>
                    <div className="mt-2 font-mono text-[9px] uppercase tracking-[0.3em] text-gray-500">
                      5G IoT · zero landfill
                    </div>
                  </div>
                </div>
                <div className="absolute inset-0 animate-spin rounded-full border border-dashed border-white/15 [animation-duration:38s]">
                  <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-orange" />
                </div>
                <div className="absolute inset-6 animate-spin rounded-full border border-white/10 [animation-direction:reverse] [animation-duration:26s]" />
                <div className="absolute inset-12 animate-spin rounded-full border border-dashed [animation-duration:48s]" style={{ borderColor: 'rgba(208,16,32,0.35)' }}>
                  <span className="absolute bottom-0 left-1/2 h-2 w-2 -translate-x-1/2 translate-y-1/2 rounded-full bg-white" />
                </div>
                {/* axis ticks */}
                <span className="absolute inset-0 rounded-full border border-white/5" />
              </div>
            </Reveal>
          </div>
        </Wrap>
      </section>

      {/* smart factory band */}
      <section className="border-t border-white/10">
        <Wrap className="py-20 md:py-28">
          <Reveal>
            <div className="grid items-center gap-12 overflow-hidden rounded-3xl border border-white/10 bg-[#0a0a0a] lg:grid-cols-[0.9fr_1.1fr]">
              <div className="relative h-64 w-full overflow-hidden lg:h-full lg:min-h-[420px]">
                <img src={IMG.factory} alt="NFLG smart manufacturing factory" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#0a0a0a]/80 lg:bg-gradient-to-r lg:from-transparent" />
                <div className="absolute bottom-5 left-5 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-white/85">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-orange" /> NFLG manufacturing base · 300,000+ m²
                </div>
              </div>
              <div className="p-8 lg:p-14">
                <Kicker>Smart factory</Kicker>
                <h3 className="mt-4 font-display text-3xl uppercase leading-tight tracking-wide text-white md:text-5xl">
                  Built to be <span className="text-brand-orange">run.</span>
                </h3>
                <p className="mt-5 max-w-xl text-sm leading-relaxed text-gray-400">
                  Every plant is engineered inside NFLG’s own manufacturing base, then handed over
                  with remote control and 5G-based IoT. Dual-computer synchronization, digital
                  workshops and a worldwide after-sales network keep production running — from the
                  first pour to 20 years on.
                </p>
                <div className="mt-8 grid grid-cols-3 gap-6">
                  {[
                    ['R&D', '≥ 25% of staff'],
                    ['Patents', '1,200+'],
                    ['Base', '300,000+ m²'],
                  ].map(([v, l]) => (
                    <div key={l}>
                      <div className="font-display text-xl text-white md:text-2xl">{v}</div>
                      <div className="mt-1 font-mono text-[9px] uppercase tracking-[0.16em] text-gray-500">{l}</div>
                    </div>
                  ))}
                </div>
                <div className="mt-10 flex flex-wrap gap-4">
                  <GlowButton small onClick={onEnquire}>
                    Plan my plant
                  </GlowButton>
                  <GhostButton small href="https://en.nflg.com/">
                    Official site ↗
                  </GhostButton>
                </div>
              </div>
            </div>
          </Reveal>
        </Wrap>
      </section>

      {/* band images */}
      <section className="border-t border-white/10">
        <Wrap className="py-16 md:py-24">
          <div className="grid gap-5 md:grid-cols-3">
            {[
              { img: IMG.caseDaxing, cap: 'Beijing Daxing · 1,000,000 t/y' },
              { img: IMG.greenHero, cap: 'Green intelligent industrial park' },
              { img: IMG.caseHebei, cap: 'Hebei · circular concrete solutions' },
            ].map((c) => (
              <figure key={c.cap} className="group relative overflow-hidden rounded-xl border border-white/10">
                <img src={c.img} alt={c.cap} loading="lazy" className="h-56 w-full object-cover transition-transform duration-[1100ms] group-hover:scale-[1.05]" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <figcaption className="absolute bottom-3 left-4 font-mono text-[10px] uppercase tracking-[0.18em] text-white/90">
                  {c.cap}
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="mt-12">
            <TechRule>WASTE IN · MATERIAL OUT</TechRule>
          </div>
        </Wrap>
      </section>
    </div>
  );
};
