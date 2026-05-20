'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

const FORMSPREE_ID = 'xpqnwbvd';

interface FormData {
  name: string;
  kana: string;
  email: string;
  tel: string;
  message: string;
}

export default function ContactSection() {
  const [formData, setFormData] = useState<FormData>({ name: '', kana: '', email: '', tel: '', message: '' });
  const [showConfirm, setShowConfirm] = useState(false);
  const [alertState, setAlertState] = useState<{ show: boolean; type: 'success' | 'error'; label: string; message: string }>({
    show: false, type: 'success', label: '', message: ''
  });
  const [sending, setSending] = useState(false);

  const footerWrapperRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLAnchorElement>(null);

  // Footer GSAP animation
  useEffect(() => {
    let cleanup: (() => void) | undefined;

    async function initGsap() {
      const { gsap } = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      gsap.registerPlugin(ScrollTrigger);

      const wrapper = footerWrapperRef.current;
      if (!wrapper) return;

      const fixedLogo = document.querySelector<HTMLElement>('.logo');
      const footerNoi = wrapper.querySelector<HTMLElement>('.footer-anim-noi');
      if (!footerNoi) return;

      gsap.set('.footer-anim-line', { scaleX: 0, transformOrigin: 'left center' });
      gsap.set('.footer-anim-noise', { opacity: 0, scale: 0.8 });
      gsap.set('.footer-glitch-text', { opacity: 0 });
      gsap.set(footerNoi, { opacity: 0 });

      let tl: ReturnType<typeof gsap.timeline> | null = null;

      const st = ScrollTrigger.create({
        trigger: wrapper,
        start: 'top 95%',
        onEnter: () => {
          if (fixedLogo) gsap.set(fixedLogo, { opacity: 0, visibility: 'hidden' });
          gsap.set(footerNoi, { x: 0, y: 0, opacity: 1 });

          const logoRect = fixedLogo?.getBoundingClientRect();
          const footerRect = footerNoi.getBoundingClientRect();
          const dx = logoRect ? logoRect.left - footerRect.left : 0;
          const dy = logoRect ? logoRect.top - footerRect.top : 0;

          if (tl) tl.kill();
          tl = gsap.timeline();
          tl.fromTo(footerNoi, { x: dx, y: dy }, { x: 0, y: 0, duration: 0.8, ease: 'bounce.out' })
            .fromTo('.footer-anim-line', { scaleX: 0 }, { scaleX: 1, duration: 1, ease: 'power3.inOut' }, '-=0.4')
            .fromTo('.footer-glitch-text', { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }, '-=0.5')
            .fromTo('.footer-anim-noise', { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 0.6, ease: 'back.out(2)' }, '-=0.4');
        },
        onLeaveBack: () => {
          if (tl) tl.kill();
          if (fixedLogo) gsap.set(fixedLogo, { opacity: 1, visibility: 'visible', clearProps: 'all' });
          gsap.set(footerNoi, { opacity: 0 });
          gsap.set('.footer-anim-line', { scaleX: 0 });
          gsap.set('.footer-glitch-text', { opacity: 0 });
          gsap.set('.footer-anim-noise', { opacity: 0, scale: 0.8 });
        },
      });

      cleanup = () => { st.kill(); if (tl) tl.kill(); };
    }

    initGsap();
    return () => cleanup?.();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowConfirm(true);
  };

  const handleSend = async () => {
    setSending(true);
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          kana: formData.kana,
          email: formData.email,
          tel: formData.tel || '未入力',
          message: formData.message,
          _replyto: formData.email,
          _subject: `お問い合わせ（${formData.name}）`,
        }),
      });
      setShowConfirm(false);
      if (res.ok) {
        setFormData({ name: '', kana: '', email: '', tel: '', message: '' });
        setAlertState({ show: true, type: 'success', label: 'THANK YOU', message: 'お問い合わせありがとうございます。\n3営業日以内にご連絡いたします。' });
      } else {
        setAlertState({ show: true, type: 'error', label: 'ERROR', message: '送信に失敗しました。\nnoi.web1111@gmail.com まで直接ご連絡ください。' });
      }
    } catch {
      setShowConfirm(false);
      setAlertState({ show: true, type: 'error', label: 'ERROR', message: '送信に失敗しました。\nnoi.web1111@gmail.com まで直接ご連絡ください。' });
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact">
      <div className="contact-header">
        <h2 className="contact-title-large">Contact</h2>
        <Image src="/assets/images/burashi.png" alt="" width={210} height={40} className="title-decoration-brush" />
      </div>

      <div className="contact-content-wrapper">
        <div className="contact-text-content">
          <p>
            お仕事のご依頼・ご相談・外部パートナーとしてのお誘いなどお気軽にお問い合わせください。<br />
            ご相談・お見積りは無料で承っております。<br />
            通常土日を除く3営業日以内に内容を確認の上、メールにてご連絡させていただきます。
          </p>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>お名前 <span className="required">※</span></label>
            <input type="text" value={formData.name} onChange={e => setFormData(p => ({ ...p, name: e.target.value }))} required />
          </div>
          <div className="form-group">
            <label>フリガナ <span className="required">※</span></label>
            <input type="text" value={formData.kana} onChange={e => setFormData(p => ({ ...p, kana: e.target.value }))} required />
          </div>
          <div className="form-group">
            <label>メールアドレス <span className="required">※</span></label>
            <input type="email" value={formData.email} onChange={e => setFormData(p => ({ ...p, email: e.target.value }))} required />
          </div>
          <div className="form-group">
            <label>電話番号</label>
            <input type="tel" value={formData.tel} onChange={e => setFormData(p => ({ ...p, tel: e.target.value }))} />
          </div>
          <div className="form-group">
            <label>お問い合わせ内容 <span className="required">※</span></label>
            <textarea rows={6} value={formData.message} onChange={e => setFormData(p => ({ ...p, message: e.target.value }))} required />
          </div>
          <button type="submit" className="contact-submit-btn">
            <span>SEND MESSAGE</span>
          </button>
        </form>
      </div>

      {/* Footer Animation */}
      <div className="footer-animation-wrapper" ref={footerWrapperRef}>
        <div className="footer-anim-line" />
        <div className="footer-glitch-text" data-text="Let's have fun making things with NOI !">
          Let&apos;s have fun making things with NOI !
        </div>
        <a
          href="#fv"
          className="footer-anim-noi"
          onClick={e => { e.preventDefault(); document.getElementById('fv')?.scrollIntoView({ behavior: 'smooth' }); }}
        >
          NOI
        </a>
        <div className="footer-anim-noise">
          <Image src="/assets/images/headder_moise.png" alt="" width={150} height={60} />
        </div>
      </div>

      <footer className="footer">
        <div className="footer-copy">© NOI. ALL RIGHTS RESERVED.</div>
      </footer>

      {/* Confirm Modal */}
      {showConfirm && (
        <div style={{ display: 'flex', position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', zIndex: 9999, alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ background: '#111', border: '1px solid #333', padding: '40px', maxWidth: '500px', width: '90%', color: '#fff' }}>
            <p style={{ fontSize: '11px', letterSpacing: '0.2em', color: '#888', marginBottom: '20px' }}>CONFIRM</p>
            <p style={{ fontSize: '14px', marginBottom: '24px', lineHeight: 1.8 }}>以下の内容で送信します。よろしいですか？</p>
            <div style={{ fontSize: '13px', lineHeight: 2, borderTop: '1px solid #333', paddingTop: '16px', marginBottom: '32px', whiteSpace: 'pre-wrap', color: '#ccc' }}>
              {`お名前　　：${formData.name}\nフリガナ　：${formData.kana}\nメール　　：${formData.email}\n電話番号　：${formData.tel || '未入力'}\n\nお問い合わせ内容：\n${formData.message}`}
            </div>
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
              <button onClick={() => setShowConfirm(false)} style={{ padding: '10px 24px', background: 'transparent', border: '1px solid #555', color: '#999', cursor: 'pointer', letterSpacing: '0.1em', fontSize: '12px' }}>BACK</button>
              <button onClick={handleSend} disabled={sending} style={{ padding: '10px 24px', background: '#fff', border: 'none', color: '#000', cursor: 'pointer', letterSpacing: '0.1em', fontSize: '12px', fontWeight: 'bold' }}>
                {sending ? 'SENDING...' : 'SEND'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Alert Modal */}
      {alertState.show && (
        <div style={{ display: 'flex', position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', zIndex: 10000, alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ background: '#111', border: '1px solid #333', padding: '40px', maxWidth: '440px', width: '90%', color: '#fff', textAlign: 'center' }}>
            <p style={{ fontSize: '11px', letterSpacing: '0.3em', color: '#c8ff00', marginBottom: '16px' }}>{alertState.label}</p>
            <p style={{ fontSize: '14px', lineHeight: 2, whiteSpace: 'pre-wrap', color: '#ccc', marginBottom: '32px' }}>{alertState.message}</p>
            <button
              onClick={() => setAlertState(p => ({ ...p, show: false }))}
              style={{ padding: '10px 40px', background: alertState.type === 'success' ? '#c8ff00' : '#ff4444', border: 'none', color: alertState.type === 'success' ? '#000' : '#fff', cursor: 'pointer', letterSpacing: '0.15em', fontSize: '12px', fontWeight: 'bold' }}
            >
              CLOSE
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
