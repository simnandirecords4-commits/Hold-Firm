import { useMemo, useState } from 'react';
import { BookOpen, RefreshCw } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { getLocalizedScriptures } from '../i18n/contentTranslations';

interface DailyAffirmationProps {
  today: Date;
}

export function DailyAffirmation({ today }: DailyAffirmationProps) {
  const { language, t } = useLanguage();
  const scriptures = useMemo(
    () => getLocalizedScriptures(language),
    [language]
  );

  const dayIndex = useMemo(() => {
    const startOfYear = new Date(today.getFullYear(), 0, 0).getTime();
    const dayOfYear = Math.floor((today.getTime() - startOfYear) / 86_400_000);
    return dayOfYear % scriptures.length;
  }, [today, scriptures.length]);

  const [offset, setOffset] = useState(0);

  const currentIndex = (dayIndex + offset) % scriptures.length;
  const verse = scriptures[currentIndex];

  const themeLabels: Record<typeof verse.theme, string> = {
    strength: t('themeStrength'),
    focus: t('themeFocus'),
    peace: t('themePeace'),
    renewal: t('themeRenewal'),
  };

  const handleRefresh = () => {
    setOffset((prev) => (prev + 1) % scriptures.length);
  };

  return (
    <section
      aria-label={t('dailyAffirmation')}
      className="flex flex-col justify-between gap-4 rounded-2xl border border-white/[0.08] bg-[var(--hf-surface)] px-6 py-5 sm:flex-row sm:items-center"
    >
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#9BA3B0]">
          <BookOpen className="size-3.5 shrink-0 text-[#E07A2F]" />
          <span>{t('dailyAffirmation')}</span>
          <span aria-hidden="true">·</span>
          <span>{themeLabels[verse.theme]}</span>
          <span aria-hidden="true">·</span>
          <span className="text-[#E07A2F]">{verse.ref}</span>
        </div>

        <blockquote className="font-display mt-2 text-base leading-relaxed text-[#F4F5F7] italic sm:text-lg">
          “{verse.text}”
        </blockquote>
      </div>

      <button
        type="button"
        onClick={handleRefresh}
        aria-label={t('refresh')}
        className="flex min-h-[40px] items-center justify-center gap-2 self-start rounded-xl border border-white/[0.08] bg-[var(--hf-surface-elevated)] px-3.5 py-2 text-xs font-medium text-[#F4F5F7] whitespace-nowrap shrink-0 transition-colors hover:border-[#E07A2F]/45 hover:bg-[var(--hf-surface-hover)] active:scale-[0.98] sm:self-center"
      >
        <RefreshCw className="size-3.5 text-[#E07A2F]" />
        <span>{t('refresh')}</span>
      </button>
    </section>
  );
}
