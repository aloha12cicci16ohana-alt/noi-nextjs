'use client';
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

export default function Lightbox() {
  const [src, setSrc] = useState('');
  const [alt, setAlt] = useState('');
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const img = target.closest<HTMLImageElement>('.gallery-img, .work-detail-hero img');
      if (!img) return;
      setSrc(img.src);
      setAlt(img.alt);
      setOpen(true);
      document.body.style.overflow = 'hidden';
    };

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };

    document.addEventListener('click', handleClick);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('click', handleClick);
      document.removeEventListener('keydown', handleKey);
    };
  }, []);

  function close() {
    setOpen(false);
    document.body.style.overflow = '';
    // Clear src after transition to prevent flicker
    setTimeout(() => setSrc(''), 300);
  }

  if (!mounted) return null;

  return createPortal(
    <div
      className={`noi-lightbox${open ? ' is-open' : ''}`}
      onClick={e => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div className="noi-lightbox-close" aria-label="閉じる" onClick={close} />
      <img ref={imgRef} className="noi-lightbox-img" src={src} alt={alt} />
    </div>,
    document.body
  );
}
