'use client';

export default function SceneBackground() {
  return (
    <div className="scene">
      <div className="scene-inner">
        <div className="blob blob-lime-1" />
        <div className="blob blob-lime-2" />
        <div className="blob blob-orange-1" />
        <div className="blob blob-orange-2" />
      </div>
      <div className="noise-overlay">
        <video src="/assets/video/noise.mp4" autoPlay loop muted playsInline />
      </div>
    </div>
  );
}
