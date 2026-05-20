'use client';
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';

const ROW1 = [
  '/assets/works/banner/ice_o1.jpg',
  '/assets/works/banner/ice_02.jpg',
  '/assets/works/banner/Instagram post - 44.png',
  '/assets/works/banner/Instagram post - 29.png',
  '/assets/works/banner/highbarger_squ.jpg',
  '/assets/works/banner/popbarger_squ.jpg',
];
const ROW2 = [
  '/assets/works/web/kanemitsu_top.png',
  '/assets/works/web/AitTOP.png',
  '/assets/works/web/TRAD TOP.png',
  '/assets/works/webdesign/cha_top.png',
  '/assets/works/web/furisupe_top.png',
  '/assets/works/webdesign/life_top.png',
];
const ROW3 = [
  '/assets/works/desitalart/chum_01.jpg',
  '/assets/works/desitalart/chum_02.jpg',
  '/assets/works/desitalart/chum_03.jpg',
  '/assets/works/desitalart/chum_04.jpg',
  '/assets/works/desitalart/chum_08.jpg',
  '/assets/works/desitalart/chum_06.jpg',
];

function SliderRow({ images, direction }: { images: string[]; direction: 'left' | 'right' }) {
  const doubled = [...images, ...images];
  return (
    <div className="works-slider-row">
      <div className={`works-track scroll-${direction}`}>
        {doubled.map((src, i) => (
          <div key={i} className="works-img-item">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt="" loading="lazy" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function WorksSection() {
  const windowRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const placeholderRef = useRef<HTMLDivElement>(null);
  // Portal renders after client mount to avoid SSR mismatch
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    if (!mounted) return;
    const winEl = windowRef.current;
    const ovEl = overlayRef.current;
    const introEl = introRef.current;
    const phEl = placeholderRef.current;
    if (!winEl || !ovEl || !introEl || !phEl) return;

    const win = winEl as HTMLDivElement;
    const ov = ovEl as HTMLDivElement;
    const intro = introEl as HTMLDivElement;
    const ph = phEl as HTMLDivElement;

    const navEl = document.querySelector<HTMLElement>('.floating-nav');

    function buildClip(wPx: number, hPx: number, r: number, vpW: number, vpH: number) {
      const hInset = Math.max(0, (vpW - wPx) / 2);
      const vInset = Math.max(0, (vpH - hPx) / 2);
      return `inset(${vInset}px ${hInset}px ${vInset}px ${hInset}px round ${r}px)`;
    }

    const STEPS = [
      { w: 420, h: 280, r: 12 },
      { w: 660, h: 420, r: 8 },
      { w: 940, h: 600, r: 4 },
      { w: 9999, h: 9999, r: 0 },
    ];
    const PHASE = [0.05, 0.22, 0.22, 0.22, 0.14, 0.15];
    const CUM = PHASE.reduce((acc: number[], v, i) => { acc.push((acc[i - 1] || 0) + v); return acc; }, []);

    function easeExpoOut(t: number) { return t === 1 ? 1 : 1 - Math.pow(2, -10 * t); }
    function lerp(a: number, b: number, t: number) { return a + (b - a) * t; }
    function lerpClip(from: typeof STEPS[0], to: typeof STEPS[0], t: number, vpW: number, vpH: number) {
      const w = lerp(Math.min(from.w, vpW), Math.min(to.w, vpW), t);
      const h = lerp(Math.min(from.h, vpH), Math.min(to.h, vpH), t);
      return buildClip(w, h, lerp(from.r, to.r, t), vpW, vpH);
    }

    let isActive = false;
    let rafId: number;

    function tick() {
      const vpW = window.innerWidth;
      const vpH = window.innerHeight;
      const rect = ph.getBoundingClientRect();
      const totalH = ph.offsetHeight;
      const scrolled = -rect.top;

      if (scrolled < 0 || scrolled > totalH) {
        if (isActive) {
          win.style.display = 'none';
          win.style.pointerEvents = 'none';
          ov.style.opacity = '0';
          isActive = false;
          if (navEl) { navEl.style.opacity = '1'; navEl.style.pointerEvents = 'auto'; }
        }
        if (scrolled < 0) intro.style.opacity = '1';
        rafId = requestAnimationFrame(tick);
        return;
      }

      if (!isActive) {
        win.style.display = 'block';
        isActive = true;
        if (navEl) { navEl.style.opacity = '0'; navEl.style.pointerEvents = 'none'; }
      }

      const progress = Math.min(1, scrolled / totalH);

      if (progress < CUM[0]) {
        const t = progress / PHASE[0];
        intro.style.opacity = String(1 - easeExpoOut(t));
        win.style.clipPath = buildClip(Math.min(STEPS[0].w, vpW), Math.min(STEPS[0].h, vpH), STEPS[0].r, vpW, vpH);
        ov.style.opacity = '0';
        win.style.pointerEvents = 'none';
      } else if (progress < CUM[1]) {
        const t = easeExpoOut((progress - CUM[0]) / PHASE[1]);
        intro.style.opacity = '0';
        win.style.clipPath = lerpClip(STEPS[0], STEPS[1], t, vpW, vpH);
        ov.style.opacity = '0';
      } else if (progress < CUM[2]) {
        const t = easeExpoOut((progress - CUM[1]) / PHASE[2]);
        win.style.clipPath = lerpClip(STEPS[1], STEPS[2], t, vpW, vpH);
        ov.style.opacity = '0';
      } else if (progress < CUM[3]) {
        const t = easeExpoOut((progress - CUM[2]) / PHASE[3]);
        win.style.clipPath = lerpClip(STEPS[2], STEPS[3], t, vpW, vpH);
        ov.style.opacity = '0';
        if (t > 0.95) win.style.pointerEvents = 'auto';
      } else if (progress < CUM[4]) {
        const t = (progress - CUM[3]) / PHASE[4];
        win.style.clipPath = buildClip(vpW, vpH, 0, vpW, vpH);
        ov.style.opacity = String(easeExpoOut(t));
        win.style.pointerEvents = 'auto';
      } else {
        win.style.clipPath = buildClip(vpW, vpH, 0, vpW, vpH);
        ov.style.opacity = '1';
        win.style.pointerEvents = 'auto';
      }

      rafId = requestAnimationFrame(tick);
    }

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [mounted]);

  // Rendered via portal to document.body — outside phone-column stacking context
  const worksWindow = (
    <div className="works-window" ref={windowRef} aria-hidden="true" style={{ display: 'none' }}>
      <div className="works-slider-wrapper">
        <SliderRow images={ROW1} direction="right" />
        <div className="works-slider-row works-slider-row--wide">
          <div className="works-track scroll-left">
            {[...ROW2, ...ROW2].map((src, i) => (
              <div key={i} className="works-img-item">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt="" loading="lazy" />
              </div>
            ))}
          </div>
        </div>
        <SliderRow images={ROW3} direction="right" />
      </div>
      <div className="works-overlay" ref={overlayRef} style={{ opacity: 0 }}>
        <h2 className="works-overlay-text">Works</h2>
        <a href="/works" className="works-view-btn">
          <span>VIEW ALL WORKS</span>
        </a>
      </div>
    </div>
  );

  return (
    <>
      <section id="works">
        <div className="works-intro" ref={introRef}>
          <div className="works-header">
            <h2 className="works-title-large">Works</h2>
            <Image src="/assets/images/burashi.png" alt="" width={210} height={40} className="title-decoration-brush" />
          </div>
          <div className="works-text-content">
            <p>
              これまで制作してきた作品事例です。<br />
              WEBデザイン、WEBサイト、バナー、<br />
              デジタルアートなど。
            </p>
          </div>
        </div>
        <div className="works-placeholder" ref={placeholderRef} aria-hidden="true" />
      </section>

      {/* Portal to body — matches original HTML structure where works-window is outside <main> */}
      {mounted && createPortal(worksWindow, document.body)}
    </>
  );
}
