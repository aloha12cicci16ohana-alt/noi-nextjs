import Image from 'next/image';
import AppFooter from '@/components/AppFooter';

export const metadata = {
  title: 'About | NOI',
};

export default function AboutPage() {
  return (
    <>
      {/* About NOI */}
      <section id="about">
        <div className="about-header">
          <h2 className="about-title-large">About NOI</h2>
          <Image
            src="/assets/images/burashi.png"
            alt=""
            width={210}
            height={40}
            className="title-decoration-brush"
          />
        </div>
        <div className="about-text-content">
          <p>
            想いや価値を&quot;伝わる形&quot;に変える<br />
            クリエイティブパートナー、NOIです。<br />
            デザイン、言葉、映像、AI。多彩な手段で「その人らしさ」を構造化し、<br />
            様々な手法を用いて、その人らしさや本質を丁寧に掬い上げ、心を動かす体験として形にします。<br />
            ビジネスと人生に、心躍る世界観を実装します。
          </p>

          {/* 3つの円のグラフィック */}
          <div className="about-nodes-graphic">
            <svg className="nodes-lines" viewBox="0 0 100 100" preserveAspectRatio="none">
              {/* Node(中央上) から New(左下) へ */}
              <line x1="50" y1="20" x2="16" y2="72" stroke="#cbfb07" strokeWidth="3" />
              {/* Node(中央上) から Noise(右下) へ */}
              <line x1="50" y1="20" x2="84" y2="85" stroke="#cbfb07" strokeWidth="3" />
              {/* New(左下) から Noise(右下) へ */}
              <line x1="16" y1="72" x2="84" y2="85" stroke="#cbfb07" strokeWidth="3" />
            </svg>

            <div className="node-circle node-top">
              <div className="node-title">Node</div>
              <div className="node-sub">結節点</div>
              <div className="node-desc">人と人、想いと社会を<br />つなぐ場所。</div>
            </div>

            <div className="node-circle node-left">
              <div className="node-title">New</div>
              <div className="node-sub">新しい</div>
              <div className="node-desc">既存の枠にとらわれない<br />新しい価値の創造。</div>
            </div>

            <div className="node-circle node-right">
              <div className="node-title">Noise</div>
              <div className="node-sub">ノイズ</div>
              <div className="node-desc">心を揺らし、記憶に残る<br />違和感と感動</div>
            </div>
          </div>
        </div>
      </section>

      {/* Greeting */}
      <section id="greeting">
        <div className="greeting-header">
          <h2 className="greeting-title-large">Greeting</h2>
          <Image
            src="/assets/images/burashi.png"
            alt=""
            width={210}
            height={40}
            className="title-decoration-brush"
          />
        </div>
        <div className="greeting-text-content">
          <p>
            はじめまして。<br />
            NOI 代表の CHUM（チャム） です。<br />
            <br />
            私はこれまで、<br />
            WEBデザインによる企業のブランディングとウェディングプロデュースによる人生の節目づくりという、
            一見異なる二つの領域を行き来しながら活動してきました。<br />
            <br />
            一見、別世界に見えるこの二つ。<br />
            けれど私にとっては、どちらも同じ仕事です。<br />
            <br />
            それは、「まだ言葉になっていない想いを、かたちにすること」。<br />
            <br />
            人は、心の奥にある想いや願いを、<br />
            自分の言葉でうまく説明できないことがあります。
            けれど、そこには必ず&quot;伝えるべき本質&quot;が眠っています。<br />
            <br />
            私は、デザイン・言葉・構造という手段を使って、
            その想いを丁寧にすくい上げ、
            「伝わるかたち」へと編み直します。<br />
            <br />
            私が大切にしているのは、<br />
            「遊ぶように、真剣であること。」<br />
            <br />
            それは、軽さではなく&quot;没頭&quot;です。<br />
            子どもが夢中で遊ぶように、<br />
            対象の本質に深く入り込み、<br />
            試し、壊し、組み直し、最適解を探し続ける。<br />
            <br />
            そのプロセスこそが、人の心を動かすクリエイティブを生むと信じています。
          </p>
        </div>
      </section>

      <AppFooter />
    </>
  );
}
