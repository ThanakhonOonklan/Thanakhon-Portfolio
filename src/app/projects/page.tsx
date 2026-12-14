'use client';

import Link from 'next/link';
import { TechIcon } from '@/components/projects/TechIcon';
import { LanguageSwitcher, ThemeToggle } from '@/components/ui';
import { useLocale, useTranslation } from '@/hooks';
import { archiveProjects } from '@/data/archiveProjects';
import { archiveDescriptionsJa } from '@/data/content.ja';

export default function ProjectsPage() {
  const { isEN, locale } = useLocale();
  const { t } = useTranslation();

  return (
    <main className="min-h-screen" style={{ backgroundColor: 'var(--bg-primary)' }}>
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 md:px-8 xl:px-4 pt-16 pb-24">

        {/* Page Header */}
        <div className="mb-16">
          <div className="flex items-center justify-between gap-4 mb-3">
            <span className="block text-[11px] font-semibold uppercase tracking-[0.25em] text-[var(--ink-muted)] font-mono">
              {t('ui.archive_label')}
            </span>
            <div className="flex items-center gap-3">
              <LanguageSwitcher />
              <ThemeToggle />
            </div>
          </div>
          <h1
            className="font-en-heading text-[48px] sm:text-[64px] md:text-[80px] font-normal tracking-wide text-white leading-tight mb-4 uppercase"
            style={{
              fontFamily: 'var(--font-heading)',
              fontWeight: 400,
            }}
          >
            Technical Projects
          </h1>
          <p
            className="max-w-xl"
            style={{ fontSize: '16px', color: 'var(--ink-muted)', fontFamily: isEN ? 'var(--font-body)' : 'var(--font-thai)' }}
          >
            {t('ui.archive_blurb')}
          </p>
        </div>

        {/* Projects Table */}
        <div className="flex flex-col">
          {archiveProjects.map((project, idx) => (
            <a
              key={project.id}
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group grid grid-cols-[3.25rem_1fr_auto] sm:grid-cols-[4rem_1fr_auto] gap-4 sm:gap-6 border-t border-white/[0.07] py-5 sm:py-6 transition-colors duration-200 cursor-pointer"
              style={{ paddingLeft: '8px', paddingRight: '8px' }}
            >
              {/* Index Number */}
              <div className="flex items-center justify-start self-center">
                <span
                  className="font-en-heading text-[26px] sm:text-[34px] tracking-[0.08em] text-transparent select-none"
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontWeight: 400,
                    letterSpacing: '0.08em',
                    WebkitTextStroke: '1.5px color-mix(in srgb, var(--ink) 40%, transparent)',
                    lineHeight: 1,
                  }}
                >
                  {String(idx + 1).padStart(2, '0')}
                </span>
              </div>

              {/* Main Content */}
              <div className="flex flex-col gap-2.5">
                {/* Title */}
                <h2
                  className="font-en-body font-semibold text-white text-[18px] leading-snug group-hover:text-[var(--accent)] transition-colors duration-200"
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontWeight: 600,
                  }}
                >
                  {project.title}
                </h2>

                {/* Description */}
                <p
                  className="text-[16px] leading-relaxed line-clamp-2"
                  style={{ color: 'var(--ink-muted)', fontFamily: isEN ? 'var(--font-body)' : 'var(--font-thai)' }}
                >
                  {locale === 'ja' ? archiveDescriptionsJa[project.id] ?? project.description : isEN ? project.description : project.descriptionTh}
                </p>

                {/* Tech Icons */}
                {project.techStack.length > 0 && (
                  <div className="flex items-center gap-2 flex-wrap mt-0.5">
                    {project.techStack.map((tech) => (
                      <TechIcon key={tech} tech={tech} />
                    ))}
                  </div>
                )}
              </div>

              {/* GitHub Arrow */}
              <div className="flex items-center justify-center self-center">
                <svg
                  className="w-4 h-4 text-[var(--ink-muted)] group-hover:text-white transition-all duration-200 shrink-0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.8}
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                </svg>
              </div>
            </a>
          ))}
          {/* Bottom border */}
          <div className="border-t border-white/[0.07]" />
        </div>

        {/* Back to Home */}
        <div className="mt-12 flex justify-start">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-[14px] text-[var(--ink-muted)] hover:text-white transition-colors duration-200 group"
            style={{ fontFamily: isEN ? 'var(--font-body)' : 'var(--font-thai)' }}
          >
            <svg
              className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform duration-200"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
            </svg>
            {t('ui.back_home')}
          </Link>
        </div>

      </div>
    </main>
  );
}
