'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { registerGSAP } from '@/lib/gsap';
import { getLenis } from '@/providers/SmoothScrollProvider';
import { useTranslation } from '@/hooks';
import { LanguageSwitcher, PortraitFallback, ThemeToggle } from '@/components/ui';

// Heights (% of the ornament box) of the strokes hanging from the upper-right frame edge.
const ORNAMENT = [14, 34, 50, 58, 46, 72, 52, 22];

export default function Hero() {
  const { t } = useTranslation();
  const rootRef = useRef<HTMLElement>(null);
  const [imgError, setImgError] = useState(false);

  useGSAP(
    () => {
      registerGSAP();
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.from('.hero-frame', { opacity: 0, duration: 0.35 })
        .from('.hero-wordmark', { opacity: 0, y: 24, duration: 0.5 }, 0.1)
        // portrait stays visible from first paint; only a small settle
        .from('.hero-portrait img', { y: 14, scale: 1.02, duration: 0.6 }, 0.1)
        .from('[data-hero-reveal]', { opacity: 0, y: 10, duration: 0.4, stagger: 0.05 }, 0.3);

      gsap.to('.hero-scroll', {
        opacity: 0,
        ease: 'none',
        scrollTrigger: { trigger: rootRef.current, start: 'top top', end: '25% top', scrub: true },
      });
    },
    // empty deps: theme / locale changes re-render without replaying the entrance
    { scope: rootRef, dependencies: [] }
  );

  const scrollToAbout = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const lenis = getLenis();
    if (!lenis) return; // native hash scroll as fallback
    e.preventDefault();
    lenis.scrollTo('#about');
    history.replaceState(null, '', '#about');
  };

  return (
    <section id="hero" ref={rootRef} className="hero">
      <div className="hero-frame">
        <div className="hero-ornament" aria-hidden="true">
          {ORNAMENT.map((h, i) => (
            <span key={i} style={{ height: `${h}%` }} />
          ))}
        </div>

        <div className="hero-intro" data-hero-reveal>
          <LanguageSwitcher align="left" />
          <div>
            <h2 className="hero-serif">{t('hero.intro_title')}</h2>
            <p className="hero-serif">{t('hero.intro_body')}</p>
          </div>
        </div>

        <div className="hero-note" data-hero-reveal>
          <ThemeToggle />
          <div>
            <p className="hero-script date">{t('hero.place_date')}</p>
            <p className="hero-serif note">{t('hero.note')}</p>
          </div>
        </div>

        <p className="hero-role hero-serif" data-hero-reveal>
          {t('hero.role')}
        </p>

        <div className="hero-stage">
          <h1 className="hero-wordmark hero-display">Thanakhon</h1>

          <div className="hero-portrait">
            {!imgError ? (
              <Image
                src="/images/profile/hero-portrait.webp"
                alt={t('hero.portrait_alt')}
                width={536}
                height={1031}
                // already a trimmed 41 KB WebP with alpha; the optimizer would only re-encode it
                unoptimized
                priority
                draggable={false}
                onError={() => setImgError(true)}
              />
            ) : (
              <div className="h-full aspect-[536/1031]">
                <PortraitFallback />
              </div>
            )}
          </div>

          <p className="hero-signature hero-script" aria-hidden="true">
            Thanakhon
          </p>
        </div>

        <div className="hero-news" data-hero-reveal>
          <h3 className="hero-serif">{t('hero.news_title')}</h3>
          <p className="hero-serif">{t('hero.news_body')}</p>
        </div>

        <div className="hero-quote" data-hero-reveal>
          <h3 className="hero-serif">{t('hero.quote_title')}</h3>
          <p className="hero-serif quote">{t('hero.quote_body')}</p>
          <p className="hero-serif credit">{t('hero.quote_credit')}</p>
        </div>

        <a href="#about" onClick={scrollToAbout} className="hero-scroll hero-serif">
          <span className="label">{t('hero.scroll')}</span>
          <span className="rule" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
