'use client';

const TEXT = 'Web design / Strategy / AI / Web design / Strategy / AI / Web design / Strategy / AI / Web design / Strategy / AI / Web design / Strategy / AI / Web design / Strategy / AI / Web design / Strategy / AI / Web design / Strategy / AI / ';

export default function SideText() {
  return (
    <>
      <div className="side-text-container left">
        <div className="side-text-scroll">
          <span>{TEXT}</span>
          <span aria-hidden="true">{TEXT}</span>
        </div>
      </div>
      <div className="side-text-container right">
        <div className="side-text-scroll">
          <span>{TEXT}</span>
          <span aria-hidden="true">{TEXT}</span>
        </div>
      </div>
    </>
  );
}
