import React, { useCallback, useEffect, useState } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { EnquiryModal } from './components/EnquiryModal';
import { CustomCursor } from './components/CustomCursor';
import { Home } from './pages/Home';
import { Products } from './pages/Products';
import { Solutions } from './pages/Solutions';
import { About } from './pages/About';
import { News } from './pages/News';
import { Contact } from './pages/Contact';
import { audio } from './utils/audio';

type PageKey = 'home' | 'products' | 'solutions' | 'about' | 'news' | 'contact';

interface Parsed { page: PageKey; sub?: string }

function parseHash(): Parsed {
  const raw = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  const seg = raw.split('/').filter(Boolean);
  const page = (['home', 'products', 'solutions', 'about', 'news', 'contact'].includes(seg[0] || '')
    ? seg[0]
    : 'home') as PageKey;
  return { page, sub: seg[1] };
}

const PAGE_TITLES: Record<PageKey, string> = {
  home: 'NFLG | Green Building Material Processing & Recycling',
  products: 'Products & Solutions | NFLG',
  solutions: 'Solutions | NFLG',
  about: 'About NFLG | South Road Machinery',
  news: 'Newsroom | NFLG',
  contact: 'Contact | NFLG',
};

// Inline placeholder used if any image ever fails to load — never show a broken icon.
const FALLBACK_IMG =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500"><rect width="800" height="500" fill="#0a0a0c"/><rect x="1" y="1" width="798" height="498" fill="none" stroke="#232326"/><circle cx="400" cy="240" r="86" fill="none" stroke="#D01020" stroke-width="2" stroke-dasharray="6 8"/><text x="400" y="264" font-family="Arial, sans-serif" font-size="54" font-weight="700" fill="#D01020" text-anchor="middle" letter-spacing="4">NFLG</text></svg>`
  );

const App: React.FC = () => {
  const [{ page, sub }, setRoute] = useState<Parsed>(() => parseHash());
  const [enquireOpen, setEnquireOpen] = useState(false);

  const openEnquire = useCallback(() => {
    audio.init();
    setEnquireOpen(true);
  }, []);

  // Listen to hash changes → route + jump to top
  useEffect(() => {
    const onHash = () => {
      setRoute(parseHash());
      // Deep product/solution links scroll themselves; everything else returns to top.
      const h = window.location.hash;
      if (!h.startsWith('#/products/') && !h.startsWith('#/solutions/')) {
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      }
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  // Unlock audio on first interaction
  useEffect(() => {
    const unlock = () => {
      audio.init();
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
    };
    window.addEventListener('pointerdown', unlock);
    window.addEventListener('keydown', unlock);
    return () => {
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
    };
  }, []);

  // Global image fallback: replace any broken <img> with a branded placeholder.
  useEffect(() => {
    const onError = (e: Event) => {
      const target = e.target as HTMLElement;
      if (target instanceof HTMLImageElement && !target.dataset.fbk) {
        target.dataset.fbk = '1';
        target.src = FALLBACK_IMG;
      }
    };
    document.addEventListener('error', onError, true);
    return () => document.removeEventListener('error', onError, true);
  }, []);

  // Page title
  useEffect(() => {
    document.title = PAGE_TITLES[page];
  }, [page]);

  return (
    <div className="relative min-h-screen bg-[#050505] text-white antialiased">
      <CustomCursor />
      <Header onEnquire={openEnquire} />

      <main key={`${page}-${sub || ''}`} className="fade-in relative">
        {page === 'home' && <Home onEnquire={openEnquire} />}
        {page === 'products' && <Products onEnquire={openEnquire} focusId={sub} />}
        {page === 'solutions' && <Solutions onEnquire={openEnquire} focusId={sub} />}
        {page === 'about' && <About onEnquire={openEnquire} />}
        {page === 'news' && <News />}
        {page === 'contact' && <Contact />}
      </main>

      <Footer />
      <EnquiryModal open={enquireOpen} onClose={() => setEnquireOpen(false)} />
    </div>
  );
};

export default App;
