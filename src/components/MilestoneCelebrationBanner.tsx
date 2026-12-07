import { motion } from 'motion/react';
import { Award, Check, Sparkles, X } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { MilestoneBadge } from '../data/milestones';

interface MilestoneCelebrationBannerProps {
  milestones: MilestoneBadge[];
  currentStreak: number;
  onAcknowledgeAll: (ids: string[]) => void;
  onViewBadges: () => void;
}

export function MilestoneCelebrationBanner({
  milestones,
  currentStreak,
  onAcknowledgeAll,
  onViewBadges,
}: MilestoneCelebrationBannerProps) {
  const { t } = useLanguage();
  if (milestones.length === 0) return null;

  const primary = milestones[milestones.length - 1];
  const Icon = primary.icon;
  const ids = milestones.map((m) => m.id);
  const additionalCount = milestones.length - 1;

  return (
    <motion.section
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      role="status"
      aria-live="polite"
      aria-label={t('milestoneUnlockedBanner')}
      className="relative overflow-hidden rounded-2xl border border-[#E07A2F]/55 bg-[var(--hf-surface-elevated)] p-5 sm:p-6"
    >
      <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
        <div className="flex items-start gap-4">
          <div className="ember-gradient flex size-12 shrink-0 items-center justify-center rounded-xl text-white shadow-md shadow-black/30">
            <Icon className="size-6" />
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-semibold text-[#F7B277]">
              <span className="flex items-center gap-1.5">
                <Sparkles className="size-3.5" />
                <span>{t('milestoneUnlockedBanner')}</span>
              </span>
              <span aria-hidden="true" className="text-[#9BA3B0]">
                ·
              </span>
              <span className="font-mono tabular-nums">
                {t('dayMarkLabel', { days: primary.targetDays })} (
                {t('currentStreakShort', { days: currentStreak })})
              </span>
            </div>

            <h2 className="font-display mt-1 text-xl font-medium text-[#F4F5F7] sm:text-2xl">
              {primary.title}
            </h2>

            <p className="mt-1 max-w-2xl text-xs leading-relaxed text-[#D0D5DD] sm:text-sm">
              {primary.celebrationMessage}
              {additionalCount > 0 && (
                <span className="text-[#9BA3B0]">
                  {' '}
                  {t('additionalMilestonesPrefix', {
                    count: additionalCount,
                  })}{' '}
                  {additionalCount === 1
                    ? t('additionalBadgeSingular')
                    : t('additionalBadgePlural')}
                  .
                </span>
              )}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onViewBadges}
            className="flex min-h-[42px] items-center gap-2 rounded-xl border border-white/[0.1] bg-[var(--hf-surface)] px-4 py-2 text-xs font-medium text-[#F4F5F7] whitespace-nowrap transition-colors hover:bg-[var(--hf-surface-hover)]"
          >
            <Award className="size-3.5 text-[#E07A2F]" />
            <span>{t('viewBadges')}</span>
          </button>

          <button
            type="button"
            onClick={() => onAcknowledgeAll(ids)}
            className="ember-gradient flex min-h-[42px] items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold text-white whitespace-nowrap transition-opacity hover:opacity-95"
          >
            <Check className="size-3.5" />
            <span>{t('celebrateDismiss')}</span>
          </button>

          <button
            type="button"
            onClick={() => onAcknowledgeAll(ids)}
            aria-label={t('dismiss')}
            className="flex min-h-[42px] min-w-[42px] items-center justify-center rounded-xl border border-white/[0.08] bg-[var(--hf-surface)] text-[#9BA3B0] transition-colors hover:text-[#F4F5F7]"
          >
            <X className="size-4" />
          </button>
        </div>
      </div>
    </motion.section>
  );
}
