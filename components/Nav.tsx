'use client';
import Image from 'next/image';
import Link from 'next/link';

export default function Nav() {
  return (
    <header className="floating-nav">
      <nav>
        <ul>
          <li><Link href="/#fv">TOP</Link></li>
          <li><Link href="/about">ABOUT</Link></li>
          <li><Link href="/works">WORKS</Link></li>
          <li><Link href="/#skill">SKILL</Link></li>
          <li><Link href="/#contact">CONTACT</Link></li>
        </ul>
        <div className="nav-sns-links">
          <a href="https://www.instagram.com/chum.portfolio/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
            <Image src="/assets/images/instagram.png" alt="Instagram" width={28} height={28} />
          </a>
          <a href="https://x.com/chimcham1216" target="_blank" rel="noopener noreferrer" aria-label="X">
            <Image src="/assets/images/x.png" alt="X" width={28} height={28} />
          </a>
        </div>
      </nav>
    </header>
  );
}
