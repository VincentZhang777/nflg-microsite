import React from 'react';
import { BRAND, CONTACT, NAV, PRODUCT_LINES, SOLUTIONS, SOCIALS } from '../content/data';
import { audio } from '../utils/audio';
import { cx } from './ui';

const SvgIcon = ({ type }: { type: string }) => {
  const paths: Record<string, string> = {
    facebook:
      'M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07c0 6.02 4.39 11.02 10.13 11.93v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.69.24 2.69.24v2.97h-1.52c-1.49 0-1.96.93-1.96 1.89v2.26h3.33l-.53 3.49h-2.8V24C19.61 23.09 24 18.09 24 12.07z',
    linkedin:
      'M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z',
    instagram:
      'M12 2.16c3.2 0 3.58.01 4.85.07 3.25.15 4.77 1.69 4.92 4.92.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.15 3.23-1.66 4.77-4.92 4.92-1.27.06-1.64.07-4.85.07s-3.58-.01-4.85-.07c-3.26-.15-4.77-1.7-4.92-4.92C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85C2.38 3.92 3.9 2.38 7.15 2.23 8.42 2.17 8.8 2.16 12 2.16zM12 0C8.74 0 8.33.01 7.05.07 2.7.27.27 2.69.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.2 4.36 2.62 6.78 6.98 6.98C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c4.35-.2 6.78-2.62 6.98-6.98.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95C23.73 2.7 21.31.27 16.95.07 15.67.01 15.26 0 12 0zm0 5.84A6.16 6.16 0 1 0 18.16 12 6.16 6.16 0 0 0 12 5.84zm0 10.16A4 4 0 1 1 16 12a4 4 0 0 1-4 4zm6.41-11.85a1.44 1.44 0 1 0 1.44 1.44 1.44 1.44 0 0 0-1.44-1.44z',
    youtube:
      'M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.5A3.02 3.02 0 0 0 .5 6.19C0 8.07 0 12 0 12s0 3.93.5 5.81a3.02 3.02 0 0 0 2.12 2.14c1.88.5 9.38.5 9.38.5s7.5 0 9.38-.5a3.02 3.02 0 0 0 2.12-2.14C24 15.93 24 12 24 12s0-3.93-.5-5.81zM9.55 15.57V8.43L15.82 12z',
  };
  return (
    <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="currentColor" aria-hidden>
      <path d={paths[type] || paths.facebook} />
    </svg>
  );
};

const FooterLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a
    href={href}
    onMouseEnter={() => audio.playHover()}
    onClick={() => audio.playClick()}
    className="interactive text-[13px] text-gray-400 transition-colors duration-200 hover:text-brand-orange"
  >
    {children}
  </a>
);

export const Footer = () => (
  <footer className="relative mt-24 border-t border-white/10 bg-black/40">
    <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-orange/60 to-transparent" />
    <div className="mx-auto w-full max-w-[1600px] px-6 pb-10 pt-16 md:px-10">
      {/* top grid */}
      <div className="grid grid-cols-2 gap-10 md:grid-cols-4 lg:grid-cols-6">
        {/* Brand */}
        <div className="col-span-2 lg:col-span-2">
          <a href="#/home" className="interactive block w-fit">
            <img src="/img/logo.png" alt="NFLG" className="h-9 w-auto object-contain" />
          </a>
          <p className="mt-4 max-w-xs text-[13px] leading-relaxed text-gray-400">
            {BRAND.subhead}
          </p>
          <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.24em] text-gray-600">
            {BRAND.wordmarkB} · {BRAND.stock}
          </p>
          <div className="mt-5 flex items-center gap-3">
            {SOCIALS.map((s) => (
              <a
                key={s.name}
                href={s.url}
                target="_blank"
                rel="noreferrer"
                aria-label={s.name}
                onMouseEnter={() => audio.playHover()}
                className="interactive flex h-9 w-9 items-center justify-center rounded-full border border-white/12 text-gray-400 transition-all duration-200 hover:scale-110 hover:border-brand-orange hover:text-brand-orange"
              >
                <SvgIcon type={s.name.toLowerCase()} />
              </a>
            ))}
          </div>
        </div>

        {/* Explore */}
        <div>
          <div className="mb-4 font-mono text-[10px] uppercase tracking-[0.3em] text-white/70">Explore</div>
          <ul className="space-y-2.5">
            {NAV.map((n) => (
              <li key={n.id}>
                <FooterLink href={`#/${n.id}`}>{n.label}</FooterLink>
              </li>
            ))}
          </ul>
        </div>

        {/* Product lines */}
        <div className="hidden md:block">
          <div className="mb-4 font-mono text-[10px] uppercase tracking-[0.3em] text-white/70">Systems</div>
          <ul className="space-y-2.5">
            {PRODUCT_LINES.slice(0, 5).map((p) => (
              <li key={p.id}>
                <FooterLink href={`#/products`}>{p.title}</FooterLink>
              </li>
            ))}
          </ul>
        </div>

        {/* Solutions + external */}
        <div>
          <div className="mb-4 font-mono text-[10px] uppercase tracking-[0.3em] text-white/70">Solutions</div>
          <ul className="space-y-2.5">
            {SOLUTIONS.map((s) => (
              <li key={s.id}>
                <FooterLink href={`#/solutions/${s.id}`}>{s.title}</FooterLink>
              </li>
            ))}
            <li>
              <FooterLink href="https://en.nflg.com/">Official site ↗</FooterLink>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div className="col-span-2 md:col-span-1 lg:col-span-1">
          <div className="mb-4 font-mono text-[10px] uppercase tracking-[0.3em] text-white/70">Contact</div>
          <ul className="space-y-2.5 text-[13px] text-gray-400">
            <li>
              <a href={CONTACT.salesTelHref} className="interactive hover:text-brand-orange">
                Sales {CONTACT.salesTel}
              </a>
            </li>
            <li>Hotline {CONTACT.hotline400}</li>
            <li>
              <a href={CONTACT.whatsappHref} target="_blank" rel="noreferrer" className="interactive hover:text-brand-orange">
                WhatsApp {CONTACT.whatsapp}
              </a>
            </li>
            <li className="text-gray-500">{CONTACT.addressShort}</li>
          </ul>
        </div>
      </div>

      {/* bottom bar */}
      <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 md:flex-row">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-gray-600">
          © {new Date().getFullYear()} {BRAND.legal} · {BRAND.stock} · {CONTACT.icp}
        </p>
        <p className={cx('font-display text-sm uppercase tracking-[0.2em] text-gray-700')}>
          {BRAND.motto.split('.').slice(0, 1)[0]}<span className="text-brand-orange/60">.</span>
        </p>
      </div>
    </div>
  </footer>
);
