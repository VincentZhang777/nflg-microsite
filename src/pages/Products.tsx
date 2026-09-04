import React, { useEffect, useRef } from 'react';
import { PRODUCT_LINES, type ProductLine } from '../content/data';
import { audio } from '../utils/audio';
import {
  BgWord,
  DisplayTitle,
  GhostButton,
  GlowButton,
  Kicker,
  Reveal,
  TechRule,
  useReveal,
  Wrap,
} from '../components/ui';

const ProductRow = ({ p, flip, onEnquire }: { p: ProductLine; flip: boolean; onEnquire: () => void }) => {
  return (
    <div id={`product-${p.id}`} className="scroll-mt-28 py-20 md:py-28">
      <div className={`grid items-center gap-12 lg:grid-cols-2 lg:gap-16 ${flip ? 'lg:[&>*:first-child]:order-2' : ''}`}>
        {/* visual */}
        <Reveal dir={flip ? 'right' : 'left'}>
          <div className="relative">
            <BgWord className="left-[-4%] top-[-14%] text-[11rem] opacity-[0.10] md:text-[15rem]">
              {p.index}
            </BgWord>
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-black shadow-2xl">
              <img
                src={p.image}
                alt={p.title}
                loading="lazy"
                className="aspect-[4/3] w-full object-contain"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-black/50 via-transparent to-transparent" />
              <span className="absolute left-5 top-5 font-mono text-[10px] uppercase tracking-[0.28em] text-white/80">
                Series <span style={{ color: p.accent }}>{p.code}</span>
              </span>
              {/* corner brackets */}
              <span className="absolute left-5 top-14 h-4 w-4 border-l border-t border-brand-orange" />
              <span className="absolute bottom-5 right-5 h-4 w-4 border-b border-r border-brand-orange" />
              <div className="absolute bottom-5 left-5 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-white/90">
                <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: p.accent }} />
                System {p.index} of 06
              </div>
            </div>
            {/* quick metrics under image */}
            <div className="mt-5 grid grid-cols-3 divide-x divide-white/10 rounded-xl border border-white/10 bg-black/40">
              {p.metrics.map((m) => (
                <div key={m.label} className="px-4 py-3">
                  <div className="font-display text-lg text-white md:text-xl">{m.value}</div>
                  <div className="mt-0.5 text-[9px] uppercase tracking-[0.14em] text-gray-500">{m.label}</div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* info */}
        <Reveal dir={flip ? 'left' : 'right'} delay={100}>
          <div>
            <div className="flex items-center gap-3">
              <span className="font-mono text-[11px] tracking-[0.2em]" style={{ color: p.accent }}>
                {p.index} / {p.code}
              </span>
              <span className="h-px w-10 bg-white/20" />
            </div>
            <h2 className="mt-4 font-display text-4xl uppercase leading-[0.92] tracking-tight text-white md:text-6xl">
              {p.title}
            </h2>
            <p className="mt-4 max-w-xl text-sm italic text-white/80 md:text-[15px]">“{p.tagline}”</p>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-gray-400 md:text-[15px]">{p.intro}</p>

            {/* features */}
            <ul className="mt-7 max-w-xl space-y-2.5">
              {p.features.map((f) => (
                <li key={f} className="flex items-start gap-3 text-sm text-gray-300">
                  <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center" style={{ color: p.accent }}>
                    <svg viewBox="0 0 12 12" className="h-3 w-3" fill="currentColor">
                      <rect x="1" y="1" width="10" height="10" transform="rotate(45 6 6)" />
                    </svg>
                  </span>
                  {f}
                </li>
              ))}
            </ul>

            {/* spec table */}
            <div className="mt-8 max-w-xl overflow-hidden rounded-xl border border-white/10">
              {p.spec.map((row, i) => (
                <div
                  key={row.label}
                  className={`flex items-baseline justify-between gap-6 px-4 py-2.5 text-[13px] ${
                    i % 2 ? 'bg-white/[0.02]' : ''
                  }`}
                >
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-gray-500">{row.label}</span>
                  <span className="text-right font-medium text-white">{row.value}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <GlowButton small onClick={onEnquire}>
                Request quote
              </GlowButton>
              <GhostButton small href={p.url}>
                Official spec sheet ↗
              </GhostButton>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
};

export const Products = ({ onEnquire, focusId }: { onEnquire: () => void; focusId?: string }) => {
  const reveal = useReveal<HTMLDivElement>();
  const done = useRef(false);

  useEffect(() => {
    if (focusId && !done.current) {
      done.current = true;
      const t = setTimeout(() => {
        document.getElementById(`product-${focusId}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
      return () => clearTimeout(t);
    }
  }, [focusId]);

  return (
    <div ref={reveal} className="relative">
      {/* header */}
      <section className="relative overflow-hidden pb-10 pt-36">
        <div className="absolute inset-0 tech-grid opacity-60" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(208,16,32,0.08),transparent_55%)]" />
        <BgWord className="right-[-3%] top-8 text-[24vw] opacity-[0.05] md:text-[15rem]">Systems</BgWord>
        <Wrap className="relative">
          <Kicker>Products & solutions</Kicker>
          <DisplayTitle className="mt-6">
            Six systems.
            <br />
            One material <span className="text-brand-orange">loop.</span>
          </DisplayTitle>
          <div className="mt-7 flex max-w-2xl flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <p className="max-w-xl text-sm leading-relaxed text-gray-400 md:text-[15px]">
              From raw aggregate to finished concrete, asphalt and mortar — mixing, shaping, crushing
              and recycling equipment, engineered as one integrated flow. Every series below links to
              the official specification sheet.
            </p>
          </div>

          {/* jump chips */}
          <div className="mt-10 flex flex-wrap gap-2.5">
            {PRODUCT_LINES.map((p) => (
              <a
                key={p.id}
                href={`#/products/${p.id}`}
                onMouseEnter={() => audio.playHover()}
                onClick={() => audio.playClick()}
                className="interactive group flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-gray-300 transition-colors duration-300 hover:border-brand-orange hover:text-brand-orange"
              >
                <span className="text-white/40 group-hover:text-brand-orange">{p.index}</span>
                {p.title}
              </a>
            ))}
          </div>
        </Wrap>
      </section>

      {/* rows */}
      <section className="border-t border-white/10">
        <Wrap>
          {PRODUCT_LINES.map((p, i) => (
            <div key={p.id}>
              {i > 0 && <TechRule>{`0${i + 1} / ${p.code}`}</TechRule>}
              <ProductRow p={p} flip={i % 2 === 1} onEnquire={onEnquire} />
            </div>
          ))}
        </Wrap>
      </section>

      {/* bottom cta */}
      <section className="relative overflow-hidden border-t border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,rgba(208,16,32,0.08),transparent_55%)]" />
        <Wrap className="flex flex-col items-center py-20 text-center md:py-24">
          <Reveal dir="scale">
            <h2 className="font-display text-4xl uppercase leading-none tracking-tight text-white md:text-6xl">
              Not sure which system<span className="text-brand-orange">?</span>
            </h2>
            <p className="mx-auto mt-5 max-w-lg text-sm leading-relaxed text-gray-400">
              Describe your aggregate, capacity and end-product — our engineers will match the right
              plant in one conversation.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <GlowButton onClick={onEnquire}>Talk to an engineer</GlowButton>
            </div>
          </Reveal>
        </Wrap>
      </section>
    </div>
  );
};
