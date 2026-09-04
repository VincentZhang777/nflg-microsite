import React, { useEffect, useRef, useState } from 'react';
import { CONTACT, PRODUCT_LINES } from '../content/data';
import { audio } from '../utils/audio';

interface EnquiryModalProps {
  open: boolean;
  onClose: () => void;
}

const inputCls =
  'w-full rounded-[3px] border border-white/15 bg-white/[0.03] px-4 py-3.5 text-sm text-white placeholder:text-gray-600 outline-none transition-colors duration-200 focus:border-brand-orange focus:bg-white/[0.05]';

export const EnquiryModal = ({ open, onClose }: EnquiryModalProps) => {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');
  const nameRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
      setSubmitted(false);
      const t = setTimeout(() => nameRef.current?.focus(), 60);
      const esc = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
      window.addEventListener('keydown', esc);
      return () => {
        clearTimeout(t);
        document.body.style.overflow = '';
        window.removeEventListener('keydown', esc);
      };
    }
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
      {/* backdrop */}
      <button
        aria-label="Close"
        className="absolute inset-0 bg-black/75 backdrop-blur-sm"
        onClick={() => {
          audio.playClick();
          onClose();
        }}
      />
      <div className="reveal in-view relative w-full max-w-xl overflow-hidden rounded-2xl border border-white/10 bg-[#0b0b0c] shadow-2xl">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-orange to-transparent" />

        {submitted ? (
          <div className="px-7 py-12 text-center md:px-12">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-brand-orange/50 bg-brand-orange/10">
              <svg viewBox="0 0 24 24" className="h-8 w-8 text-brand-orange" fill="none" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
              </svg>
            </div>
            <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-brand-orange">Request received</div>
            <h3 className="mt-3 font-display text-3xl uppercase tracking-tight text-white">
              Thank you{name.trim() ? `, ${name.trim().split(' ')[0]}` : ''}.
            </h3>
            <p className="mx-auto mt-4 max-w-sm text-sm leading-relaxed text-gray-400">
              Our engineers typically reply within one business day. Need an answer right now? Call the
              sales hotline — available 24/7.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={CONTACT.salesTelHref}
                className="interactive inline-flex w-full items-center justify-center rounded-sm bg-brand-orange px-7 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-white shadow-glow sm:w-auto"
              >
                {CONTACT.salesTel}
              </a>
              <a
                href={CONTACT.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="interactive inline-flex w-full items-center justify-center rounded-sm border border-white/20 px-7 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-white hover:border-brand-orange sm:w-auto"
              >
                WhatsApp
              </a>
            </div>
          </div>
        ) : (
          <>
            <div className="flex items-start justify-between px-7 pt-7 md:px-9">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-brand-orange">Request a quote</div>
                <h3 className="mt-2 font-display text-2xl uppercase tracking-wide text-white md:text-3xl">
                  Talk to an engineer<span className="text-brand-orange">.</span>
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close"
                onClick={() => {
                  audio.playClick();
                  onClose();
                }}
                className="interactive flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 text-gray-400 transition-colors hover:border-brand-orange hover:text-brand-orange"
              >
                <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" stroke="currentColor" strokeWidth={1.8}>
                  <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>

            <form
              className="mt-6 space-y-4 px-7 pb-7 md:px-9 md:pb-9"
              onSubmit={(e) => {
                e.preventDefault();
                audio.playSuccess();
                setSubmitted(true);
              }}
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1.5 block text-[10px] uppercase tracking-[0.2em] text-gray-500">Name *</span>
                  <input required ref={nameRef} value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className={inputCls} />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-[10px] uppercase tracking-[0.2em] text-gray-500">Company</span>
                  <input placeholder="Company" className={inputCls} />
                </label>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1.5 block text-[10px] uppercase tracking-[0.2em] text-gray-500">Phone / WhatsApp *</span>
                  <input required type="tel" placeholder="+86 …" className={inputCls} />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-[10px] uppercase tracking-[0.2em] text-gray-500">Country</span>
                  <input placeholder="Country" className={inputCls} />
                </label>
              </div>
              <label className="block">
                <span className="mb-1.5 block text-[10px] uppercase tracking-[0.2em] text-gray-500">Product of interest</span>
                <select className={inputCls} defaultValue="">
                  <option value="" disabled className="bg-[#111]">
                    Select a system…
                  </option>
                  {PRODUCT_LINES.map((p) => (
                    <option key={p.id} value={p.id} className="bg-[#111]">
                      {p.index} · {p.title}
                    </option>
                  ))}
                  <option value="solution" className="bg-[#111]">
                    Solutions / Recycling
                  </option>
                  <option value="other" className="bg-[#111]">
                    Other
                  </option>
                </select>
              </label>
              <label className="block">
                <span className="mb-1.5 block text-[10px] uppercase tracking-[0.2em] text-gray-500">Project details</span>
                <textarea rows={3} placeholder="Capacity target, project location, timeline…" className={inputCls} />
              </label>
              <button
                type="submit"
                className="interactive group relative w-full overflow-hidden rounded-sm bg-brand-orange px-8 py-4 text-xs font-bold uppercase tracking-[0.22em] text-white shadow-glow transition-transform duration-300 hover:-translate-y-0.5"
              >
                <span className="absolute inset-0 -translate-x-full skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                <span className="relative z-10">Send enquiry</span>
              </button>
              <p className="text-center font-mono text-[10px] uppercase tracking-[0.16em] text-gray-600">
                or call {CONTACT.hotline400} · 24/7 hotline
              </p>
            </form>
          </>
        )}
      </div>
    </div>
  );
};
