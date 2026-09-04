import React, { useEffect, useRef, type ReactNode, type CSSProperties } from 'react';
import { audio } from '../utils/audio';

// ------------------------------------------------------------------ util ---
export const cx = (...parts: (string | false | null | undefined)[]) =>
  parts.filter(Boolean).join(' ');

// Layout wrapper used across every page section.
export const Wrap = ({ children, className = '' }: { children: ReactNode; className?: string }) => (
  <div className={cx('mx-auto w-full max-w-7xl px-6 md:px-10', className)}>{children}</div>
);

// -------------------------------------------------------------- scroll fx ---
export type RevealDir = 'up' | 'left' | 'right' | 'scale';

/** Mount on a section/container root: observes every .reveal descendant and adds .in-view once. */
export function useReveal<T extends HTMLElement = HTMLDivElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const items = node.querySelectorAll<HTMLElement>('.reveal');
    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('in-view'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add('in-view');
            io.unobserve(en.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -6% 0px' }
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return ref;
}

export const Reveal = ({
  children,
  className = '',
  dir = 'up',
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  dir?: RevealDir;
  delay?: number;
  key?: React.Key;
}) => {
  const style: CSSProperties = delay ? { transitionDelay: `${delay}ms` } : {};
  return (
    <div
      className={cx(
        'reveal',
        dir === 'left' && 'reveal-left',
        dir === 'right' && 'reveal-right',
        dir === 'scale' && 'reveal-scale',
        className
      )}
      style={style}
    >
      {children}
    </div>
  );
};

// ------------------------------------------------------------- micro type ---
/** Small mono label with orange dot — the "section kicker". */
export const Kicker = ({
  children,
  light = false,
  className = '',
}: {
  children: ReactNode;
  light?: boolean;
  className?: string;
}) => (
  <div
    className={cx(
      'inline-flex items-center gap-2.5 text-[11px] font-mono uppercase tracking-[0.3em]',
      light ? 'text-gray-400' : 'text-brand-orange',
      className
    )}
  >
    <span className={cx('h-2 w-2 rounded-full', light ? 'bg-gray-600' : 'bg-brand-orange')} />
    {children}
  </div>
);

export const Pill = ({ children, orange = false, className = '' }: { children: ReactNode; orange?: boolean; className?: string }) => (
  <span
    className={cx(
      'inline-block border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em]',
      orange
        ? 'border-brand-orange/70 bg-brand-orange/10 text-brand-orange'
        : 'border-white/20 text-white/70',
      className
    )}
  >
    {children}
  </span>
);

// ----------------------------------------------------------------- button ---
const buttonBase =
  'interactive group relative inline-flex items-center justify-center overflow-hidden rounded-sm px-9 py-4 text-xs font-bold uppercase tracking-[0.2em] transition-all duration-300 hover:-translate-y-0.5 select-none';

const shine = (
  <>
    <span className="absolute inset-0 bg-white/0 transition-colors duration-300 group-hover:bg-white/10" />
    <span className="absolute inset-0 -translate-x-full skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
  </>
);

export function GlowButton({
  children,
  href,
  onClick,
  className = '',
  small = false,
}: {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
  small?: boolean;
}) {
  const cls = cx(buttonBase, small ? 'px-6 py-3' : 'px-9 py-4', 'bg-brand-orange text-white shadow-glow hover:shadow-[0_0_34px_rgba(208,16,32,.6)]', className);
  if (href)
    return (
      <a
        href={href}
        onMouseEnter={() => audio.playHover()}
        onClick={() => audio.playClick()}
        className={cls}
      >
        {shine}
        <span className="relative z-10">{children}</span>
      </a>
    );
  return (
    <button
      type="button"
      onMouseEnter={() => audio.playHover()}
      onClick={() => {
        audio.playClick();
        onClick?.();
      }}
      className={cls}
    >
      {shine}
      <span className="relative z-10">{children}</span>
    </button>
  );
}

export function GhostButton({
  children,
  href,
  onClick,
  className = '',
  small = false,
}: {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
  small?: boolean;
}) {
  const cls = cx(
    buttonBase,
    small ? 'px-6 py-3' : 'px-9 py-4',
    'border border-white/25 text-white hover:border-brand-orange hover:text-brand-orange',
    className
  );
  const inner = (
    <>
      <span className="absolute inset-0 bg-white/0 transition-colors duration-300 group-hover:bg-white/5" />
      <span className="relative z-10">{children}</span>
    </>
  );
  if (href)
    return (
      <a href={href} onMouseEnter={() => audio.playHover()} onClick={() => audio.playClick()} className={cls}>
        {inner}
      </a>
    );
  return (
    <button
      type="button"
      onMouseEnter={() => audio.playHover()}
      onClick={() => {
        audio.playClick();
        onClick?.();
      }}
      className={cls}
    >
      {inner}
    </button>
  );
}

/** Round circular arrow — prev / next. */
export function ArrowCircle({ dir = 'next', onClick, className = '' }: { dir?: 'prev' | 'next'; onClick?: () => void; className?: string }) {
  return (
    <button
      type="button"
      aria-label={dir === 'next' ? 'Next' : 'Previous'}
      onMouseEnter={() => audio.playHover()}
      onClick={() => {
        audio.playClick();
        onClick?.();
      }}
      className={cx(
        'interactive group flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-black/30 text-white backdrop-blur-md transition-all duration-300 hover:scale-110 hover:bg-white hover:text-black active:scale-95 md:h-14 md:w-14',
        className
      )}
    >
      <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" stroke="currentColor" strokeWidth={1.6}>
        {dir === 'next' ? (
          <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
        ) : (
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
        )}
      </svg>
    </button>
  );
}

// ------------------------------------------------------------ display type ---
/** Giant faint Anton word placed behind content (page watermark). */
export function BgWord({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div
      aria-hidden
      className={cx(
        'pointer-events-none absolute select-none whitespace-nowrap font-display uppercase leading-none text-outline',
        className
      )}
    >
      {children}
    </div>
  );
}

/** Section title in Anton display with optional orange period. */
export function DisplayTitle({
  children,
  accent = 'white',
  className = '',
}: {
  children: ReactNode;
  accent?: 'white' | 'orange';
  className?: string;
}) {
  return (
    <h2 className={cx('font-display text-5xl uppercase leading-[0.92] tracking-tight md:text-7xl', className)} style={{ color: accent === 'white' ? '#fff' : '#D01020' }}>
      {children}
    </h2>
  );
}

// ------------------------------------------------------------------- chips ---
/** Stat chip: big Anton/Inter number + mono caption (the template stat-block). */
export function StatChip({ value, label, className = '' }: { value: string; label: string; className?: string }) {
  return (
    <div className={cx('border-l border-white/20 pl-5', className)}>
      <div className="font-display text-3xl text-white md:text-4xl">{value}</div>
      <div className="mt-1 text-[10px] uppercase tracking-[0.22em] text-gray-400">{label}</div>
    </div>
  );
}

// ------------------------------------------------------------ tech divider ---
/** Horizontal hairline with center spec read-out, blueprint flavor. */
export function TechRule({ children }: { children?: ReactNode }) {
  return (
    <div className="flex items-center gap-4">
      <span className="h-px flex-1 bg-gradient-to-r from-transparent to-white/25" />
      {children ? <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-gray-500">{children}</span> : null}
      <span className="h-px flex-1 bg-gradient-to-l from-transparent to-white/25" />
    </div>
  );
}
