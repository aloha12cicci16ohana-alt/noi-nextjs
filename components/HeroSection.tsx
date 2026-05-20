'use client';

const MARQUEE_TEXT = 'Web Design & Creative Strategy / AI / Web Design & Creative Strategy / AI / Web Design & Creative Strategy / AI / ';

export default function HeroSection() {
  return (
    <section id="fv" className="section-fv">
      <div className="fv-main-text">
        <div className="regular">Make</div>
        <div className="black">Noise.</div>
        <div className="regular">Move</div>
        <div className="black">Hearts.</div>
      </div>
      <div className="fv-sub-text">
        誰かの記憶に引っかかる、<br />
        違和感と想いをデザインする。
      </div>
      <div className="fv-strategy-wrapper">
        <div className="strategy-decoration-blob" />
        <div className="fv-strategy-text">
          Web Design &amp;<br />
          Creative Strategy
        </div>
        <div style={{ fontSize: '14px', letterSpacing: '0.08em', color: '#2f2f2c', marginTop: '12px' }}>
          Webサイト制作 / LPデザイン / バナー / 動画 / AI活用
        </div>
        <div className="fv-marquee-wrapper">
          <div className="fv-marquee">
            <span>{MARQUEE_TEXT}</span>
            <span aria-hidden="true">{MARQUEE_TEXT}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
