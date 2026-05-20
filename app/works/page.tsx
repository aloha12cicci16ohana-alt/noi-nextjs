'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import AppFooter from '@/components/AppFooter';

type Category = 'all' | 'web-design' | 'website' | 'banner' | 'digital-art';

const WORKS = [
  { id: '01', title: '美容室 Lifehair design LP',        tags: 'WEBデザイン',          category: ['web-design'],              img: '/assets/works/webdesign/life_top.png',              alt: 'Lifehairdesign' },
  { id: '02', title: 'コワーキングスペース WORKERS LP',   tags: 'WEBデザイン',          category: ['web-design'],              img: '/assets/works/webdesign/workers_top.png',          alt: 'WORKERS' },
  { id: '03', title: 'オハナ製茶 コーポレートサイト',      tags: 'WEBデザイン',          category: ['web-design'],              img: '/assets/works/webdesign/cha_top.png',              alt: 'ohana' },
  { id: '04', title: 'DESIGN CAFE',                      tags: 'WEBデザイン / WEBサイト', category: ['web-design','website'],   img: '/assets/works/web/dezacafe_top.png',               alt: 'designcafe' },
  { id: '05', title: 'うなぎの兼光',                      tags: 'WEBデザイン / WEBサイト', category: ['web-design','website'],   img: '/assets/works/web/kanemitsu_top.png',              alt: 'kanemitsu' },
  { id: '06', title: 'Ait-Style',                        tags: 'WEBデザイン / WEBサイト', category: ['web-design','website'],   img: '/assets/works/web/AitTOP.png',                    alt: 'ait-style' },
  { id: '07', title: 'TRAD ARCHITECT',                   tags: 'WEBデザイン / WEBサイト', category: ['web-design','website'],   img: '/assets/works/web/TRAD TOP.png',                  alt: 'TRAD ARCHITECT' },
  { id: '08', title: '足とからだの力',                    tags: 'WEBデザイン / WEBサイト', category: ['web-design','website'],   img: '/assets/works/web/ashi_TOP.png',                  alt: 'ashitokarada' },
  { id: '09', title: 'フリスペ',                          tags: 'WEBデザイン / WEBサイト', category: ['web-design','website'],   img: '/assets/works/web/furisupe_top.png',               alt: 'furisupe' },
  { id: '10', title: '新バーガー SNS告知 高級ver.',        tags: 'バナー',               category: ['banner'],                  img: '/assets/works/banner/highbarger_squ.jpg',          alt: 'highbarger' },
  { id: '11', title: '新バーガー SNS告知 POPver.',         tags: 'バナー',               category: ['banner'],                  img: '/assets/works/banner/popbarger_squ.jpg',           alt: 'popbarger' },
  { id: '12', title: 'アイスクリーム夏限定フレーバー告知①', tags: 'バナー',              category: ['banner'],                  img: '/assets/works/banner/ice_o1.jpg',                 alt: 'ice1' },
  { id: '13', title: 'アイスクリーム夏限定フレーバー告知②', tags: 'バナー',              category: ['banner'],                  img: '/assets/works/banner/ice_02.jpg',                 alt: 'ice2' },
  { id: '14', title: '家具イベント告知①',                  tags: 'バナー',               category: ['banner'],                  img: '/assets/works/banner/Instagram post - 29.png',    alt: 'furniture1' },
  { id: '15', title: '家具イベント告知②',                  tags: 'バナー',               category: ['banner'],                  img: '/assets/works/banner/Instagram post - 44.png',    alt: 'furniture2' },
  { id: '16', title: 'デジタルアート①',                   tags: 'デジタルアート',         category: ['digital-art'],             img: '/assets/works/desitalart/chum_04.jpg',             alt: 'desitalart1' },
  { id: '16', title: 'デジタルアート②',                   tags: 'デジタルアート',         category: ['digital-art'],             img: '/assets/works/desitalart/chum_06.jpg',             alt: 'desitalart2' },
  { id: '16', title: 'デジタルアート③',                   tags: 'デジタルアート',         category: ['digital-art'],             img: '/assets/works/desitalart/chum_08.jpg',             alt: 'desitalart3' },
  { id: '16', title: 'デジタルアート④',                   tags: 'デジタルアート',         category: ['digital-art'],             img: '/assets/works/desitalart/chum_09.jpg',             alt: 'desitalart4' },
  { id: '16', title: 'デジタルアート⑤',                   tags: 'デジタルアート',         category: ['digital-art'],             img: '/assets/works/desitalart/chum_10.jpg',             alt: 'desitalart5' },
  { id: '16', title: 'デジタルアート⑥',                   tags: 'デジタルアート',         category: ['digital-art'],             img: '/assets/works/desitalart/chum_11.jpg',             alt: 'desitalart6' },
] as const;

const FILTERS: { label: string; value: Category }[] = [
  { label: 'ALL',          value: 'all' },
  { label: 'WEBデザイン',  value: 'web-design' },
  { label: 'WEBサイト',    value: 'website' },
  { label: 'バナー',       value: 'banner' },
  { label: 'デジタルアート', value: 'digital-art' },
];

export default function WorksPage() {
  const [active, setActive] = useState<Category>('all');

  const visible = WORKS.filter(w =>
    active === 'all' || w.category.includes(active as never)
  );

  return (
    <>
      <section id="works-archive" className="works-archive-section">
        <div className="works-archive-header">
          <h2 className="works-title-large">Works</h2>
          <Image
            src="/assets/images/burashi.png"
            alt=""
            width={210}
            height={40}
            className="title-decoration-brush"
          />
        </div>

        <div className="works-archive-container">
          {/* フィルターサイドバー */}
          <aside className="works-sidebar">
            <ul className="works-filter-list">
              {FILTERS.map(f => (
                <li key={f.value}>
                  <button
                    className={`filter-btn${active === f.value ? ' active' : ''}`}
                    onClick={() => setActive(f.value)}
                  >
                    {f.label}
                  </button>
                </li>
              ))}
            </ul>
          </aside>

          {/* 作品リスト */}
          <div className="works-list">
            {visible.map((work, i) => (
              <Link
                key={`${work.id}-${i}`}
                href={`/works/${work.id}`}
                className="work-item"
              >
                <div className="work-item-img">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={work.img} alt={work.alt} loading="lazy" />
                </div>
                <div className="work-item-info">
                  <h3 className="work-item-title">{work.title}</h3>
                  <p className="work-item-tags">{work.tags}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <AppFooter />
    </>
  );
}
