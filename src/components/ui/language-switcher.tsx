'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useLocale } from '@/hooks';
import type { Locale } from '@/types';

// Inline SVG flags: Windows has no flag emoji. To add a language: one entry in FLAGS and
// OPTIONS here, the Locale type, messages/<code>.json and src/lib/i18n.ts.
const FLAGS: Record<Locale, ReactNode> = {
  en: (
    <svg viewBox="0 0 60 40" className="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="60" height="40" fill="#012169" />
      <path d="M0 0l60 40M60 0L0 40" stroke="#fff" strokeWidth="8" />
      <path d="M0 0l60 40M60 0L0 40" stroke="#C8102E" strokeWidth="3" />
      <path d="M30 0v40M0 20h60" stroke="#fff" strokeWidth="13" />
      <path d="M30 0v40M0 20h60" stroke="#C8102E" strokeWidth="8" />
    </svg>
  ),
  th: (
    <svg viewBox="0 0 60 40" className="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="60" height="40" fill="#A51931" />
      <rect y="6.67" width="60" height="26.66" fill="#F4F5F8" />
      <rect y="13.33" width="60" height="13.34" fill="#2D2A4A" />
    </svg>
  ),
  ja: (
    <svg viewBox="0 0 60 40" className="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="60" height="40" fill="#fff" />
      <circle cx="30" cy="20" r="12" fill="#BC002D" />
    </svg>
  ),
};

const OPTIONS: { code: Locale; label: string }[] = [
  { code: 'en', label: 'English' },
  { code: 'th', label: 'ไทย' },
  { code: 'ja', label: '日本語' },
];

export default function LanguageSwitcher({ align = 'right' }: { align?: 'left' | 'right' }) {
  const { locale, setLocale } = useLocale();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const current = OPTIONS.find((o) => o.code === locale) ?? OPTIONS[0];

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Language: ${current.label}`}
        className="flex items-center gap-1.5 px-1.5 py-1 rounded-md text-white/60 focus-visible:outline-2 focus-visible:outline-white hover:text-white hover:bg-white/[0.05] transition-colors cursor-pointer"
      >
        <span className="block h-4 w-6 overflow-hidden rounded-[3px]">{FLAGS[current.code]}</span>
        <svg
          className={`w-3 h-3 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
        </svg>
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label="Language"
          className={`absolute ${align === 'left' ? 'left-0' : 'right-0'} top-full mt-2 min-w-[150px] rounded-xl bg-[var(--bg-elevated)]/95 backdrop-blur-2xl border border-white/10 p-1.5 shadow-[0_16px_40px_rgba(0,0,0,0.25)] z-50`}
        >
          {OPTIONS.map(({ code, label }) => (
            <li key={code} role="option" aria-selected={locale === code}>
              <button
                type="button"
                onClick={() => {
                  setLocale(code);
                  setOpen(false);
                }}
                className={`flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-[13px] cursor-pointer transition-colors hover:bg-white/[0.06] ${
                  locale === code ? 'text-white' : 'text-white/60 hover:text-white'
                }`}
              >
                <span className="block h-4 w-6 overflow-hidden rounded-[3px]">{FLAGS[code]}</span>
                <span className="flex-1 text-left">{label}</span>
                {locale === code && (
                  <svg className="w-3.5 h-3.5 text-[var(--accent)]" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                )}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
