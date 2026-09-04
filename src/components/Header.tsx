import React, { useEffect, useRef, useState } from 'react';
import { CONTACT, DROPDOWN, HEADER_NAV } from '../content/data';
import { audio } from '../utils/audio';
import { cx } from './ui';

export function getRoute(): string {
  const h = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  return h || 'home';
}

export const Header = ({ onEnquire }: { onEnquire: () => void }) => {
  const [route, setRoute] = useState<string>(getRoute());
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mega, setMega] = useState(false);
  const [mobileSub, setMobileSub] = useState(false);
  const megaRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    const onHash = () => {
      setRoute(getRoute());
      setMenuOpen(false);
      setMega(false);
    };
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('hashchange', onHash);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener('hashchange', onHash);
      window.removeEventListener('scroll', onScroll);
      window.clearTimeout(closeTimer.current);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  // Close the mega menu when clicking outside.
  useEffect(() => {
    if (!mega) return;
    const onDoc = (e: MouseEvent) => {
      if (megaRef.current && !megaRef.current.contains(e.target as Node)) setMega(false);
    };
    document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  }, [mega]);

  const megaActive = route === 'products' || route === 'solutions';
  const openMega = () => {
    audio.playClick();
    window.clearTimeout(closeTimer.current);
    setMega(true);
  };
  const scheduleClose = () => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setMega(false), 160);
  };

  const megaItem = (label: string, to: string, key: string, code?: string) => (
    <a
      key={key}
      href={to}
      onMouseEnter={() => audio.playHover()}
      onClick={() => audio.playClick()}
      className="interactive group flex min-h-[44px] items-center gap-3 rounded-md px-4 text-left text-[15px] font-medium text-gray-200 transition-colors duration-150 hover:bg-white/[0.06] hover:text-white"
    >
      {code && (
        <span className="w-6 shrink-0 font-mono text-[11px] text-white/30 group-hover:text-brand-orange">
          {code}
        </span>
      )}
      <span className="flex-1 leading-snug">{label}</span>
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 -translate-x-1 text-white/20 transition-all duration-200 group-hover:translate-x-0 group-hover:text-brand-orange" fill="none" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12l-7.5 7.5M21 12H3" />
      </svg>
    </a>
  );

  const megaCodes: Record<string, string> = {
    concrete: '01', asphalt: '02', 'dry-mortar': '03', sand: '04', mobile: '05', static: '06',
  };

  return (
    <>
      <header
        className={cx(
          'fixed inset-x-0 top-0 z-[90] transition-all duration-500',
          scrolled || menuOpen
            ? 'border-b border-white/10 bg-[#050505]/80 backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent'
        )}
      >
        <div className="mx-auto flex h-20 w-full max-w-[1600px] items-center justify-between gap-6 px-6 md:px-10">
          {/* Logo (links home) */}
          <a
            href="#/home"
            onClick={() => audio.playClick()}
            onMouseEnter={() => audio.playHover()}
            className="interactive flex shrink-0 items-center gap-3 py-2"
            aria-label="NFLG — home"
          >
            <img
              src="/img/logo.png"
              alt="NFLG"
              className="h-8 w-auto object-contain md:h-9"
              onError={(e) => {
                const t = e.currentTarget;
                if (!t.dataset.fbk) {
                  t.dataset.fbk = '1';
                  t.style.display = 'none';
                }
              }}
            />
          </a>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-1 lg:flex">
            {/* Products & Solutions mega */}
            <div
              ref={megaRef}
              className="relative"
              onMouseEnter={openMega}
              onMouseLeave={scheduleClose}
            >
              <button
                type="button"
                onClick={() => setMega((v) => !v)}
                onMouseEnter={() => audio.playHover()}
                className={cx(
                  'interactive flex h-11 items-center gap-2 rounded-md px-4 text-[16px] font-semibold tracking-wide transition-colors duration-200',
                  megaActive || mega ? 'text-brand-orange' : 'text-gray-100 hover:text-white'
                )}
              >
                {DROPDOWN.headline}
                <svg
                  viewBox="0 0 24 24"
                  className={cx('h-4 w-4 transition-transform duration-300', mega ? 'rotate-180' : '')}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                </svg>
              </button>

              {/* panel */}
              <div
                className={cx(
                  'absolute left-0 top-full z-[95] mt-2 w-[680px] origin-top-left overflow-hidden rounded-2xl border border-white/10 bg-[#0a0a0a]/95 shadow-2xl backdrop-blur-2xl transition-all duration-200',
                  mega ? 'pointer-events-auto translate-y-0 opacity-100' : 'pointer-events-none -translate-y-2 opacity-0'
                )}
              >
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-orange/70 to-transparent" />
                <div className="grid grid-cols-[1.15fr_0.85fr]">
                  {/* Equipment */}
                  <div className="p-3">
                    <div className="px-4 pb-2 pt-1 font-mono text-[10px] uppercase tracking-[0.3em] text-white/40">
                      Equipment
                    </div>
                    <div className="grid grid-cols-1 gap-0.5">
                      {DROPDOWN.equipment.map((it) =>
                        megaItem(it.label, it.to, it.to, megaCodes[it.to.split('/').pop() || ''])
                      )}
                    </div>
                  </div>
                  {/* Solutions */}
                  <div className="border-l border-white/10 bg-black/20 p-3">
                    <div className="px-4 pb-2 pt-1 font-mono text-[10px] uppercase tracking-[0.3em] text-white/40">
                      Solutions
                    </div>
                    <div className="flex flex-col gap-0.5">
                      {DROPDOWN.solutions.map((it, i) =>
                        megaItem(it.label, it.to, it.to, `S0${i + 1}`)
                      )}
                    </div>
                    <div className="mx-4 mt-2 border-t border-white/10 pt-4">
                      <a
                        href="#/products"
                        className="interactive block text-[13px] text-white/50 transition-colors hover:text-brand-orange"
                      >
                        Browse all systems →
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* plain top links */}
            {HEADER_NAV.map((n) => (
              <a
                key={n.id}
                href={`#/${n.id}`}
                onMouseEnter={() => audio.playHover()}
                onClick={() => audio.playClick()}
                className={cx(
                  'interactive relative flex h-11 items-center rounded-md px-4 text-[16px] font-semibold tracking-wide transition-colors duration-200',
                  route === n.id ? 'text-brand-orange' : 'text-gray-100 hover:bg-white/[0.04] hover:text-white'
                )}
              >
                {n.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                audio.playClick();
                onEnquire();
              }}
              onMouseEnter={() => audio.playHover()}
              className="interactive hidden items-center gap-2 rounded-md bg-brand-orange px-6 py-3 text-[13px] font-bold uppercase tracking-[0.14em] text-white shadow-glow transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_30px_rgba(208,16,32,0.65)] sm:inline-flex"
            >
              Get a Quote
            </button>

            {/* Hamburger */}
            <button
              type="button"
              aria-label="Menu"
              onClick={() => {
                audio.playClick();
                setMenuOpen((v) => !v);
              }}
              className="interactive flex h-12 w-12 items-center justify-center rounded-full border border-white/15 text-white lg:hidden"
            >
              <div className="relative flex h-3.5 w-5 flex-col justify-between">
                <span className={cx('h-[1.5px] w-full bg-current transition-transform duration-300', menuOpen && 'translate-y-[6px] rotate-45')} />
                <span className={cx('h-[1.5px] w-full bg-current transition-opacity duration-300', menuOpen && 'opacity-0')} />
                <span className={cx('h-[1.5px] w-full bg-current transition-transform duration-300', menuOpen && '-translate-y-[7px] -rotate-45')} />
              </div>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile full-screen menu */}
      <div
        className={cx(
          'fixed inset-0 z-[80] flex flex-col justify-between overflow-y-auto bg-[#050505]/95 px-7 pb-10 pt-28 backdrop-blur-2xl transition-all duration-500 lg:hidden',
          menuOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        )}
      >
        <nav className="flex flex-col">
          {/* mega toggle */}
          <button
            type="button"
            onClick={() => {
              audio.playClick();
              setMobileSub((v) => !v);
            }}
            className={cx(
              'interactive flex items-center justify-between border-b border-white/10 py-5 text-left',
              mobileSub ? 'text-brand-orange' : 'text-white'
            )}
          >
            <span className="font-display text-3xl uppercase tracking-wide">Products & Solutions</span>
            <svg viewBox="0 0 24 24" className={cx('h-5 w-5 transition-transform duration-300', mobileSub ? 'rotate-180' : '')} fill="none" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
            </svg>
          </button>

          <div className={cx('overflow-hidden transition-all duration-500', mobileSub ? 'max-h-[900px] opacity-100' : 'max-h-0 opacity-0')}>
            <div className="py-4">
              <div className="mb-1 font-mono text-[10px] uppercase tracking-[0.3em] text-white/40">Equipment</div>
              {DROPDOWN.equipment.map((it) => (
                <a
                  key={it.to}
                  href={it.to}
                  onClick={() => audio.playClick()}
                  className="interactive flex min-h-[46px] items-center gap-3 border-b border-white/5 py-3 text-[15px] text-gray-200"
                >
                  <span className="w-6 font-mono text-[11px] text-white/30">{megaCodes[it.to.split('/').pop() || '']}</span>
                  {it.label}
                </a>
              ))}
              <div className="mb-1 mt-4 font-mono text-[10px] uppercase tracking-[0.3em] text-white/40">Solutions</div>
              {DROPDOWN.solutions.map((it) => (
                <a
                  key={it.to}
                  href={it.to}
                  onClick={() => audio.playClick()}
                  className="interactive flex min-h-[46px] items-center gap-3 border-b border-white/5 py-3 text-[15px] text-gray-200"
                >
                  {it.label}
                </a>
              ))}
            </div>
          </div>

          {HEADER_NAV.map((n) => (
            <a
              key={n.id}
              href={`#/${n.id}`}
              onClick={() => audio.playClick()}
              className={cx(
                'interactive border-b border-white/10 py-5 font-display text-3xl uppercase tracking-wide',
                route === n.id ? 'text-brand-orange' : 'text-white'
              )}
            >
              {n.label}
            </a>
          ))}
        </nav>

        <div className="space-y-4 pt-8">
          <a
            href={CONTACT.salesTelHref}
            className="interactive flex items-center gap-3 font-mono text-sm tracking-[0.2em] text-gray-300"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-brand-orange" />
            {CONTACT.salesTel} <span className="text-white/30">·</span> {CONTACT.hotline400}
          </a>
          <button
            type="button"
            onClick={() => {
              audio.playClick();
              setMenuOpen(false);
              onEnquire();
            }}
            className="interactive inline-flex w-full items-center justify-center rounded-md bg-brand-orange px-8 py-4 text-sm font-bold uppercase tracking-[0.2em] text-white shadow-glow"
          >
            Get a Quote
          </button>
        </div>
      </div>
    </>
  );
};
