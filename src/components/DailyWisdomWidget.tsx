import { useMemo, useState } from 'react';
import { Compass, RefreshCw } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { pickRandomDailyWisdom } from '../data/dailyWisdom';
import {
  getLocalizedDailyWisdom,
  pickRandomLocalizedWisdom,
} from '../i18n/contentTranslations';

interface DailyWisdomWidgetProps {
  now?: Date;
}

export function DailyWisdomWidget({ now }: DailyWisdomWidgetProps) {
  const { language, t } = useLanguage();
  const [wisdomId, setWisdomId] = useState<string>(
    () => pickRandomDailyWisdom().id
  );

  const items = useMemo(() => getLocalizedDailyWisdom(language), [language]);
  const wisdom = useMemo(
    () => items.find((item) => item.id === wisdomId) ?? items[0],
    [items, wisdomId]
  );

  const hour = (now ?? new Date()).getHours();
  const greeting =
    hour < 12
      ? t('dailyWisdomGreetingMorning')
      : hour < 17
        ? t('dailyWisdomGreetingAfternoon')
        : t('dailyWisdomGreetingEvening');

  const handleDrawWisdom = () => {
    const next = pickRandomLocalizedWisdom(language, wisdom.id);
    setWisdomId(next.id);
  };

  return (
    <section
      aria-label={t('dailyWisdom')}
      className="flex flex-col justify-between gap-4 rounded-2xl border border-white/[0.08] bg-[var(--hf-surface)] px-6 py-5 sm:flex-row sm:items-center"
    >
      <div className="min-w-0 flex-1 text-start">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[#9BA3B0]">
          <Compass className="size-3.5 shrink-0 text-[#E07A2F]" />
          <span className="font-semibold text-[#F4F5F7]">
            {t('dailyWisdom')}
          </span>
          <span aria-hidden="true">·</span>
          <span className="text-[#F7B277]">{greeting}</span>
          <span aria-hidden="true">·</span>
          <span>
            {wisdom.kind === 'prayer'
              ? t('dailyWisdomPrayer')
              : t('dailyWisdomQuote')}
          </span>
          <span aria-hidden="true">·</span>
          <span className="text-[#D0D5DD]">{wisdom.source}</span>
        </div>

        <blockquote className="font-display mt-2.5 text-base leading-relaxed text-[#F4F5F7] italic sm:text-lg">
          “{wisdom.text}”
        </blockquote>
      </div>

      <button
        type="button"
        onClick={handleDrawWisdom}
        aria-label={t('dailyWisdomNewPrompt')}
        className="flex min-h-[40px] items-center justify-center gap-2 self-start rounded-xl border border-white/[0.08] bg-[var(--hf-surface-elevated)] px-3.5 py-2 text-xs font-medium text-[#F4F5F7] whitespace-nowrap shrink-0 transition-colors hover:border-[#E07A2F]/45 hover:bg-[var(--hf-surface-hover)] active:scale-[0.98] sm:self-center"
      >
        <RefreshCw className="size-3.5 text-[#E07A2F]" />
        <span>{t('dailyWisdomNewPrompt')}</span>
      </button>
    </section>
  );
}
