'use client';
import { useEffect, useRef, useState } from 'react';

const SESSION_KEY = 'noi_loading_shown';

export default function LoadingScreen() {
  const [visible, setVisible] = useState(true);
  const [skip, setSkip] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (sessionStorage.getItem(SESSION_KEY)) {
      setSkip(true);
      setVisible(false);
      return;
    }
    sessionStorage.setItem(SESSION_KEY, '1');

    const video = videoRef.current;
    if (!video) {
      setTimeout(() => setVisible(false), 3000);
      return;
    }

    const hide = () => setVisible(false);
    const fallback = setTimeout(hide, 15000);

    video.addEventListener('ended', hide, { once: true });
    video.addEventListener('loadedmetadata', () => {
      const ms = Math.ceil(video.duration * 1000);
      if (Number.isFinite(ms) && ms > 0) {
        setTimeout(hide, ms + 300);
      } else {
        setTimeout(hide, 15000);
      }
    }, { once: true });

    video.play().catch(() => {});

    return () => {
      clearTimeout(fallback);
      video.removeEventListener('ended', hide);
    };
  }, []);

  if (skip) return null;

  return (
    <div id="loading-screen" className={visible ? '' : 'loaded'}>
      <video ref={videoRef} id="loadingVideo" src="/assets/video/loading.mp4" autoPlay muted playsInline />
    </div>
  );
}
