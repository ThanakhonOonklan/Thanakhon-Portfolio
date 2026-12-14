'use client';

import { useState } from 'react';
import { certificates } from '@/data/certificates';
import { useTranslation } from '@/hooks';
import { Lightbox } from '@/components/ui';
import type { Certificate } from '@/types';
import Image from 'next/image';

export default function Certificates() {
  const { t } = useTranslation();
  const [activeCert, setActiveCert] = useState<Certificate | null>(null);

  const certList = certificates.filter((c) => !!c.imageUrl);
  const landscape = certList.filter((c) => !c.isPortrait);
  const portrait = certList.filter((c) => c.isPortrait);

  const renderCert = (cert: Certificate, heightClass: string) => (
    <div
      key={cert.id}
      className="gsap-reveal group relative flex items-center justify-center cursor-pointer"
      onClick={() => setActiveCert(cert)}
      role="button"
      aria-label={`View ${cert.title}`}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter') setActiveCert(cert);
      }}
    >
      {/* Image only (no frame/background) */}
      <div className="relative max-w-full">
        <Image
          src={cert.imageUrl!}
          alt={cert.title}
          width={cert.isPortrait ? 1131 : 1600}
          height={cert.isPortrait ? 1600 : 1131}
          sizes={cert.isPortrait ? "(min-width: 640px) 260px, 70vw" : "(min-width: 1024px) 380px, (min-width: 640px) 45vw, 100vw"}
          className={`block w-auto max-w-full rounded-md shadow-xl ${heightClass}`}
        />
    
      </div>
    </div>
  );


  return (
    <section
      id="certificates"
      style={{
        backgroundColor: 'transparent',
        paddingTop: 'clamp(60px, 8vh, 100px)',
        paddingBottom: 'var(--space-section)',
      }}
    >
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-8 xl:px-4">
        {/* Section Header */}
        <div className="mb-12 sm:mb-16">
          <span className="block text-[11px] font-semibold uppercase tracking-[0.25em] text-[#9CA3AF] font-mono mb-2 gsap-reveal">
            {t('certificates.label')}
          </span>
          <h2
            className="font-en-heading text-[36px] sm:text-[48px] md:text-[56px] tracking-wide text-white leading-[1.05] uppercase gsap-reveal"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            {t('certificates.title')}
          </h2>
        </div>

        {/* Grouped by orientation so every row has matching heights: landscape first, then portrait */}
        <div className="flex flex-col gap-10 sm:gap-12">
          <div className="flex flex-wrap justify-center gap-6 sm:gap-8">
            {landscape.map((cert) => renderCert(cert, 'h-auto sm:h-[180px] lg:h-[185px] xl:h-[230px]'))}
          </div>
          {portrait.length > 0 && (
            <div className="flex flex-wrap justify-center gap-6 sm:gap-8">
              {portrait.map((cert) => renderCert(cert, 'h-[300px] sm:h-[300px] xl:h-[340px]'))}
            </div>
          )}
        </div>
      </div>

      {/* Lightbox Modal */}
      <Lightbox
        isOpen={!!activeCert}
        imageUrl={activeCert?.imageUrl ?? null}
        alt={activeCert?.title}
        onClose={() => setActiveCert(null)}
      />
    </section>
  );
}
