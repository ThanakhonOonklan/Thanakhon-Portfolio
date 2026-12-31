'use client';

import { useRef, useEffect, useState } from 'react';
import Image from 'next/image';
import { gsap } from 'gsap';
import { registerGSAP } from '@/lib/gsap';
import { PortraitFallback } from '@/components/ui';
import { useLocale, useTranslation } from '@/hooks';
import { getLenis } from '@/providers/SmoothScrollProvider';

const SPOTLIGHT_MASK =
  'radial-gradient(circle 280px at var(--mx, -1000px) var(--my, -1000px), black 35%, transparent 100%)';

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const nameRef = useRef<HTMLDivElement>(null);
  const textContainerRef = useRef<HTMLDivElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);
  const [imgError, setImgError] = useState(false);
  const { t } = useTranslation();
  const { isEN } = useLocale();
  const resume = `CV-Thanakhon-Oonklan-${isEN ? 'EN' : 'TH'}.pdf`;
  const font = isEN ? 'var(--font-body)' : 'var(--font-thai)';

  // Spotlight position lives in CSS variables (no React re-render per pointer move)
  const spotlightRef = useRef<HTMLSpanElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    registerGSAP();

    const ctx = gsap.context(() => {
      // 1. Text entrance animation
      if (nameRef.current) {
        gsap.fromTo(
          nameRef.current,
          { opacity: 0, scale: 0.94, y: 20 },
          { opacity: 1, scale: 1, y: 0, duration: 1.4, ease: 'power3.out' }
        );
      }

      // 2. Scroll indicator fade on scroll
      if (scrollIndicatorRef.current) {
        gsap.to(scrollIndicatorRef.current, {
          opacity: 0,
          y: 20,
          ease: 'none',
          scrollTrigger: {
            trigger: '#hero',
            start: 'top top',
            end: '30% top',
            scrub: true,
          },
        });
      }
    });

    return () => ctx.revert();
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!textContainerRef.current) return;
    const rect = textContainerRef.current.getBoundingClientRect();
    spotlightRef.current?.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    spotlightRef.current?.style.setProperty('--my', `${e.clientY - rect.top}px`);
    setIsHovered(true);
  };

  const handlePointerLeave = () => {
    setIsHovered(false);
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative h-screen min-h-[600px] sm:min-h-[750px] md:min-h-[850px] w-full flex items-end justify-center overflow-hidden select-none cursor-default"
      style={{ backgroundColor: 'var(--bg-primary)', userSelect: 'none', WebkitUserSelect: 'none' }}
    >
      {/* Background Layer: 3 Concentric Circles (Responsive Scale) */}
      <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none overflow-hidden scale-75 sm:scale-90 md:scale-100 transition-transform">
        {/* Large Circle */}
        <div className="absolute w-[880px] h-[880px] min-w-[880px] min-h-[880px] rounded-full border border-white/[0.03]" />
        {/* Medium Circle */}
        <div className="absolute w-[580px] h-[580px] min-w-[580px] min-h-[580px] rounded-full border border-white/[0.035]" />
        {/* Small Circle */}
        <div className="absolute w-[300px] h-[300px] min-w-[300px] min-h-[300px] rounded-full border border-white/[0.04]" />
      </div>

      {/* Giant Stroke Typography Behind Person (z-10) */}
      <div
        ref={nameRef}
        className="absolute top-[28%] sm:top-[34%] md:top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center z-10 pointer-events-none select-none flex items-center justify-center whitespace-nowrap w-full px-2"
      >
        <div ref={textContainerRef} className="relative inline-block max-w-full">
          {/* Base Layer: White Stroke Text */}
          <h1
            className="hero-background-name font-en-heading tracking-wide uppercase whitespace-nowrap text-transparent block select-none"
          >
            THANAKHON OONKLAN
          </h1>

          {/* Spotlight Layer: Perfectly Aligned Pixel-for-Pixel with Base Layer */}
          <span
            ref={spotlightRef}
            aria-hidden="true"
            className="hero-background-name-spotlight absolute inset-0 font-en-heading tracking-wide uppercase whitespace-nowrap text-transparent transition-opacity duration-300 pointer-events-none block select-none"
            style={{
              opacity: isHovered ? 1 : 0,
              // match the base <h1> (global h1 rule sets these) so both layers line up exactly
              fontFamily: 'var(--font-heading)',
              letterSpacing: '0.02em',
              maskImage: SPOTLIGHT_MASK,
              WebkitMaskImage: SPOTLIGHT_MASK,
            }}
          >
            THANAKHON OONKLAN
          </span>
        </div>
      </div>

      {/* Foreground Layer: Person Portrait (z-20) */}
      <div
        className="relative z-20 flex flex-col items-center justify-end pointer-events-none [mask-image:linear-gradient(to_bottom,black_85%,transparent_100%)]"
      >
        {!imgError ? (
          <Image
            src="/images/profile/profile-3.jpg"
            alt="Thanakhon Oonklan"
            width={600}
            height={800}
            priority
            onError={() => setImgError(true)}
            draggable={false}
            className="h-[680px] sm:h-[720px] md:h-[760px] lg:h-[800px] w-auto max-w-none object-contain object-bottom drop-shadow-[0_25px_60px_rgba(0,0,0,0.9)] block select-none pointer-events-none"
            style={{ userSelect: 'none', WebkitUserSelect: 'none', WebkitUserDrag: 'none' } as React.CSSProperties}
          />
        ) : (
          <div className="w-[360px] sm:w-[440px] md:w-[500px] h-[600px] sm:h-[680px] md:h-[740px]">
            <PortraitFallback />
          </div>
        )}
      </div>

      {/* One screen tall: the section can be taller than the window, and the buttons must stay visible */}
      <div className="absolute inset-x-0 top-0 z-30 h-svh max-h-full pointer-events-none">
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[var(--bg-primary)] via-[var(--bg-primary)]/85 to-transparent lg:hidden" />

        <div className="relative mx-auto flex h-full w-full max-w-7xl flex-col items-center justify-end px-4 pb-8 text-center sm:px-6 md:px-8 lg:items-start lg:text-left xl:px-4">
          <div className="pointer-events-auto max-w-md lg:max-w-xs xl:max-w-md">
            <span
              className="mb-2 block text-[15px] font-semibold uppercase tracking-[0.12em] font-en-body"
              style={{ color: 'var(--accent)' }}
            >
              {t('hero.caption')}
            </span>
            <p style={{ color: '#D1D5DB', fontSize: '16px', lineHeight: 1.6, fontFamily: font }}>{t('hero.intro')}</p>
            <div className="mt-4 flex flex-wrap justify-center gap-3 lg:justify-start" style={{ fontFamily: font }}>
              <a
                href="#projects"
                onClick={(e) => {
                  const lenis = getLenis();
                  if (!lenis) return;
                  e.preventDefault();
                  lenis.scrollTo('#projects');
                }}
                className="inline-flex h-11 items-center rounded-full border border-white bg-white px-6 text-[14px] font-semibold !text-black transition-colors duration-200 hover:bg-white/85"
              >
                {t('hero.cta_work')}
              </a>
              <a
                href={`/resume/${resume}`}
                download={resume}
                className="inline-flex h-11 items-center rounded-full border border-white/30 bg-black/40 px-6 text-[14px] font-semibold transition-colors duration-200 hover:border-white/60"
              >
                {t('about.resume_link')}
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Right: Minimal Scroll Down indicator */}
        <div
          ref={scrollIndicatorRef}
          className="absolute bottom-8 right-10 hidden flex-col items-center gap-3 select-none lg:flex"
        >
          <div className="w-px h-10 bg-gradient-to-b from-transparent via-white/30 to-white/70" />
          <span className="text-[12px] text-white/60 tracking-[0.25em] font-en-body uppercase [writing-mode:vertical-rl]">
            SCROLL DOWN
          </span>
        </div>
      </div>
    </section>
  );
}
