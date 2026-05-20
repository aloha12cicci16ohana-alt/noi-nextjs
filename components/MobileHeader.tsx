'use client';
import { useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';

function openMenu() {
  document.body.classList.add('is-menu-open');
}

function closeMenu() {
  document.body.classList.remove('is-menu-open');
}

export default function MobileHeader() {
  useEffect(() => {
    return () => {
      // Clean up on unmount
      document.body.classList.remove('is-menu-open');
    };
  }, []);

  return (
    <>
      <div className="mobile-header-bar">
        <Link href="/#fv" className="logo" onClick={closeMenu}>NOI</Link>
        <div className="mobile-header-right">
          <div className="mobile-menu-text-btn" id="mobileMenuBtn" onClick={openMenu}>ME<br />NU</div>
          <div className="mobile-close-x" id="mobileCloseBtn" onClick={closeMenu}>
            <span /><span />
          </div>
        </div>
      </div>

      <div className="mobile-fullscreen-menu" id="mobileFullscreenMenu">
        <div className="menu-bg-circle" />
        <div className="menu-content-inner">
          <nav className="mobile-nav-links">
            <ul>
              <li><Link href="/#fv" onClick={closeMenu}>Top</Link></li>
              <li><Link href="/about" onClick={closeMenu}>About</Link></li>
              <li><Link href="/works" onClick={closeMenu}>Works</Link></li>
              <li><Link href="/#skill" onClick={closeMenu}>Skill</Link></li>
              <li><Link href="/#contact" onClick={closeMenu}>Contact</Link></li>
            </ul>
          </nav>
          <div className="mobile-sns-links">
            <a href="https://www.instagram.com/chum.portfolio/" target="_blank" rel="noopener noreferrer" className="sns-icon-placeholder" aria-label="Instagram">
              <Image src="/assets/images/instagram.png" alt="Instagram" width={20} height={20} />
            </a>
            <a href="https://x.com/chimcham1216" target="_blank" rel="noopener noreferrer" className="sns-icon-placeholder" aria-label="X">
              <Image src="/assets/images/x.png" alt="X" width={20} height={20} />
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
