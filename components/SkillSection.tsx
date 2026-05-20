import Image from 'next/image';

export default function SkillSection() {
  return (
    <section id="skill">
      <div className="service-header">
        <h2 className="service-title-large">Skill</h2>
        <Image src="/assets/images/burashi.png" alt="" width={210} height={40} className="title-decoration-brush" />
      </div>

      <div className="service-text-content">
        <div className="service-block">
          <div className="service-icons">
            <Image src="/assets/images/ai.png" alt="Illustrator" width={40} height={40} />
            <Image src="/assets/images/ps.png" alt="Photoshop" width={40} height={40} />
            <Image src="/assets/images/figma.png" alt="Figma" width={40} height={40} />
            <Image src="/assets/images/procrearte.png" alt="Procreate" width={40} height={40} />
          </div>
          <h3 className="service-block-title">Design</h3>
          <p className="service-block-desc">
            HPやLPデザインやバナーの制作、名刺やフライヤーの作成など、様々なデザインのご依頼も承っております。
          </p>
        </div>

        <div className="service-block">
          <div className="service-icons">
            <Image src="/assets/images/html.png" alt="HTML" width={40} height={40} />
            <Image src="/assets/images/css.png" alt="CSS" width={40} height={40} />
            <Image src="/assets/images/js.png" alt="JavaScript" width={40} height={40} />
            <Image src="/assets/images/wordpress.png" alt="WordPress" width={40} height={40} />
            <Image src="/assets/images/studio.png" alt="Studio" width={40} height={40} />
          </div>
          <h3 className="service-block-title">ウェブサイト制作</h3>
          <p className="service-block-desc">
            コーポレートサイトやブランディングサイト、ランディングページなど制作のご依頼を承っております。
          </p>
        </div>

        <div className="service-block">
          <div className="service-icons">
            <Image src="/assets/images/pr.png" alt="Premiere Pro" width={40} height={40} />
            <Image src="/assets/images/ae.png" alt="After Effects" width={40} height={40} />
          </div>
          <h3 className="service-block-title">動画制作</h3>
          <p className="service-block-desc">
            動画制作のご依頼も承っております。デザインやHP制作と一緒にお伺いすることも可能です。
          </p>
        </div>

        <div className="service-block">
          <div style={{ width: '48px', height: '6px', background: '#c8ff00', marginBottom: '16px', borderRadius: '3px' }} />
          <h3 className="service-block-title">AI &amp; テクノロジー</h3>
          <p className="service-block-desc">
            ChatGPT / Claude / Gemini / Codex / Claude Code / Manus / Genspark / Adobe Firefly / Lovart / HeyGen などのAIツールを活用し、制作の効率化・自動化・高品質化を実現します。
          </p>
        </div>
      </div>
    </section>
  );
}
