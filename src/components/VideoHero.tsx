import React, { useEffect, useRef, useState } from 'react';
import { BRAND } from '../content/data';
import { audio } from '../utils/audio';
import { GhostButton, GlowButton, Kicker } from './ui';

const VIDEO_URL = '/video/NFLG.mp4';

/** Full-screen autoplaying NFLG video hero — frame-extracted into a canvas for a
 *  smooth loop, with a <video> fallback while frames load. Ported from page2's
 *  Hero, restyled to the NFLG red/dark system and NFLG brand copy. */
export const VideoHero = ({ onEnquire }: { onEnquire: () => void }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const framesRef = useRef<ImageBitmap[] | null>(null);
  const durationRef = useRef(6.8);
  const [frames, setFrames] = useState<ImageBitmap[] | null>(null);

  // Pre-extract video frames into ImageBitmaps so they auto-play smoothly on loop.
  useEffect(() => {
    let cancelled = false;
    let objectUrl: string | null = null;

    const video = document.createElement('video');
    video.muted = true;
    video.playsInline = true;
    video.preload = 'auto';

    const seekTo = (time: number) =>
      new Promise<void>((resolve) => {
        const onSeeked = () => {
          video.removeEventListener('seeked', onSeeked);
          resolve();
        };
        video.addEventListener('seeked', onSeeked);
        video.currentTime = time;
      });

    (async () => {
      try {
        const res = await fetch(VIDEO_URL);
        if (!res.ok) throw new Error(`fetch failed: ${res.status}`);
        const blob = await res.blob();
        if (cancelled) return;

        objectUrl = URL.createObjectURL(blob);
        video.src = objectUrl;

        await new Promise<void>((resolve, reject) => {
          video.onloadedmetadata = () => resolve();
          video.onerror = () => reject(new Error('video metadata load failed'));
        });
        if (cancelled) return;

        const duration = video.duration;
        durationRef.current = duration;
        const frameCount = Math.min(110, Math.max(30, Math.round(duration * 24)));

        const fw = video.videoWidth || 1080;
        const fh = video.videoHeight || 1920;
        let resizeWidth = fw;
        let resizeHeight = fh;
        const MAX_W = 1280;
        if (fw > MAX_W) {
          resizeWidth = MAX_W;
          resizeHeight = Math.round((fh / fw) * MAX_W);
        }
        if (resizeHeight > MAX_W) {
          resizeHeight = MAX_W;
          resizeWidth = Math.round((fw / fh) * MAX_W);
        }

        const extracted: ImageBitmap[] = [];
        for (let i = 0; i < frameCount; i++) {
          if (cancelled) return;
          const t = (i / (frameCount - 1)) * duration;
          await seekTo(t);
          if (cancelled) return;
          const bmp = await createImageBitmap(video, { resizeWidth, resizeHeight });
          extracted.push(bmp);
        }
        if (cancelled) return;

        framesRef.current = extracted;
        setFrames(extracted);
      } catch (err) {
        console.error('Frame extraction failed, falling back to video autoplay.', err);
      }
    })();

    return () => {
      cancelled = true;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
      framesRef.current?.forEach((b) => b.close());
      framesRef.current = null;
    };
  }, []);

  // requestAnimationFrame loop: draw the extracted frames on a continuous loop.
  useEffect(() => {
    let rafId = 0;
    const loop = () => {
      const canvas = canvasRef.current;
      const currentFrames = framesRef.current;
      if (currentFrames && canvas) {
        const loopDur = durationRef.current || 6.8;
        const t = (performance.now() / 1000) % loopDur;
        const frameIndex = Math.min(
          currentFrames.length - 1,
          Math.max(0, Math.floor((t / loopDur) * currentFrames.length)),
        );
        const frame = currentFrames[frameIndex];

        const rectC = canvas.getBoundingClientRect();
        const dpr = Math.min(2, window.devicePixelRatio || 1);
        const bw = Math.max(1, Math.round(rectC.width * dpr));
        const bh = Math.max(1, Math.round(rectC.height * dpr));
        if (canvas.width !== bw || canvas.height !== bh) {
          canvas.width = bw;
          canvas.height = bh;
        }

        const ctx = canvas.getContext('2d');
        if (ctx) {
          const scale = Math.max(bw / frame.width, bh / frame.height);
          const dw = frame.width * scale;
          const dh = frame.height * scale;
          ctx.drawImage(frame, (bw - dw) / 2, (bh - dh) / 2, dw, dh);
        }
      }
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#050505] supports-[height:100svh]:h-[100svh]">
      {/* Video / canvas layer */}
      <div className="absolute inset-0">
        <canvas ref={canvasRef} className={`h-full w-full ${frames ? 'block' : 'hidden'}`} />
        {!frames && (
          <video
            src={VIDEO_URL}
            muted
            playsInline
            autoPlay
            loop
            preload="auto"
            className="h-full w-full object-cover"
          />
        )}
        <div className="pointer-events-none absolute inset-0 bg-black/45" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_120%_at_20%_0%,rgba(208,16,32,0.22),transparent_55%)]" />
        {/* fade into the page below */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#050505] to-transparent" />
      </div>

      {/* Copy layer */}
      <div className="absolute inset-0 z-10 flex flex-col">
        <div className="flex flex-1 flex-col items-center justify-center px-6 pt-24 text-center">
          <Kicker>
            {BRAND.wordmarkB} · Since {BRAND.founded} · {BRAND.stock}
          </Kicker>

          <h1 className="mt-6 font-display uppercase leading-[0.9] tracking-tight">
            <span
              className="block text-[13vw] text-outline sm:text-7xl md:text-8xl"
              style={{ WebkitTextStroke: '1px #fff' }}
            >
              FROM ROCK
            </span>
            <span className="mt-1 block text-[13vw] text-white sm:text-7xl md:text-8xl">
              TO ROAD<span className="text-brand-orange">,</span>
            </span>
          </h1>

          <div className="mt-5 flex items-center gap-3">
            <span className="h-px w-10 bg-brand-orange" />
            <span className="font-display text-lg uppercase tracking-[0.16em] text-white md:text-2xl">
              And back again.
            </span>
          </div>

          <p className="mt-7 max-w-xl text-sm leading-relaxed text-gray-200 md:text-base">{BRAND.subhead}</p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <GlowButton onClick={onEnquire}>Request a quote</GlowButton>
            <GhostButton href="#/products">Explore systems</GhostButton>
          </div>
        </div>

        {/* proof strip (replaces page2's press logos) */}
        <div className="px-5 pb-10 sm:px-6 sm:pb-14 md:px-12 md:pb-16">
          <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-center gap-x-8 gap-y-3 md:justify-between">
            {[
              ['1,200+', 'Patents'],
              ['70+', 'Countries served'],
              ['603280.SH', 'SSE listed 2022'],
            ].map(([v, l]) => (
              <div key={l} className="text-center">
                <div className="font-display text-xl text-white">{v}</div>
                <div className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.2em] text-gray-400">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
