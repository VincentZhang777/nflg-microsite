import React, { useState } from 'react';
import { CONTACT, IMG, PRODUCT_LINES, SOCIALS } from '../content/data';
import { audio } from '../utils/audio';
import {
  BgWord,
  DisplayTitle,
  GhostButton,
  Kicker,
  Reveal,
  useReveal,
  Wrap,
} from '../components/ui';

const inputCls =
  'w-full rounded-[4px] border border-white/15 bg-white/[0.03] px-4 py-3.5 text-sm text-white placeholder:text-gray-600 outline-none transition-colors duration-200 focus:border-brand-orange';

const Field = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <label className="block">
    <span className="mb-1.5 block text-[10px] uppercase tracking-[0.2em] text-gray-500">{label}</span>
    {children}
  </label>
);

export const Contact = () => {
  const reveal = useReveal<HTMLDivElement>();
  const [sent, setSent] = useState(false);

  const rows = [
    { k: 'Sales', v: CONTACT.salesTel, href: CONTACT.salesTelHref, note: 'Mon–Sat · +8 GMT' },
    { k: '24h hotline', v: CONTACT.hotline400, href: 'tel:4008877788', note: 'China toll-free' },
    { k: 'After-sales', v: CONTACT.afterSalesTel, href: CONTACT.afterSalesHref, note: 'Service & parts' },
    { k: 'WhatsApp', v: CONTACT.whatsapp, href: CONTACT.whatsappHref, note: 'International' },
  ];

  return (
    <div ref={reveal}>
      {/* header */}
      <section className="relative overflow-hidden pb-16 pt-36">
        <div className="absolute inset-0 tech-grid opacity-60" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(208,16,32,0.08),transparent_55%)]" />
        <BgWord className="right-[-4%] top-6 text-[24vw] opacity-[0.05] md:text-[16rem]">Talk</BgWord>
        <Wrap className="relative">
          <Kicker>Contact NFLG</Kicker>
          <DisplayTitle className="mt-6">
            Talk to an
            <br />
            <span className="text-brand-orange">engineer.</span>
          </DisplayTitle>
          <div className="mt-8 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <p className="max-w-xl text-sm leading-relaxed text-gray-300 md:text-[15px]">
              A plant is a 20-year decision. Send us your aggregate, capacity and site — or call
              today. Our sales team speaks your project before it speaks English.
            </p>
            <div className="flex gap-2.5">
              {SOCIALS.map((s) => (
                <a
                  key={s.name}
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  onMouseEnter={() => audio.playHover()}
                  className="interactive flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-gray-400 transition-all duration-200 hover:scale-110 hover:border-brand-orange hover:text-brand-orange"
                >
                  <span className="font-mono text-[9px] uppercase">{s.name.slice(0, 2)}</span>
                </a>
              ))}
            </div>
          </div>
        </Wrap>
      </section>

      <section className="border-t border-white/10">
        <Wrap className="py-16 md:py-24">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            {/* left: contact cards + HQ */}
            <div>
              <div className="grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2">
                {rows.map((r, i) => (
                  <Reveal key={r.k} delay={i * 60}>
                    <a
                      href={r.href}
                      target={r.href.startsWith('http') ? '_blank' : undefined}
                      rel="noreferrer"
                      onMouseEnter={() => audio.playHover()}
                      className="interactive group block bg-[#0a0a0a] p-6 transition-colors duration-300 hover:bg-[#0f0f0f]"
                    >
                      <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-brand-orange">{r.k}</div>
                      <div className="mt-3 font-display text-lg text-white transition-colors duration-300 group-hover:text-brand-orange">
                        {r.v}
                      </div>
                      <div className="mt-1 text-[11px] text-gray-500">{r.note}</div>
                    </a>
                  </Reveal>
                ))}
              </div>

              <Reveal delay={200}>
                <div className="relative mt-6 overflow-hidden rounded-2xl border border-white/10">
                  <img src={IMG.contact} alt="NFLG contact" loading="lazy" className="h-44 w-full object-cover opacity-80" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-brand-orange">Headquarters</div>
                    <p className="mt-2 max-w-md text-[13px] leading-relaxed text-gray-200">{CONTACT.address}</p>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={260}>
                <div className="mt-6 rounded-2xl border border-white/10 bg-black/30 p-6">
                  <div className="flex items-center justify-between gap-6">
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-gray-500">Fax</div>
                      <div className="mt-1 text-sm text-white">{CONTACT.fax}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-gray-500">Prefer email?</div>
                      <a href={CONTACT.officialContact} target="_blank" rel="noreferrer" className="interactive mt-1 inline-block text-sm text-brand-orange hover:underline">
                        Official contact form ↗
                      </a>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* right: form */}
            <Reveal dir="right" delay={100}>
              <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0a0a0a] p-7 md:p-9">
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-orange to-transparent" />
                {sent ? (
                  <div className="flex min-h-[380px] flex-col items-center justify-center text-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full border border-brand-orange/50 bg-brand-orange/10">
                      <svg viewBox="0 0 24 24" className="h-8 w-8 text-brand-orange" fill="none" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                      </svg>
                    </div>
                    <h3 className="mt-6 font-display text-3xl uppercase tracking-wide text-white">Message sent.</h3>
                    <p className="mt-3 max-w-sm text-sm leading-relaxed text-gray-400">
                      An engineer will get back to you within one business day. Urgent? Call{' '}
                      <a href={CONTACT.salesTelHref} className="text-brand-orange hover:underline">
                        {CONTACT.salesTel}
                      </a>
                      .
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        audio.playClick();
                        setSent(false);
                      }}
                      className="interactive mt-8 rounded-sm border border-white/20 px-6 py-3 text-[11px] font-bold uppercase tracking-[0.18em] text-white hover:border-brand-orange"
                    >
                      Send another
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      audio.playSuccess();
                      setSent(true);
                    }}
                    className="space-y-4"
                  >
                    <div>
                      <Kicker>Request a quote</Kicker>
                      <h3 className="mt-3 font-display text-2xl uppercase tracking-wide text-white">
                        Project enquiry<span className="text-brand-orange">.</span>
                      </h3>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Field label="Name *">
                        <input required placeholder="Your name" className={inputCls} />
                      </Field>
                      <Field label="Company">
                        <input placeholder="Company" className={inputCls} />
                      </Field>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Field label="Phone / WhatsApp *">
                        <input required type="tel" placeholder="+86 …" className={inputCls} />
                      </Field>
                      <Field label="Country">
                        <input placeholder="Country" className={inputCls} />
                      </Field>
                    </div>
                    <Field label="Product of interest">
                      <select className={inputCls} defaultValue="">
                        <option value="" disabled className="bg-[#111]">
                          Select a system…
                        </option>
                        {PRODUCT_LINES.map((p) => (
                          <option key={p.id} value={p.id} className="bg-[#111]">
                            {p.index} · {p.title}
                          </option>
                        ))}
                        <option value="sol" className="bg-[#111]">
                          Solutions / Recycling
                        </option>
                      </select>
                    </Field>
                    <Field label="Project details">
                      <textarea rows={4} placeholder="Capacity target, materials, site location, timeline…" className={inputCls} />
                    </Field>
                    <button
                      type="submit"
                      className="interactive group relative w-full overflow-hidden rounded-sm bg-brand-orange px-8 py-4 text-xs font-bold uppercase tracking-[0.22em] text-white shadow-glow transition-transform duration-300 hover:-translate-y-0.5"
                    >
                      <span className="absolute inset-0 -translate-x-full skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                      <span className="relative z-10">Send enquiry</span>
                    </button>
                    <p className="text-center font-mono text-[10px] uppercase tracking-[0.16em] text-gray-600">
                      or call {CONTACT.hotline400} · 24/7
                    </p>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </Wrap>
      </section>

      {/* closing band */}
      <section className="relative overflow-hidden border-t border-white/10">
        <Wrap className="flex flex-col items-center py-16 text-center md:py-20">
          <Reveal dir="scale">
            <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-gray-500">Dealer & distribution</p>
            <h2 className="mt-4 font-display text-3xl uppercase tracking-wide text-white md:text-5xl">
              Wherever you build, we’re <span className="text-brand-orange">already there.</span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-gray-400">
              Global sales & service across {`70+`} countries and regions — from Quanzhou to your site.
            </p>
            <div className="mt-8">
              <GhostButton href="https://en.nflg.com/distributor.htm">Find a dealer ↗</GhostButton>
            </div>
          </Reveal>
        </Wrap>
      </section>
    </div>
  );
};
