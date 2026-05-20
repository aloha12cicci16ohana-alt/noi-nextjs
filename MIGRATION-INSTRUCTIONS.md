# NOI ポートフォリオ Next.js 移植 完全指示書

## 重要：元のサイトと完全に同じデザイン・構成にすること

元サイト: https://aloha12cicci16ohana-alt.github.io/NOI/
元ソースコード: /Users/chiikoba/NOI-cc-company/NOI/

---

## 現在の問題点

1. Works セクションに「All Works」グリッドがTOPページに表示されている（本来は別ページ）
2. About / Works の下層ページが存在しない
3. ナビの「VIEW ALL ABOUT」ボタンが消えている
4. ファビコンがNext.jsデフォルトのまま
5. スマホ表示でナビが四角いボックスになる
6. ヘッダー（NOIロゴ）がスクロール画面に透けて重なる

---

## ページ構成（元HTMLと一致させること）

| ルート | 元ファイル | 内容 |
|--------|-----------|------|
| `/` | `index.html` | TOP（FV / About / Why / Works / Skill / Contact） |
| `/about` | `about.html` | About詳細 + Greeting |
| `/works` | `works.html` | Works一覧（フィルター付き） |
| `/works/01` 〜 `/works/16` | `work-01.html` 〜 `work-16.html` | 作品詳細 |

---

## Step 1: CSSを元のstyle.cssに完全置換

`app/globals.css` を以下の方針で修正：

- `/Users/chiikoba/NOI-cc-company/NOI/assets/css/style.css` （2176行）の内容をベースにする
- 先頭に `@import "tailwindcss";` を追加
- `url(../video/noise.gif)` → `url(/assets/video/noise.gif)` のようにパスを `/assets/` 始まりに変換
- それ以外は一切変更しない

---

## Step 2: 共通レイアウト（app/layout.tsx）

元のHTMLで全ページ共通の要素：
- `<div class="scene">` （背景 blob + noise）
- 縦書き side-text-container（左右）
- `<a class="logo">NOI</a>` （PC固定ロゴ）
- `<header class="floating-nav">` （PCナビ）
- `<div class="mobile-header-bar">` （スマホヘッダー）
- `<div class="mobile-fullscreen-menu">` （スマホ全画面メニュー）
- カスタムカーソル

これらを layout.tsx に配置し、`{children}` を `<main class="phone-column">` で囲む。

### ナビのリンク先（Next.js用に変換）
```
TOP → /#fv
ABOUT → /about
WORKS → /works
SKILL → /#skill
CONTACT → /#contact
```

### ファビコン
```tsx
// app/layout.tsx の metadata
export const metadata = {
  title: 'NOI | Web Design & Creative Strategy',
  icons: {
    icon: '/assets/NOI.png',
    apple: '/assets/NOI.png',
  },
};
```

### Google Fonts（Montserrat）
```tsx
import { Montserrat } from 'next/font/google';
const montserrat = Montserrat({ subsets: ['latin'], weight: ['400','500','600','700','800'] });
```

---

## Step 3: TOPページ（app/page.tsx）

元の `index.html` の `<main class="phone-column">` 内の構造をそのまま再現：

### セクション構成
1. **FV** (`#fv`, class `section-fv`)
2. **About** (`#about`) — タイトル + テキスト + 「VIEW ALL ABOUT」ボタン（`/about` へリンク）
3. **Why** (`#why`) — タイトル + テキスト + 「VIEW ALL ABOUT」ボタン
4. **Works** (`#works`) — タイトル + テキスト + `works-placeholder`（スペーサーのみ）
5. **Skill** (`#skill`) — 4ブロック（Design / ウェブサイト制作 / 動画制作 / AI & テクノロジー）
6. **Contact** (`#contact`) — フォーム（Formspree ID: xpqnwbvd）
7. **Footer** — footer-animation-wrapper + footer

### Works セクションの重要な注意
- TOPページの Works は「works-intro（タイトル+テキスト）」と「works-placeholder（400vh のスペーサー）」だけ
- `works-window`（固定位置のスクロールアニメーション）は `phone-column` の外に配置
- All Works グリッドはTOPページには不要（`/works` ページにのみ表示）

### works-window の構造（phone-column の外）
```html
<div class="works-window" id="works-window">
  <div class="works-slider-wrapper">
    <!-- Row 1: バナー画像 scroll-right -->
    <!-- Row 2: Web画像 scroll-left -->
    <!-- Row 3: デジタルアート画像 scroll-right -->
  </div>
  <div class="works-overlay" id="works-overlay">
    <h2 class="works-overlay-text">Works</h2>
    <a href="/works" class="works-view-btn"><span>VIEW ALL WORKS</span></a>
  </div>
</div>
```

---

## Step 4: About ページ（app/about/page.tsx）

元の `about.html` の構造：

1. **About NOI** セクション
   - タイトル（burashi.png装飾付き）
   - テキスト
   - **3つの円のグラフィック**（Node / New / Noise）— SVG線で結ばれる
2. **Greeting** セクション
   - タイトル
   - CHUMの挨拶文
3. Footer

---

## Step 5: Works 一覧ページ（app/works/page.tsx）

元の `works.html` の構造：

1. `works-archive-section`
2. `works-archive-header`（タイトル + burashi.png）
3. `works-archive-container`（2カラム）
   - 左: `works-sidebar`（フィルターボタン: ALL / WEBデザイン / WEBサイト / バナー / デジタルアート）
   - 右: `works-list`（作品カード 21個）
4. Footer

### 作品データ（works-list）
```
01: 美容室 Lifehair design LP | WEBデザイン | life_top.png
02: コワーキングスペース WORKERS LP | WEBデザイン | workers_top.png
03: オハナ製茶 コーポレートサイト | WEBデザイン | cha_top.png
04: DESIGN CAFE | WEBデザイン / WEBサイト | dezacafe_top.png
05: うなぎの兼光 | WEBデザイン / WEBサイト | kanemitsu_top.png
06: Ait-Style | WEBデザイン / WEBサイト | AitTOP.png
07: TRAD ARCHITECT | WEBデザイン / WEBサイト | TRAD TOP.png
08: 足とからだの力 | WEBデザイン / WEBサイト | ashi_TOP.png
09: フリスペ | WEBデザイン / WEBサイト | furisupe_top.png
10: 新バーガー SNS告知 高級ver. | バナー | highbarger_squ.jpg
11: 新バーガー SNS告知 POPver. | バナー | popbarger_squ.jpg
12: アイスクリーム夏限定フレーバー告知① | バナー | ice_o1.jpg
13: アイスクリーム夏限定フレーバー告知② | バナー | ice_02.jpg
14: 家具イベント告知① | バナー | Instagram post - 29.png
15: 家具イベント告知② | バナー | Instagram post - 44.png
16〜21: デジタルアート①〜⑥ | デジタルアート | chum_04.jpg, chum_06.jpg, chum_08.jpg, chum_09.jpg, chum_10.jpg, chum_11.jpg
```

画像パス: `/assets/works/webdesign/`, `/assets/works/web/`, `/assets/works/banner/`, `/assets/works/desitalart/`

### フィルター機能
`data-category` 属性でフィルタリング（web-design, website, banner, digital-art）。
JavaScriptで表示/非表示を切り替え。

---

## Step 6: Works 詳細ページ（app/works/[id]/page.tsx）

元の `work-XX.html` の共通構造：

1. `work-detail-section`
2. `work-detail-title-row`（Works タイトル + 横線 + カテゴリラベル）
3. `work-detail-hero`（ヒーロー画像）
4. `work-detail-meta`（Client / Category / Outline / Scope / Period / Tool）
5. `work-detail-gallery`（PCデザイン / SPデザインのスクリーンショット）
6. `work-detail-cta`（BACK TO WORKS ALL / CONTACT ボタン）
7. Footer

### 作品詳細データは各 work-XX.html から読み取ること
参照: /Users/chiikoba/NOI-cc-company/NOI/work-01.html 〜 work-16.html

---

## Step 7: JavaScript（main.js の移植）

`/Users/chiikoba/NOI-cc-company/NOI/assets/js/main.js` の機能を React コンポーネントとして実装：

1. **ローディング画面** — sessionStorage で初回のみ表示
2. **Works スクロールアニメーション** — rAF + clip-path 段階拡大（main.js 56〜206行）
3. **GSAP フッターアニメーション** — ロゴバウンス + ライン + グリッチテキスト
4. **Works フィルター** — カテゴリボタンでの表示切替
5. **カスタムカーソル** — ライムグリーンの丸、ホバー拡大
6. **ライトボックス** — gallery-img クリックで画像拡大
7. **スマホメニュー** — 半円展開アニメーション

### GSAP のインストール
```bash
npm install gsap
```

---

## Step 8: アセット確認

`/Users/chiikoba/Desktop/noi-nextjs/public/assets/` に以下が必要：
- `NOI.png` （ファビコン）— 既に `/assets/images/NOI.png` にある
- `images/` — burashi.png, instagram.png, x.png, headder_moise.png, 各スキルアイコン
- `video/` — loading.mp4, noise.mp4, noise.gif
- `works/` — banner/, web/, webdesign/, desitalart/ の全画像

元のファイルからコピー:
```bash
cp -r /Users/chiikoba/NOI-cc-company/NOI/assets/* /Users/chiikoba/Desktop/noi-nextjs/public/assets/
```

---

## 最終チェックリスト

- [ ] TOPページ: FV / About / Why / Works(スクロールアニメ) / Skill / Contact / Footer
- [ ] About ページ: About + Greeting + 3つの円グラフィック
- [ ] Works 一覧: フィルター付きグリッド
- [ ] Works 詳細 16ページ: 各作品の詳細情報
- [ ] ファビコン: NOI.png
- [ ] スマホ: ハンバーガーメニュー（半円展開）
- [ ] PC: 左固定ナビ + NOIロゴ
- [ ] Works スクロールアニメーション（clip-path 段階拡大）
- [ ] GSAP フッターアニメーション
- [ ] カスタムカーソル
- [ ] ライトボックス
- [ ] Formspree フォーム送信
