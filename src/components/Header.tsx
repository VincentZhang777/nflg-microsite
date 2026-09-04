import React, { useEffect, useRef, useState } from 'react';
import { CONTACT, DROPDOWN, HEADER_NAV, PRODUCT_LINES, SOLUTIONS } from '../content/data';
import { audio } from '../utils/audio';
import { cx } from './ui';

// Entries for the live-preview mega menu: each row pairs a label with its hero image.
interface MegaEntry {
  label: string;
  to: string;
  id: string;
  code: string;
  image: string;
  tagline: string;
}

const MEGA_ENTRIES: MegaEntry[] = [
  ...DROPDOWN.equipment.map((it) => {
    const id = it.to.split('/').pop() || '';
    const p = PRODUCT_LINES.find((x) => x.id === id);
    return {
      label: it.label,
      to: it.to,
      id,
      code: p?.code || '—',
      image: p?.image || '',
      tagline: p?.tagline || '',
    };
  }),
  ...DROPDOWN.solutions.map((it, i) => {
    const id = it.to.split('/').pop() || '';
    const s = SOLUTIONS.find((x) => x.id === id);
    return {
      label: it.label,
      to: it.to,
      id,
      code: `S0${i + 1}`,
      image: s?.image || '',
      tagline: s?.tagline || '',
    };
  }),
];

const megaCodes: Record<string, string> = {
  concrete: '01', asphalt: '02', 'dry-mortar': '03', sand: '04', mobile: '05', static: '06',
};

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
  const [active, setActive] = useState<string>(MEGA_ENTRIES[0]?.to || '');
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

  const activeEntry = MEGA_ENTRIES.find((it) => it.to === active) || MEGA_ENTRIES[0];

  const row = (it: MegaEntry, small = false) => (
    <a
      key={it.to}
      href={it.to}
      onMouseEnter={() => {
        audio.playHover();
        setActive(it.to);
      }}
      onClick={() => audio.playClick()}
      className={cx(
        'interactive group flex items-center gap-2.5 rounded-lg text-left transition-all duration-200',
        small ? 'min-h-[38px] px-3' : 'min-h-[46px] px-3',
        active === it.to
          ? 'translate-x-1 scale-[1.02] bg-white/[0.09] text-white shadow-[0_0_0_1px_rgba(208,16,32,0.4)]'
          : 'text-gray-300 hover:bg-white/[0.05] hover:text-white'
      )}
    >
      <span
        className={cx(
          'w-7 shrink-0 font-mono text-[10px] transition-colors',
          active === it.to ? 'text-brand-orange' : 'text-white/30 group-hover:text-brand-orange'
        )}
      >
        {it.code}
      </span>
      <span className={cx('flex-1 leading-snug font-medium', small ? 'text-[12.5px]' : 'text-[14.5px]')}>{it.label}</span>
      <svg viewBox="0 0 24 24" className={cx('h-4 w-4 shrink-0 transition-all duration-200', active === it.to ? 'translate-x-0 text-brand-orange' : '-translate-x-1 text-white/25 group-hover:translate-x-0 group-hover:text-brand-orange')} fill="none" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12l-7.5 7.5M21 12H3" />
      </svg>
    </a>
  );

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
                  'absolute left-0 top-full z-[95] mt-2 w-[min(900px,calc(100vw-330px))] origin-top-left overflow-hidden rounded-2xl border border-white/10 bg-[#0a0a0a]/95 shadow-2xl backdrop-blur-2xl transition-all duration-200',
                  mega ? 'pointer-events-auto translate-y-0 opacity-100' : 'pointer-events-none -translate-y-2 opacity-0'
                )}
              >
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-orange/70 to-transparent" />
                <div className="flex">
                  {/* Left: clickable rows */}
                  <div className="w-[330px] shrink-0 p-3">
                    <div className="px-3 pb-1.5 pt-1 font-mono text-[10px] uppercase tracking-[0.3em] text-white/40">
                      Equipment
                    </div>
                    <div className="flex flex-col gap-0.5">{MEGA_ENTRIES.slice(0, 6).map((it) => row(it))}</div>
                    <div className="px-3 pb-1.5 pt-3 font-mono text-[10px] uppercase tracking-[0.3em] text-white/40">
                      Solutions
                    </div>
                    <div className="flex flex-col gap-0.5">{MEGA_ENTRIES.slice(6).map((it) => row(it, true))}</div>
                  </div>

                  {/* Right: live hero-image preview */}
                  <div className="relative min-h-[400px] flex-1 overflow-hidden border-l border-white/10 bg-[radial-gradient(120%_150%_at_15%_0%,rgba(208,16,32,0.10),transparent_62%)]">
                    {MEGA_ENTRIES.map((it) => (
                      <div
                        key={it.to}
                        className={cx(
                          'absolute inset-0 flex items-center justify-center p-8 transition-opacity duration-300',
                          active === it.to ? 'opacity-100' : 'pointer-events-none opacity-0'
                        )}
                      >
                        <img
                          src={it.image}
                          alt={it.label}
                          className="h-44 w-full object-contain md:h-52"
                          style={{ filter: 'drop-shadow(0 26px 30px rgba(0,0,0,0.6))' }}
                        />
                      </div>
                    ))}

                    {/* caption */}
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 border-t border-white/10 bg-black/35 px-6 py-4 backdrop-blur-sm">
                      <div className="min-w-0">
                        <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-brand-orange">
                          {activeEntry.code} · hover to preview
                        </div>
                        <div className="mt-1 truncate font-display text-xl uppercase tracking-wide text-white">
                          {activeEntry.label}
                        </div>
                        <p className="mt-0.5 truncate text-xs text-gray-400">{activeEntry.tagline}</p>
                      </div>
                      <a
                        href={activeEntry.to}
                        onMouseEnter={() => audio.playHover()}
                        onClick={() => audio.playClick()}
                        className="interactive hidden shrink-0 items-center gap-1.5 rounded-full border border-white/20 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.14em] text-white transition-colors hover:border-brand-orange hover:text-brand-orange md:inline-flex"
                      >
                        View
                        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12l-7.5 7.5M21 12H3" />
                        </svg>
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
