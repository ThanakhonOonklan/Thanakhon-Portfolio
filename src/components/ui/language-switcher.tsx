'use client';

import type { ReactNode } from 'react';
import { useLocale } from '@/hooks';
import type { Locale } from '@/types';

// Inline SVG flags: Windows has no flag emoji. To add JP later, add one entry here
// (+ extend the Locale type and add messages/ja.json).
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
};

const OPTIONS: { code: Locale; label: string }[] = [
  { code: 'en', label: 'English' },
  { code: 'th', label: 'ไทย' },
];

export default function LanguageSwitcher() {
  const { locale, setLocale } = useLocale();

  return (
    <div role="group" aria-label="Language" className="flex items-center gap-1.5">
      {OPTIONS.map(({ code, label }) => {
        const active = locale === code;
        return (
          <button
            key={code}
            type="button"
            onClick={() => setLocale(code)}
            aria-label={label}
            aria-pressed={active}
            title={label}
            className={`h-4 w-6 sm:h-[18px] sm:w-[27px] overflow-hidden rounded-[3px] cursor-pointer transition-all duration-200 ${
              active
                ? 'opacity-100 ring-1 ring-white/70 ring-offset-2 ring-offset-black/0'
                : 'opacity-40 hover:opacity-80'
            }`}
          >
            {FLAGS[code]}
          </button>
        );
      })}
    </div>
  );
}
