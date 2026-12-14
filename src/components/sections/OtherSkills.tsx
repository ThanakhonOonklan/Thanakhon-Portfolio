'use client';

import { useRef, useState } from 'react';
import { otherSkills } from '@/data/otherSkills';
import { otherSkillsJa } from '@/data/content.ja';
import { useLocale, useTranslation } from '@/hooks';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { registerGSAP } from '@/lib/gsap';
import { Lightbox } from '@/components/ui';
import { TechIcon } from '@/components/projects/TechIcon';

export default function OtherSkills() {
  registerGSAP();
  const sectionRef = useRef<HTMLElement>(null);
  const { t } = useTranslation();
  const { isEN, locale } = useLocale();
  const [lightboxData, setLightboxData] = useState<{ images: string[], index: number } | null>(null);

  useGSAP(() => {
    // Reveal animation for section headers (gsap-reveal)
    gsap.utils.toArray<HTMLElement>('.gsap-reveal').forEach((el) => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        }
      );
    });

    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 500);

    return () => clearTimeout(timer);
  }, { scope: sectionRef });

  return (
    <section
      id="other-skills"
      ref={sectionRef}
      style={{
        backgroundColor: 'transparent',
        paddingTop: 'clamp(60px, 8vh, 100px)',
        paddingBottom: 'var(--space-section)',
      }}
    >
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-8 xl:px-4">
        {/* Section Header */}
        <div className="mb-12 sm:mb-16">
          <span className="block text-[11px] font-semibold uppercase tracking-[0.25em] text-[var(--ink-muted)] font-mono mb-2 gsap-reveal">
            {t('other_skills.label')}
          </span>
          <h2
            className="font-en-heading text-[36px] sm:text-[48px] md:text-[56px] tracking-wide text-white leading-[1.05] uppercase gsap-reveal"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            {t('other_skills.title')}
          </h2>
        </div>

        {/* Cards Grid */}
        <div className="flex flex-col gap-16 sm:gap-20">
          {otherSkills.map((item, index) => {
            const description =
              (locale === 'ja' ? otherSkillsJa[item.id]?.description : undefined) ??
              (isEN && item.descriptionEn ? item.descriptionEn : item.description);

            return (
              <div
                key={item.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 xl:gap-10 items-start"
              >
                {/* Content Column — always order-1 so it shows above images on mobile */}
                <div className="flex flex-col gap-6 lg:col-span-5 order-1">
                  {/* Category + Year */}
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-1.5">
                      <span
                        className="text-[11px] font-semibold uppercase tracking-[0.25em] font-mono"
                        style={{ color: 'var(--accent)' }}
                      >
                        {item.category}
                      </span>
                      <span
                        className="text-[12px] sm:text-[13px] font-mono tracking-wider"
                        style={{ color: 'var(--ink-muted)' }}
                      >
                        {item.year}
                      </span>
                    </div>

                    {/* Title */}
                    <h3
                      className="text-white font-en-heading uppercase leading-tight tracking-wide"
                      style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: 'clamp(28px, 4vw, 37px)',
                        letterSpacing: '0.04em',
                      }}
                    >
                      {item.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <p
                    className="leading-relaxed"
                    style={{
                      fontSize: '16px',
                      color: 'var(--ink-muted)',
                      fontFamily: isEN ? 'var(--font-body)' : 'var(--font-thai)',
                      fontWeight: 400,
                    }}
                  >
                    {description}
                  </p>

                  {/* Tools / Tech Used */}
                  {item.tools && item.tools.length > 0 && (
                    <div className="pt-2">
                      <span className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--ink-muted)] font-mono mb-3">
                        {isEN ? 'Tools Used' : 'เครื่องมือที่ใช้'}
                      </span>
                      <div className="flex flex-wrap items-center gap-3">
                        {item.tools.map((tool) => (
                          <TechIcon key={tool} tech={tool} />
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Image / Gallery Column — order-2 so it shows below content on mobile */}
                <div className="lg:col-span-7 order-2">
                  {item.images && item.images.length > 0 ? (
                    /* Responsive grid: 2-col centered on mobile, 3-col on desktop */
                    <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-3 lg:gap-4 justify-items-center">
                      {item.images.map((img, i) => (
                        <div
                          key={i}
                          className="relative flex items-center justify-center cursor-pointer group w-full"
                          onClick={() => setLightboxData({ images: item.images || [], index: i })}
                        >
                          <div className="max-w-full overflow-hidden rounded-lg">
                            {/* eslint-disable-next-line @next/next/no-img-element -- size unknown at build time, intrinsic aspect ratio needed */}
                            <img
                              src={img}
                              alt={`${item.title} image ${i + 1}`}
                              className="block w-full h-auto object-contain"
                              style={{
                                /* Limit image height on small screens so they don't dominate */
                                maxHeight: 'min(200px, 40vw)',
                              }}
                              loading="lazy"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    /* Placeholder when no images */
                    <div
                      className="w-full flex items-center justify-center"
                      style={{ aspectRatio: '16/10' }}
                    >
                      <span
                        className="font-[family-name:var(--font-heading)] text-[var(--text-muted)] font-en-heading select-none opacity-20"
                        style={{ fontSize: 'clamp(3rem, 6vw, 5rem)' }}
                      >
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      <Lightbox
        isOpen={!!lightboxData}
        images={lightboxData?.images || []}
        initialIndex={lightboxData?.index || 0}
        onClose={() => setLightboxData(null)}
      />
    </section>
  );
}
