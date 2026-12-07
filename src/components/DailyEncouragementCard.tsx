import { CalendarCheck, RotateCcw, Shuffle, Sparkles } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { DailyEncouragementItem } from '../data/encouragements';
import { DayStatus } from '../types/holdfirm';

interface DailyEncouragementCardProps {
  todayKey: string;
  todayStatus: DayStatus | undefined;
  encouragement: DailyEncouragementItem | null;
  onMarkCleanAndDraw: () => void;
  onDrawAnother: () => void;
  onRequestSlip: () => void;
}

export function DailyEncouragementCard({
  todayKey,
  todayStatus,
  encouragement,
  onMarkCleanAndDraw,
  onDrawAnother,
  onRequestSlip,
}: DailyEncouragementCardProps) {
  const { t } = useLanguage();
  const isClean = todayStatus === 'clean';
  const isSlip = todayStatus === 'slip';

  return (
    <section
      aria-label={t('dailyEncouragement')}
      className="rounded-2xl border border-white/[0.08] bg-[var(--hf-surface)] px-6 py-5"
    >
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#9BA3B0]">
            <Sparkles className="size-3.5 shrink-0 text-[#E07A2F]" />
            <span className="text-[#E07A2F]">{t('dailyEncouragement')}</span>
            <span aria-hidden="true">·</span>
            {isClean && encouragement ? (
              <>
                <span>
                  {encouragement.kind === 'scripture'
                    ? t('shortScripture')
                    : t('motivationalQuote')}
                </span>
                <span aria-hidden="true">·</span>
                <span className="text-[#F4F5F7]">{encouragement.source}</span>
              </>
            ) : (
              <span className="font-mono tabular-nums">{todayKey}</span>
            )}
          </div>

          {isClean && encouragement ? (
            <blockquote className="font-display mt-2.5 text-base leading-relaxed text-[#F4F5F7] italic sm:text-lg">
              “{encouragement.text}”
            </blockquote>
          ) : (
            <p className="mt-2 text-sm leading-relaxed text-[#D0D5DD]">
              {isSlip
                ? t('encouragementSlipMsg')
                : t('encouragementPromptMsg')}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          {isClean ? (
            <button
              type="button"
              onClick={onDrawAnother}
              className="flex min-h-[40px] items-center justify-center gap-2 rounded-xl border border-white/[0.08] bg-[var(--hf-surface-elevated)] px-3.5 py-2 text-xs font-medium text-[#F4F5F7] whitespace-nowrap shrink-0 transition-colors hover:border-[#E07A2F]/45 hover:bg-[var(--hf-surface-hover)] active:scale-[0.98]"
            >
              <Shuffle className="size-3.5 text-[#E07A2F]" />
              <span>{t('drawAnother')}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={onMarkCleanAndDraw}
              className="ember-gradient flex min-h-[40px] items-center justify-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-opacity hover:opacity-90 active:scale-[0.98]"
            >
              <CalendarCheck className="size-3.5" />
              <span>{t('logCleanDay')}</span>
            </button>
          )}

          <button
            type="button"
            onClick={onRequestSlip}
            className="flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl border border-white/[0.08] bg-[var(--hf-surface-elevated)] px-3.5 py-2 text-xs font-medium text-[#9BA3B0] whitespace-nowrap shrink-0 transition-colors hover:border-red-500/40 hover:text-red-300"
          >
            <RotateCcw className="size-3.5" />
            <span>{t('iSlipped')}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
