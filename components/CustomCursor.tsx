'use client';
import { useEffect, useRef } from 'react';

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    let mouseX = -100, mouseY = -100;
    let curX = -100, curY = -100;
    let rafId: number;

    const onMove = (e: MouseEvent) => { mouseX = e.clientX; mouseY = e.clientY; };
    const onLeave = () => { cursor.style.opacity = '0'; };
    const onEnter = () => { cursor.style.opacity = '1'; };

    document.addEventListener('mousemove', onMove);
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('mouseenter', onEnter);

    function animate() {
      curX += (mouseX - curX) * 0.18;
      curY += (mouseY - curY) * 0.18;
      if (cursor) {
        cursor.style.left = curX + 'px';
        cursor.style.top = curY + 'px';
      }
      rafId = requestAnimationFrame(animate);
    }
    animate();

    const hoverSelector = 'a, button, .filter-btn, .view-all-btn, .cta-btn, .work-item';
    const expand = () => { cursor.style.width = '40px'; cursor.style.height = '40px'; };
    const shrink = () => { cursor.style.width = '20px'; cursor.style.height = '20px'; };

    // Event delegation: handles elements added dynamically via Next.js navigation
    const onOver = (e: MouseEvent) => {
      if ((e.target as Element)?.closest(hoverSelector)) expand();
    };
    const onOut = (e: MouseEvent) => {
      if ((e.target as Element)?.closest(hoverSelector)) shrink();
    };
    document.addEventListener('mouseover', onOver);
    document.addEventListener('mouseout', onOut);

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('mouseenter', onEnter);
      document.removeEventListener('mouseover', onOver);
      document.removeEventListener('mouseout', onOut);
    };
  }, []);

  return <div ref={cursorRef} className="custom-cursor" />;
}
