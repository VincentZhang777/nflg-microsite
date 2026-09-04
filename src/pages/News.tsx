import React, { useMemo, useState } from 'react';
import { NEWS, NEWS_CATS } from '../content/data';
import { audio } from '../utils/audio';
import {
  BgWord,
  DisplayTitle,
  GhostButton,
  Kicker,
  Pill,
  Reveal,
  TechRule,
  useReveal,
  Wrap,
} from '../components/ui';

export const News = () => {
  const reveal = useReveal<HTMLDivElement>();
  const [cat, setCat] = useState<string>('All');
  const items = useMemo(() => (cat === 'All' ? NEWS : NEWS.filter((n) => n.cat === cat)), [cat]);
  const [featured, ...rest] = items;

  return (
    <div ref={reveal}>
      <section className="relative overflow-hidden pb-12 pt-36">
        <div className="absolute inset-0 tech-grid opacity-60" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(208,16,32,0.08),transparent_55%)]" />
        <BgWord className="right-[-4%] top-6 text-[24vw] opacity-[0.05] md:text-[16rem]">News</BgWord>
        <Wrap className="relative">
          <Kicker>The latest</Kicker>
          <DisplayTitle className="mt-6">
            Newsroom<span className="text-brand-orange">.</span>
          </DisplayTitle>
          <p className="mt-7 max-w-2xl text-sm leading-relaxed text-gray-400 md:text-[15px]">
            Product launches, projects in motion and people behind the machines. Every article links
            to the original post on the official NFLG English site.
          </p>

          {/* filters */}
          <div className="mt-9 flex flex-wrap gap-2.5">
            {NEWS_CATS.map((c) => (
              <button
                key={c}
                type="button"
                onMouseEnter={() => audio.playHover()}
                onClick={() => {
                  audio.playClick();
                  setCat(c);
                }}
                className={`interactive rounded-full border px-4 py-2 font-mono text-[10px] uppercase tracking-[0.18em] transition-colors duration-300 ${
                  cat === c
                    ? 'border-brand-orange bg-brand-orange/10 text-brand-orange'
                    : 'border-white/15 text-gray-300 hover:border-white/40 hover:text-white'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </Wrap>
      </section>

      <section className="border-t border-white/10 pb-24">
        <Wrap>
          {/* featured */}
          {featured && (
            <Reveal>
              <a
                href={featured.url}
                target="_blank"
                rel="noreferrer"
                onMouseEnter={() => audio.playHover()}
                onClick={() => audio.playClick()}
                className="interactive group mt-12 block overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] p-8 transition-colors duration-300 hover:border-brand-orange/40 md:p-12"
              >
                <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
                  <div className="max-w-3xl">
                    <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.26em]">
                      <span className="text-brand-orange">Featured</span>
                      <span className="text-white/30">/</span>
                      <span className="text-gray-500">{featured.date}</span>
                    </div>
                    <h2 className="mt-5 font-display text-3xl uppercase leading-[1.05] tracking-wide text-white transition-colors duration-300 group-hover:text-brand-orange md:text-5xl">
                      {featured.title}
                    </h2>
                  </div>
                  <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-white/20 transition-all duration-300 group-hover:bg-brand-orange group-hover:border-brand-orange">
                    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.6}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12l-7.5 7.5M21 12H3" />
                    </svg>
                  </span>
                </div>
              </a>
            </Reveal>
          )}

          {/* list */}
          <div className="mt-14 divide-y divide-white/10 border-y border-white/10">
            {rest.map((n, k) => (
              <a
                key={n.url}
                href={n.url}
                target="_blank"
                rel="noreferrer"
                onMouseEnter={() => audio.playHover()}
                onClick={() => audio.playClick()}
                className="interactive group flex items-center justify-between gap-8 py-7 transition-colors duration-300 hover:bg-white/[0.02]"
              >
                <div className="flex min-w-0 items-center gap-6">
                  <span className="hidden shrink-0 font-display text-2xl text-white/15 transition-colors duration-300 group-hover:text-brand-orange sm:block">
                    0{k + 2}
                  </span>
                  <div className="min-w-0">
                    <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em] text-gray-500">
                      {n.date}
                      <span className="hidden text-white/20 sm:inline">/</span>
                      <span className="hidden sm:inline">{n.cat}</span>
                    </div>
                    <h3 className="mt-2 truncate text-[15px] font-medium text-white transition-colors duration-300 group-hover:text-brand-orange md:text-lg">
                      {n.title}
                    </h3>
                  </div>
                </div>
                <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0 text-gray-600 transition-all duration-300 group-hover:translate-x-1 group-hover:text-brand-orange" fill="none" stroke="currentColor" strokeWidth={1.8}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12l-7.5 7.5M21 12H3" />
                </svg>
              </a>
            ))}
          </div>

          {/* more */}
          <div className="mt-14">
            <TechRule>More stories on the official site</TechRule>
            <div className="mt-10 flex justify-center">
              <GhostButton href="https://en.nflg.com/news.htm">Browse full newsroom ↗</GhostButton>
            </div>
          </div>
        </Wrap>
      </section>
    </div>
  );
};
