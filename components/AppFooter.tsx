'use client';
import { useEffect, useRef } from 'react';
import Image from 'next/image';

export default function AppFooter() {
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cleanup: (() => void) | undefined;

    async function initGsap() {
      const { gsap } = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      gsap.registerPlugin(ScrollTrigger);

      const wrapper = wrapperRef.current;
      if (!wrapper) return;

      const fixedLogo = document.querySelector<HTMLElement>('body > a.logo');
      const footerNoi = wrapper.querySelector<HTMLElement>('.footer-anim-noi');
      if (!footerNoi) return;

      gsap.set(wrapper.querySelector('.footer-anim-line'), { scaleX: 0, transformOrigin: 'left center' });
      gsap.set(wrapper.querySelector('.footer-anim-noise'), { opacity: 0, scale: 0.8 });
      gsap.set(wrapper.querySelector('.footer-glitch-text'), { opacity: 0 });
      gsap.set(footerNoi, { opacity: 0 });

      let tl: ReturnType<typeof gsap.timeline> | null = null;

      const st = ScrollTrigger.create({
        trigger: wrapper,
        start: 'top 95%',
        onEnter: () => {
          if (fixedLogo) gsap.set(fixedLogo, { opacity: 0, visibility: 'hidden' });
          gsap.set(footerNoi, { x: 0, y: 0, opacity: 1 });

          const logoRect = fixedLogo?.getBoundingClientRect();
          const footerRect = footerNoi.getBoundingClientRect();
          const dx = logoRect ? logoRect.left - footerRect.left : 0;
          const dy = logoRect ? logoRect.top - footerRect.top : 0;

          if (tl) tl.kill();
          tl = gsap.timeline();
          tl.fromTo(footerNoi, { x: dx, y: dy }, { x: 0, y: 0, duration: 0.8, ease: 'bounce.out' })
            .fromTo(wrapper.querySelector('.footer-anim-line'), { scaleX: 0 }, { scaleX: 1, duration: 1, ease: 'power3.inOut' }, '-=0.4')
            .fromTo(wrapper.querySelector('.footer-glitch-text'), { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }, '-=0.5')
            .fromTo(wrapper.querySelector('.footer-anim-noise'), { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 0.6, ease: 'back.out(2)' }, '-=0.4');
        },
        onLeaveBack: () => {
          if (tl) tl.kill();
          if (fixedLogo) gsap.set(fixedLogo, { opacity: 1, visibility: 'visible', clearProps: 'all' });
          gsap.set(footerNoi, { opacity: 0 });
          gsap.set(wrapper.querySelector('.footer-anim-line'), { scaleX: 0 });
          gsap.set(wrapper.querySelector('.footer-glitch-text'), { opacity: 0 });
          gsap.set(wrapper.querySelector('.footer-anim-noise'), { opacity: 0, scale: 0.8 });
        },
      });

      cleanup = () => { st.kill(); if (tl) tl.kill(); };
    }

    initGsap();
    return () => cleanup?.();
  }, []);

  return (
    <>
      <div className="footer-animation-wrapper" ref={wrapperRef}>
        <div className="footer-anim-line" />
        <div className="footer-glitch-text" data-text="Let's have fun making things with NOI !">
          Let&apos;s have fun making things with NOI !
        </div>
        <a href="/#fv" className="footer-anim-noi">NOI</a>
        <div className="footer-anim-noise">
          <Image src="/assets/images/headder_moise.png" alt="" width={150} height={60} />
        </div>
      </div>
      <footer className="footer">
        <div className="footer-copy">© NOI. ALL RIGHTS RESERVED.</div>
      </footer>
    </>
  );
}
