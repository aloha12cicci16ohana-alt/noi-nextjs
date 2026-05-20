import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import AppFooter from '@/components/AppFooter';
import { getWorkById, WORKS_DATA } from './data';

export function generateStaticParams() {
  return WORKS_DATA.map(w => ({ id: w.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const work = getWorkById(id);
  if (!work) return { title: 'NOI | Works' };
  return { title: `NOI | Work ${id}` };
}

export default async function WorkDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const work = getWorkById(id);
  if (!work) notFound();

  return (
    <>
      <section id="work-detail" className="work-detail-section">

        <div className="work-detail-title-row">
          <div className="works-archive-header">
            <h1 className="works-title-large">Works</h1>
            <Image
              src="/assets/images/burashi.png"
              alt=""
              width={210}
              height={40}
              className="title-decoration-brush"
            />
          </div>
          <div className="work-detail-title-line-wrap">
            <div className="work-detail-title-line" />
            <span className="work-detail-category-label">{work.category}</span>
          </div>
        </div>

        {work.hero && (
          <div className="work-detail-hero">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={work.hero} alt="" />
          </div>
        )}

        <div className="work-detail-meta">
          <dl className="work-detail-table">
            {work.meta.map(row => (
              <div className="work-detail-row" key={row.dt}>
                <dt>{row.dt}</dt>
                <dd>
                  {row.href ? (
                    <a
                      href={row.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="work-detail-link"
                    >
                      {row.dd}
                    </a>
                  ) : (
                    row.dd
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {work.gallery.length > 0 && (
          <div className="work-detail-gallery">
            {work.gallery.map((block, bi) => {
              if (block.type === 'group') {
                return (
                  <div className="gallery-group" key={bi}>
                    <p className="gallery-label">{block.label}</p>
                    {block.images.length === 1 ? (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img src={block.images[0]} alt="" className="gallery-img" />
                    ) : (
                      <div className="gallery-row">
                        {block.images.map((src, ii) => (
                          /* eslint-disable-next-line @next/next/no-img-element */
                          <img src={src} alt="" className="gallery-img" key={ii} />
                        ))}
                      </div>
                    )}
                  </div>
                );
              }
              return block.rows.map((row, ri) => (
                <div className="gallery-row" key={`${bi}-${ri}`}>
                  {row.map((src, ii) => (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img src={src} alt="" className="gallery-img" key={ii} />
                  ))}
                </div>
              ));
            })}
          </div>
        )}

        <div className="work-detail-cta">
          <Link href="/works" className="cta-btn cta-btn--dark"><span>BACK TO WORKS ALL</span></Link>
          <Link href="/#contact" className="cta-btn cta-btn--lime"><span>CONTACT</span></Link>
        </div>

      </section>

      <AppFooter />
    </>
  );
}
