'use client';

import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { useTranslation, useLocale } from '@/hooks';

interface Note {
  id: string;
  name: string;
  text: string;
  createdAt: string;
}

type Status = 'idle' | 'sending' | 'success' | 'error';

const initials = (name: string) => Array.from(name.trim()).slice(0, 2).join('').toUpperCase();

export default function VisitorNotes() {
  const { t } = useTranslation();
  const { locale, isEN } = useLocale();
  const [notes, setNotes] = useState<Note[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [loadFailed, setLoadFailed] = useState(false);
  const [name, setName] = useState('');
  const [text, setText] = useState('');
  const [website, setWebsite] = useState(''); // honeypot
  const [status, setStatus] = useState<Status>('idle');
  const [errorKey, setErrorKey] = useState('err_server');

  const load = useCallback(async () => {
    try {
      const res = await fetch('/api/notes', { cache: 'no-store' });
      if (!res.ok) throw new Error();
      const data = await res.json();
      setNotes(data.notes ?? []);
      setTotal(data.total ?? 0);
      setLoadFailed(false);
    } catch {
      setLoadFailed(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (status === 'sending') return;
    setStatus('sending');
    try {
      const res = await fetch('/api/notes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, text, website }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setErrorKey(`err_${data.error ?? 'server'}`);
        setStatus('error');
        return;
      }
      if (data.note) {
        setNotes((prev) => [data.note, ...prev]);
        setTotal((n) => n + 1);
      }
      setText('');
      setStatus('success');
    } catch {
      setErrorKey('err_server');
      setStatus('error');
    }
  };

  const fmt = (iso: string) =>
    new Date(iso).toLocaleString({ en: 'en-US', th: 'th-TH', ja: 'ja-JP' }[locale], {
      timeZone: 'Asia/Bangkok',
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    });

  const font = { fontFamily: isEN ? 'var(--font-body)' : 'var(--font-thai)' };
  const field =
    'w-full rounded-xl border border-white/10 bg-black/60 px-3.5 py-2.5 text-[14px] text-white placeholder:text-white/25 focus:outline-none focus:border-white/30';

  return (
    <section
      id="visitor-notes"
      className="scroll-mt-28"
      style={{ paddingTop: 'clamp(60px, 8vh, 100px)', paddingBottom: 'var(--space-section)' }}
    >
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-8 xl:px-4">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] gap-10 lg:gap-16 items-start">
          {/* Left: header + form */}
          <div>
            <span className="block text-[11px] font-semibold uppercase tracking-[0.25em] text-[#60A5FA] font-mono mb-2">
              {t('visitor_notes.label')}
            </span>
            <h2
              className="font-en-heading text-[36px] sm:text-[48px] md:text-[56px] tracking-wide text-white leading-[1.05] uppercase mb-4"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              {t('visitor_notes.title')}
            </h2>
            <p className="text-[16px] text-[#9CA3AF] leading-relaxed mb-8 max-w-md" style={font}>
              {t('visitor_notes.desc')}
            </p>

            <form
              onSubmit={submit}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6 flex flex-col gap-4"
            >
              <label className="flex flex-col gap-1.5">
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#9CA3AF]">
                  {t('visitor_notes.name_label')}
                </span>
                <input
                  className={field}
                  style={font}
                  value={name}
                  maxLength={40}
                  required
                  placeholder={t('visitor_notes.name_ph')}
                  onChange={(e) => setName(e.target.value)}
                />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#9CA3AF]">
                  {t('visitor_notes.text_label')}
                </span>
                <textarea
                  className={`${field} min-h-[110px] resize-y`}
                  style={font}
                  value={text}
                  maxLength={500}
                  required
                  placeholder={t('visitor_notes.text_ph')}
                  onChange={(e) => setText(e.target.value)}
                />
                <span className="self-end text-[11px] font-mono text-white/30">{text.length}/500</span>
              </label>

              {/* Honeypot: hidden from people and assistive tech, bots fill it in */}
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                className="absolute left-[-9999px] h-0 w-0 opacity-0"
              />

              <div role="status" aria-live="polite" className="min-h-0">
                {status === 'success' && (
                  <p className="rounded-lg border border-emerald-500/25 bg-emerald-500/10 px-3 py-2 text-[13px] text-emerald-300" style={font}>
                    {t('visitor_notes.success')}
                  </p>
                )}
                {status === 'error' && (
                  <p className="rounded-lg border border-red-500/25 bg-red-500/10 px-3 py-2 text-[13px] text-red-300" style={font}>
                    {t(`visitor_notes.${errorKey}`)}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={status === 'sending'}
                className="h-11 rounded-full bg-white text-black text-[14px] font-medium hover:bg-white/90 disabled:opacity-60 transition-colors cursor-pointer disabled:cursor-not-allowed"
                style={font}
              >
                {status === 'sending' ? t('visitor_notes.sending') : t('visitor_notes.submit')}
              </button>
            </form>
          </div>

          {/* Right: list */}
          <div>
            <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-5">
              <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#9CA3AF]">
                {t('visitor_notes.panel_label')}
              </span>
              <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[11px] font-mono text-white/80">
                {total} {t('visitor_notes.entries')}
              </span>
            </div>

            <div className="flex flex-col gap-3 max-h-[640px] overflow-y-auto pr-1 custom-scrollbar" data-lenis-prevent>
              {loading && <p className="text-[14px] text-white/40" style={font}>{t('visitor_notes.loading')}</p>}
              {!loading && loadFailed && <p className="text-[14px] text-red-300/80" style={font}>{t('visitor_notes.load_error')}</p>}
              {!loading && !loadFailed && notes.length === 0 && (
                <p className="text-[14px] text-white/40" style={font}>{t('visitor_notes.empty')}</p>
              )}
              {notes.map((n) => (
                <article key={n.id} className="flex gap-3.5 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <div className="h-9 w-9 shrink-0 rounded-lg border border-white/10 bg-white/10 flex items-center justify-center text-[12px] font-mono font-bold text-white">
                    {initials(n.name)}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="truncate text-[14px] font-semibold text-white" style={font}>{n.name}</h3>
                      <time dateTime={n.createdAt} className="shrink-0 text-[11px] font-mono text-white/35">
                        {fmt(n.createdAt)}
                      </time>
                    </div>
                    <p className="mt-1 whitespace-pre-line break-words text-[15px] text-white/80 leading-relaxed" style={font}>
                      {n.text}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
