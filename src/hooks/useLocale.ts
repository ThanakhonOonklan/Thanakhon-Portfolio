import { useLocaleContext } from '@/providers';

export function useLocale() {
  const { locale, setLocale } = useLocaleContext();

  return {
    locale,
    setLocale,
    // shortcut: inline copy and project data only exist in EN/TH, so JA reuses the English versions
    isEN: locale !== 'th',
    isTH: locale === 'th',
  };
}
