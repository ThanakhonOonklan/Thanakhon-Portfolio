'use client';

import { useRef, useEffect, useState } from 'react';
import Image from 'next/image';
import { gsap } from 'gsap';
import { registerGSAP } from '@/lib/gsap';
import { PortraitFallback } from '@/components/ui';

const SPOTLIGHT_MASK =
  'radial-gradient(circle 280px at var(--mx, -1000px) var(--my, -1000px), black 35%, transparent 100%)';

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const nameRef = useRef<HTMLDivElement>(null);
  const textContainerRef = useRef<HTMLDivElement>(null);
  const [imgError, setImgError] = useState(false);

  // Spotlight position lives in CSS variables (no React re-render per pointer move)
  const spotlightRef = useRef<HTMLSpanElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    registerGSAP();

    const ctx = gsap.context(() => {
      // Text entrance animation
      if (nameRef.current) {
        gsap.fromTo(
          nameRef.current,
          { opacity: 0, scale: 0.94, y: 20 },
          { opacity: 1, scale: 1, y: 0, duration: 1.4, ease: 'power3.out' }
        );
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
      className="relative h-svh min-h-[600px] w-full flex items-end justify-center overflow-hidden select-none cursor-default"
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
        className="absolute top-[22%] lg:top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center z-10 pointer-events-none select-none flex items-center justify-center whitespace-nowrap w-full px-2"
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

      {/* Foreground Layer: Person Portrait (z-20). Sized by screen height: the top 22% of the picture is empty,
          so the head always clears the menu. */}
      <div
        className="relative z-20 flex flex-col items-center justify-end pointer-events-none [mask-image:linear-gradient(to_bottom,black_85%,transparent_100%)]"
      >
        {!imgError ? (
          <Image
            src="/images/profile/profile-3.jpg"
            alt="Thanakhon Oonklan"
            width={800}
            height={1076}
            priority
            onError={() => setImgError(true)}
            draggable={false}
            className="h-[88svh] min-h-[528px] lg:h-[108svh] lg:min-h-[648px] max-h-[1200px] w-auto max-w-none object-contain object-bottom drop-shadow-[0_25px_60px_rgba(0,0,0,0.9)] block select-none pointer-events-none"
            style={{ userSelect: 'none', WebkitUserSelect: 'none', WebkitUserDrag: 'none' } as React.CSSProperties}
          />
        ) : (
          <div className="w-[360px] sm:w-[440px] md:w-[500px] h-[600px] sm:h-[680px] md:h-[740px]">
            <PortraitFallback />
          </div>
        )}
      </div>
    </section>
  );
}
