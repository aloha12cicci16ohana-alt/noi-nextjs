import Image from 'next/image';

export default function AboutSection() {
  return (
    <>
      <section id="about">
        <div className="about-header">
          <h2 className="about-title-large">About NOI</h2>
          <Image src="/assets/images/burashi.png" alt="" width={210} height={40} className="title-decoration-brush" />
        </div>
        <div className="about-text-content">
          <p>
            想いや価値を"伝わる形"へと<br />
            翻訳するクリエイティブパートナー、NOIです。<br />
            デザイン、ことば、映像、そして構造。<br />
            様々な手法を用いて、その人らしさや本質を丁寧に掬い上げ、心を動かす体験として形にします。<br />
            ビジネスにも、人生にも「らしさ」が正しく伝わる世界をつくること。<br />
            それが、NOIの仕事です。
          </p>
        </div>
      </section>

      <section id="why">
        <div className="why-header">
          <h2 className="why-title-large">Why NOI?</h2>
          <Image src="/assets/images/burashi.png" alt="" width={210} height={40} className="title-decoration-brush" />
        </div>
        <div className="why-text-content">
          <p>
            1,NOIは、答えを先に出しません<br />
            2,NOIは、感性だけで終わらせません<br />
            3,NOIは、「らしさ」を一緒に作ります<br />
            4,NOIは、結節点でありたい<br />
            <br />
            「つくる」だけ終わらせない。<br />
            想いが、ちゃんと伝わるところまで。
          </p>
        </div>
        <a href="/about" className="view-all-btn"><span>VIEW ALL ABOUT</span></a>
      </section>
    </>
  );
}
