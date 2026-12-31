'use client';

import { useState } from 'react';
import { certificates } from '@/data/certificates';
import { useLocale, useTranslation } from '@/hooks';
import { Lightbox } from '@/components/ui';
import type { Certificate } from '@/types';
import Image from 'next/image';

const INITIAL_COUNT = 6;

export default function Certificates() {
  const { t } = useTranslation();
  const [activeCert, setActiveCert] = useState<Certificate | null>(null);

  const [showAll, setShowAll] = useState(false);
  const { isEN } = useLocale();
  const shown = showAll ? certificates : certificates.slice(0, INITIAL_COUNT);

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
          <span className="block text-[13px] font-semibold uppercase tracking-[0.18em] text-[#9CA3AF] font-mono mb-2">
            {t('certificates.label')}
          </span>
          <h2
            className="font-en-heading text-[36px] sm:text-[48px] md:text-[56px] tracking-wide text-white leading-[1.05] uppercase"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            {t('certificates.title')}
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-8 sm:gap-x-8 sm:gap-y-12">
          {shown.map((cert) => (
            <button
              key={cert.id}
              type="button"
              onClick={() => setActiveCert(cert)}
              className="flex cursor-pointer flex-col gap-3 text-left"
            >
              <span className="relative block aspect-[1600/1131] w-full overflow-hidden rounded-md bg-white/[0.04]">
                <Image
                  src={cert.imageUrl!}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 400px, 50vw"
                  className="object-contain"
                />
              </span>
              <span className="flex flex-col gap-1 font-[family-name:var(--font-body)]">
                <span className="text-[14px] sm:text-[16px] font-semibold leading-snug text-white">{cert.title}</span>
                <span className="text-[13px] sm:text-[14px] leading-snug text-[#9CA3AF]">
                  {cert.organization} · {cert.year.slice(-4)}
                </span>
              </span>
            </button>
          ))}
        </div>

        {certificates.length > INITIAL_COUNT && (
          <div className="flex justify-center mt-12">
            <button
              type="button"
              onClick={() => setShowAll(!showAll)}
              aria-expanded={showAll}
              className="cursor-pointer rounded-lg border border-white/15 bg-white/5 px-5 py-2.5 text-[14px] text-[#D1D5DB] transition-colors duration-200 hover:border-white/30 hover:bg-white/10 hover:text-white"
              style={{ fontFamily: isEN ? 'var(--font-body)' : 'var(--font-thai)' }}
            >
              {showAll ? t('ui.read_less') : `${t('certificates.show_all')} (${certificates.length})`}
            </button>
          </div>
        )}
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
