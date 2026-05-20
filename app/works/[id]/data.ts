export type MetaRow = {
  dt: string;
  dd: string;
  href?: string;
};

// gallery-group（ラベル付き）: images が1枚 → 単独表示、複数 → gallery-row
export type GalleryGroup = {
  type: 'group';
  label: string;
  images: string[];
};

// direct rows（ラベルなし / work-16）
export type GalleryRows = {
  type: 'rows';
  rows: string[][];
};

export type GalleryBlock = GalleryGroup | GalleryRows;

export type WorkData = {
  id: string;
  category: string;
  hero?: string;
  meta: MetaRow[];
  gallery: GalleryBlock[];
};

export const WORKS_DATA: WorkData[] = [
  {
    id: '01',
    category: 'WEBデザイン',
    hero: '/assets/images/life.png',
    meta: [
      { dt: 'Client',   dd: '美容室LIFE hair design 様' },
      { dt: 'Category', dd: 'LPサイト（自主制作）' },
      { dt: 'Outline',  dd: 'ロゴのピンクを基調に、余白を多くとり、優しく落ち着いた印象に。お店の雰囲気が伝わるデザインを心がけました。流行を追うだけの美容院ではなく、日常に寄り添う美容室であることを表現しております。' },
      { dt: 'Scope',    dd: 'デザイン / 楚材選定' },
      { dt: 'Period',   dd: '約2週間' },
      { dt: 'Tool',     dd: 'Illustrator / Photoshop / AdobeFirefly' },
    ],
    gallery: [
      { type: 'group', label: 'PCデザイン', images: ['/assets/works/webdesign/life.jpg'] },
    ],
  },
  {
    id: '02',
    category: 'WEBデザイン',
    hero: '/assets/images/worker.png',
    meta: [
      { dt: 'Client',   dd: '株式会社WORKERS 様' },
      { dt: 'Category', dd: 'コーポレートサイト（自主制作）' },
      { dt: 'Outline',  dd: 'サイトデザインのトレース。とくに配色と余白の取り方が身につきました。社会人のやる気を向上させる快活な印象のイエローをメインカラーにし、イラストを盛り込み気軽に利用しやすい雰囲気が伝わります。' },
      { dt: 'Scope',    dd: 'デザイントレース' },
      { dt: 'Period',   dd: '約2週間' },
      { dt: 'Tool',     dd: 'Illustrator' },
    ],
    gallery: [
      { type: 'group', label: 'PCデザイン',    images: ['/assets/works/webdesign/workers1.jpg'] },
      { type: 'group', label: 'スマホデザイン', images: ['/assets/works/webdesign/workers2.jpg', '/assets/works/webdesign/workers3.jpg'] },
    ],
  },
  {
    id: '03',
    category: 'WEBデザイン',
    hero: '/assets/images/ohana.png',
    meta: [
      { dt: 'Client',   dd: '株式会社オハナ製茶' },
      { dt: 'Category', dd: 'コーポレートサイト（自主制作）' },
      { dt: 'Outline',  dd: '「オハナ製茶」のコーポレートサイトのサイトデザイン。深みのある緑とベージュで、伝統と自然の恵みを演出。縦書きを取り入れた和モダンなレイアウトによりOEM事業などの専門性と洗練されたブランドイメージを訴求しました。' },
      { dt: 'Scope',    dd: 'デザイン / 楚材選定' },
      { dt: 'Period',   dd: '約2週間' },
      { dt: 'Tool',     dd: 'Figma / Illustrator / Photoshop / AdobeFirefly' },
    ],
    gallery: [
      { type: 'group', label: 'PCデザイン', images: ['/assets/works/webdesign/cha1.png'] },
      { type: 'group', label: '下層ページ', images: ['/assets/works/webdesign/cha2.png'] },
    ],
  },
  {
    id: '04',
    category: 'WEBサイト',
    hero: '/assets/images/cafe.png',
    meta: [
      { dt: 'Client',   dd: 'DESIGN CAFE 様' },
      { dt: 'Category', dd: 'カフェのコーポレートサイト（自主制作）' },
      { dt: 'Outline',  dd: '架空のカフェ「DESIGN CAFE」の公式サイトとしてデザインされたものを元に、PC・スマホ対応のレスポンシブサイトとしてコーディングしました。HTML/CSSを使用し、ユーザーがストレスなく閲覧できるようシンプルかつ読みやすい構造を意識しています。' },
      { dt: 'Scope',    dd: 'HP制作 コーディング' },
      { dt: 'Period',   dd: '約2週間' },
      { dt: 'Tool',     dd: 'VS code / HTML / CSS / jQuery / Illustrator' },
      { dt: 'Website',  dd: 'designcafe.com', href: 'https://aloha12cicci16ohana-alt.github.io/dezasuta/design_cafe/' },
    ],
    gallery: [],
  },
  {
    id: '05',
    category: 'WEBサイト',
    hero: '/assets/images/kanemitsu.png',
    meta: [
      { dt: 'Client',   dd: 'うなぎの兼光 様' },
      { dt: 'Category', dd: '店舗サイト' },
      { dt: 'Outline',  dd: '炭火焼きの香ばしさや職人の技術が伝わるよう、しずる感のある写真を大胆に使用。伝統と格式を感じさせる和のデザインで、ブランドの信頼と魅力を表現しました。メニューやアクセスへの動線をスムーズにし、来店意欲を高める設計に仕上げました。' },
      { dt: 'Scope',    dd: 'デザイン / HP制作' },
      { dt: 'Tool',     dd: 'WordPress / Figma / Photoshop / Canva' },
      { dt: 'Website',  dd: 'unaginokanemitsu.jp', href: 'https://unaginokanemitsu.jp/' },
    ],
    gallery: [],
  },
  {
    id: '06',
    category: 'WEBサイト',
    hero: '/assets/images/ait.png',
    meta: [
      { dt: 'Client',   dd: '株式会社Ait-Style 様' },
      { dt: 'Category', dd: 'コーポレートサイト' },
      { dt: 'Outline',  dd: '複合的なサービスを展開する企業のサイト。ロジスティックとイベント運営の連携など、独自の強みをわかりやすく構成。シンプルかつ力強いレイアウトで、企業の柔軟性と「任せられる安心感」が直感的に伝わるようデザインしました。' },
      { dt: 'Scope',    dd: 'デザイン / HP制作 ノーコード' },
      { dt: 'Tool',     dd: 'Studio / Photoshop / Canva' },
      { dt: 'Website',  dd: 'ait-style.com', href: 'https://www.ait-style.com/' },
    ],
    gallery: [],
  },
  {
    id: '07',
    category: 'WEBサイト',
    hero: '/assets/images/trad.png',
    meta: [
      { dt: 'Client',   dd: '株式会社TRAD 様' },
      { dt: 'Category', dd: '建築事務所のブランドサイト' },
      { dt: 'Outline',  dd: '「本当に良いと思える家づくり」という企業の想いを軸に、シンプルで温かみのあるデザインに。施工事例の美しさを際立たせるため、ミニマルなレイアウトを採用。洗練された雰囲気の中に、遊び心のあるナビゲーションを取り入れ、事務所の個性を表現しました。' },
      { dt: 'Scope',    dd: 'デザイン / HP制作 ノーコード' },
      { dt: 'Tool',     dd: 'Studio / Photoshop' },
      { dt: 'Website',  dd: 'tradarchitect.com', href: 'https://www.tradarchitect.com/' },
    ],
    gallery: [],
  },
  {
    id: '08',
    category: 'WEBサイト',
    hero: '/assets/images/ashi.png',
    meta: [
      { dt: 'Client',   dd: '足とからだの力 様' },
      { dt: 'Category', dd: '専用サロンのWebサイト' },
      { dt: 'Outline',  dd: '理学療法士による確かな技術と専門性が伝わるよう、清潔感のある配色と分かりやすい構成を採用。悩みを抱えるユーザーに安心感を与え、予約へスムーズに誘導するデザインです。施術の流れやお客様の声を掲載して来店のハードルを下げる工夫をしました。' },
      { dt: 'Scope',    dd: 'デザイン / HP制作' },
      { dt: 'Tool',     dd: 'WordPress / Photoshop' },
      { dt: 'Website',  dd: 'ashi-chikarada.com', href: 'https://ashi-chikarada.com/' },
    ],
    gallery: [],
  },
  {
    id: '09',
    category: 'WEBサイト',
    hero: '/assets/images/furisupe.png',
    meta: [
      { dt: 'Client',   dd: 'フリスペ 様' },
      { dt: 'Category', dd: '店舗サイト' },
      { dt: 'Outline',  dd: 'ビジネス利用を想定し、設備の充実度や予約のしやすさを重視。信頼感のある配色とシンプルなレイアウトで、スムーズに利用検討ができるよう設計しました。余計な装飾を削ぎ落としたミニマルデザインで、使いやすさと情報の見やすさを追求しました。' },
      { dt: 'Scope',    dd: 'デザイン / HP制作' },
      { dt: 'Tool',     dd: 'WordPress / Figma / Photoshop / Canva' },
      { dt: 'Website',  dd: 'freespace758.com', href: 'https://www.freespace758.com/' },
    ],
    gallery: [],
  },
  {
    id: '10',
    category: 'バナー',
    hero: '/assets/images/banner1.png',
    meta: [
      { dt: 'Topic',    dd: 'デラックスバーガー 高級ver.' },
      { dt: 'Category', dd: 'バナーデザイン' },
      { dt: 'Outline',  dd: '日々頑張る大人の層への「自分へのご褒美」をテーマに設定。黒と金の配色で圧倒的な高級感を演出し、ファーストフードとは一線を画す特別感を表現。シズル感溢れる写真で、価格以上の満足度を直感させるデザインです。プレミアムな世界観を構築。' },
      { dt: 'Scope',    dd: 'デザイン' },
      { dt: 'Tool',     dd: 'Illustrator / Photoshop' },
    ],
    gallery: [],
  },
  {
    id: '11',
    category: 'バナー',
    hero: '/assets/images/banner2.png',
    meta: [
      { dt: 'Topic',    dd: 'デラックスバーガー POPver.' },
      { dt: 'Category', dd: 'バナーデザイン' },
      { dt: 'Outline',  dd: 'ランチタイムの会社員や学生に向け、親しみやすいカジュアルさを強調。食欲をそそるオレンジを基調に、躍動感あるレイアウトで「ガッツリ食べたい」欲求に訴求。パッと見て情報が伝わる視認性の高さもポイントです。「楽しさ」と「ボリューム感」を表現。' },
      { dt: 'Scope',    dd: 'デザイン' },
      { dt: 'Tool',     dd: 'Illustrator / Photoshop' },
    ],
    gallery: [],
  },
  {
    id: '12',
    category: 'バナー',
    hero: '/assets/images/banner3.png',
    meta: [
      { dt: 'Topic',    dd: '期間限定発売2種のアイスクリーム' },
      { dt: 'Category', dd: 'バナーデザイン' },
      { dt: 'Outline',  dd: 'トレンドに敏感な女性層に向け、パステル色で「夏のかわいらしさ」を表現。アイスを上下に配置したユニークな構造で視線を集め、週末限定の特別感とフォトジェニックな魅力を訴求しました。見た目の楽しさと「週末だけの特別感」を直感的に伝えるデザインです。' },
      { dt: 'Scope',    dd: 'デザイン' },
      { dt: 'Tool',     dd: 'Illustrator / Photoshop' },
    ],
    gallery: [],
  },
  {
    id: '13',
    category: 'バナー',
    hero: '/assets/images/banner4.png',
    meta: [
      { dt: 'Topic',    dd: '期間限定発売2種のアイスクリーム' },
      { dt: 'Category', dd: 'バナーデザイン' },
      { dt: 'Outline',  dd: '夏を楽しむ若年層をターゲットに、鮮やかな配色と動きのあるレイアウトで「週末のワクワク感」を演出。対照的な2つのフレーバーと踊るような文字配置で、見た目の楽しさと限定商品の特別感を直感的に伝えるデザインです。明るく親しみやすい構成に仕上げました。' },
      { dt: 'Scope',    dd: 'デザイン' },
      { dt: 'Tool',     dd: 'Illustrator / Photoshop' },
    ],
    gallery: [],
  },
  {
    id: '14',
    category: 'バナー',
    hero: '/assets/images/banner5.png',
    meta: [
      { dt: 'Topic',    dd: '家具ブランド30周年記念イベント' },
      { dt: 'Category', dd: 'バナーデザイン' },
      { dt: 'Outline',  dd: '質を重視する大人層をターゲットに、クラフト紙の質感と繊細な線画で「職人の手仕事」や「温かみ」を表現。30周年という歴史の重みを、シンプルかつ力強いタイポで信頼感を醸成しました。' },
      { dt: 'Scope',    dd: 'デザイン' },
      { dt: 'Tool',     dd: 'Illustrator / Photoshop' },
    ],
    gallery: [],
  },
  {
    id: '15',
    category: 'バナー',
    hero: '/assets/images/banner6.png',
    meta: [
      { dt: 'Topic',    dd: '家具ブランド30周年記念イベント' },
      { dt: 'Category', dd: 'バナーデザイン' },
      { dt: 'Outline',  dd: '暮らしにこだわりを持つ30〜40代をターゲットに、雑誌の1ページのようなエディトリアルデザインを採用。被写体の質感を際立たせるシンプルな構成と縦書きのコピーで、上質な生活空間を連想させる世界観を表現しました。' },
      { dt: 'Scope',    dd: 'デザイン' },
      { dt: 'Tool',     dd: 'Illustrator / Photoshop' },
    ],
    gallery: [],
  },
  {
    id: '16',
    category: 'デジタルアート',
    hero: undefined,
    meta: [
      { dt: 'Category', dd: 'Photoshop Creative Works' },
      { dt: 'Outline',  dd: 'Photoshopの機能を網羅的に習得する短期集中プログラムにて制作したデジタルアート作品集です。基礎的なレイヤー・マスク操作や切り抜き技術に加え、描画モードによる合成や「生成AI」などの最新機能も活用。それぞれのテーマに合わせて適切なツールを選択し、表現の幅を広げることに挑戦しました。' },
      { dt: 'Scope',    dd: '画像合成・レタッチ' },
      { dt: 'Tool',     dd: 'Photoshop / AdobeFirefly' },
    ],
    gallery: [
      {
        type: 'rows',
        rows: [
          ['/assets/works/desitalart/chum_01.jpg', '/assets/works/desitalart/chum_02.jpg'],
          ['/assets/works/desitalart/chum_03.jpg', '/assets/works/desitalart/chum_04.jpg'],
          ['/assets/works/desitalart/chum_06.jpg', '/assets/works/desitalart/chum_07.jpg'],
          ['/assets/works/desitalart/chum_08.jpg', '/assets/works/desitalart/chum_09.jpg'],
          ['/assets/works/desitalart/chum_10.jpg', '/assets/works/desitalart/chum_11.jpg'],
        ],
      },
    ],
  },
];

export function getWorkById(id: string): WorkData | undefined {
  return WORKS_DATA.find(w => w.id === id);
}
