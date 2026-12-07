import { useEffect, useId, useMemo, useState } from 'react';
import { Award, Check, CheckCircle2, Lock, Sparkles } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { getLocalizedMilestones } from '../i18n/contentTranslations';
import {
  loadAcknowledgedMilestones,
  loadChimeEnabled,
  playChime,
  saveAcknowledgedMilestones,
} from '../lib/storage';

export interface MilestonesProps {
  currentStreak: number;
  bestStreak: number;
  totalCleanDays: number;
  acknowledgedIds?: string[];
  onAcknowledgeBadge?: (badgeId: string) => void;
  onCelebrateBadge?: (badgeId: string) => void;
}

type MilestoneFilter = 'all' | 'unlocked' | 'locked';

export function Milestones({
  currentStreak,
  bestStreak,
  totalCleanDays,
  acknowledgedIds: controlledAcknowledgedIds,
  onAcknowledgeBadge,
  onCelebrateBadge,
}: MilestonesProps) {
  const { language, t } = useLanguage();
  const [filter, setFilter] = useState<MilestoneFilter>('all');
  const [localAcknowledgedIds, setLocalAcknowledgedIds] = useState<string[]>(
    () => loadAcknowledgedMilestones()
  );
  const gradientId = useId();

  useEffect(() => {
    if (!controlledAcknowledgedIds) {
      setLocalAcknowledgedIds(loadAcknowledgedMilestones());
    }
  }, [controlledAcknowledgedIds]);

  const activeAcknowledgedIds =
    controlledAcknowledgedIds ?? localAcknowledgedIds;

  const achievedStreak = Math.max(bestStreak, currentStreak);
  const localizedBadges = useMemo(
    () => getLocalizedMilestones(language),
    [language]
  );

  const enrichedBadges = useMemo(() => {
    return localizedBadges.map((badge) => {
      const unlocked = achievedStreak >= badge.targetDays;
      const acknowledged =
        unlocked && activeAcknowledgedIds.includes(badge.id);
      const progress = unlocked
        ? 100
        : Math.min(100, Math.round((currentStreak / badge.targetDays) * 100));
      const remaining = Math.max(0, badge.targetDays - achievedStreak);
      return {
        ...badge,
        unlocked,
        acknowledged,
        progress,
        remaining,
      };
    });
  }, [localizedBadges, achievedStreak, activeAcknowledgedIds, currentStreak]);

  const unlockedCount = enrichedBadges.filter((b) => b.unlocked).length;
  const acknowledgedCount = enrichedBadges.filter((b) => b.acknowledged).length;
  const nextTarget = enrichedBadges.find((b) => !b.unlocked) ?? null;

  const visibleBadges = enrichedBadges.filter((b) => {
    if (filter === 'unlocked') return b.unlocked;
    if (filter === 'locked') return !b.unlocked;
    return true;
  });

  const handleAcknowledge = (badgeId: string) => {
    if (onAcknowledgeBadge) {
      onAcknowledgeBadge(badgeId);
      return;
    }
    if (loadChimeEnabled()) {
      playChime('end');
    }
    const merged = Array.from(new Set([...localAcknowledgedIds, badgeId]));
    setLocalAcknowledgedIds(merged);
    saveAcknowledgedMilestones(merged);
  };

  return (
    <section
      id="milestone-achievements"
      aria-label={t('milestoneAchievements')}
      className="rounded-2xl border border-white/[0.08] bg-[var(--hf-surface)] p-6"
    >
      <svg aria-hidden="true" className="hidden" width="0" height="0">
        <defs>
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#e07a2f" />
            <stop offset="100%" stopColor="#c25216" />
          </linearGradient>
        </defs>
      </svg>

      {/* Header & Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.06] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <Award className="size-4 shrink-0 text-[#E07A2F]" />
            <h2 className="text-base font-semibold text-[#F4F5F7]">
              {t('milestoneAchievements')}
            </h2>
          </div>
          <p className="mt-1 text-xs text-[#9BA3B0]">
            <span className="font-mono text-[#F4F5F7] tabular-nums">
              {unlockedCount} / {localizedBadges.length}
            </span>{' '}
            {t('unlockedCountMiddle')}{' '}
            <span aria-hidden="true">·</span>{' '}
            <span className="font-mono text-emerald-300 tabular-nums">
              {acknowledgedCount}
            </span>{' '}
            {t('acknowledgedCountMiddle')}{' '}
            <span aria-hidden="true">·</span>{' '}
            <span className="font-mono text-[#F4F5F7] tabular-nums">
              {achievedStreak}d
            </span>{' '}
            <span aria-hidden="true">·</span> {t('totalClean')}{' '}
            <span className="font-mono text-[#F4F5F7] tabular-nums">
              {totalCleanDays}d
            </span>
          </p>
        </div>

        <div
          role="tablist"
          aria-label={t('milestoneAchievements')}
          className="flex items-center gap-1 rounded-xl border border-white/[0.08] bg-[var(--hf-bg)] p-1"
        >
          {(
            [
              { id: 'all', label: t('allTab') },
              { id: 'unlocked', label: t('unlockedTab') },
              { id: 'locked', label: t('upcomingTab') },
            ] as const
          ).map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(tab.id)}
                className={`min-h-[36px] rounded-lg px-3 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? 'bg-[var(--hf-surface-active)] text-[#F4F5F7]'
                    : 'text-[#9BA3B0] hover:text-[#F4F5F7]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Long-Term Streak Duration Roadmap */}
      <div className="mt-4">
        <div className="flex items-center justify-between gap-2 text-xs text-[#9BA3B0]">
          <span className="font-medium text-[#D0D5DD]">
            {t('streakRoadmapLabel')}
          </span>
          <span className="font-mono tabular-nums">
            {currentStreak}d / {localizedBadges[localizedBadges.length - 1]?.targetDays ?? 365}d
          </span>
        </div>

        <ol
          aria-label={t('streakRoadmapLabel')}
          className="mt-2.5 grid grid-cols-3 gap-2 sm:grid-cols-5 lg:grid-cols-9"
        >
          {enrichedBadges.map((badge) => {
            const isNext = nextTarget?.id === badge.id;
            return (
              <li
                key={`node-${badge.id}`}
                className={`flex flex-col items-center justify-center rounded-xl border px-2 py-2 text-center transition-colors ${
                  badge.acknowledged
                    ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-200'
                    : badge.unlocked
                      ? 'border-[#E07A2F]/55 bg-[#E07A2F]/15 text-[#F7B277]'
                      : isNext
                        ? 'border-[#E07A2F]/35 bg-[var(--hf-surface-elevated)] text-[#F4F5F7]'
                        : 'border-white/[0.06] bg-[var(--hf-surface-inset)] text-[#9BA3B0]'
                }`}
              >
                <div className="flex items-center gap-1">
                  {badge.acknowledged ? (
                    <CheckCircle2 className="size-3.5 shrink-0 text-emerald-400" />
                  ) : badge.unlocked ? (
                    <Sparkles className="size-3.5 shrink-0 text-[#E07A2F]" />
                  ) : (
                    <Lock className="size-3 shrink-0 text-[#6B7280]" />
                  )}
                  <span className="font-mono text-xs font-semibold tabular-nums">
                    {badge.targetDays}d
                  </span>
                </div>
                <span className="mt-1 font-mono text-[11px] text-[#9BA3B0] tabular-nums">
                  {badge.progress}%
                </span>
              </li>
            );
          })}
        </ol>
      </div>

      {/* Next Milestone Goal Progress */}
      {nextTarget && (
        <div className="mt-4 rounded-xl border border-white/[0.06] bg-[var(--hf-surface-inset)] px-4 py-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-medium text-[#F4F5F7]">
              {t('nextMilestonePrefix', {
                title: nextTarget.title,
                days: nextTarget.targetDays,
              })}
            </span>
            <span className="font-mono text-[#9BA3B0] tabular-nums">
              {Math.min(currentStreak, nextTarget.targetDays)} /{' '}
              {nextTarget.targetDays} {t('daysWord')} · {nextTarget.progress}%
            </span>
          </div>
          <div
            role="progressbar"
            aria-label={t('goalProgressLabel')}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={nextTarget.progress}
            className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/[0.07]"
          >
            <svg
              viewBox="0 0 100 4"
              preserveAspectRatio="none"
              className="block h-full w-full"
            >
              <rect
                x="0"
                y="0"
                width={nextTarget.progress}
                height="4"
                rx="2"
                fill={`url(#${gradientId})`}
              />
            </svg>
          </div>
        </div>
      )}

      {/* Achievement Badge Cards */}
      {visibleBadges.length === 0 ? (
        <p className="py-8 text-center text-xs text-[#9BA3B0]">
          {filter === 'unlocked'
            ? t('noUnlockedYet')
            : t('allBadgesUnlocked')}
        </p>
      ) : (
        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {visibleBadges.map((badge) => {
            const Icon = badge.icon;
            return (
              <article
                key={badge.id}
                className={`flex flex-col justify-between rounded-xl border p-4 transition-colors ${
                  badge.unlocked
                    ? 'border-[#E07A2F]/45 bg-[var(--hf-surface-elevated)]'
                    : 'border-white/[0.06] bg-[var(--hf-surface-inset)]'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div
                      className={`flex size-9 items-center justify-center rounded-lg border ${
                        badge.acknowledged
                          ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300'
                          : badge.unlocked
                            ? 'border-[#E07A2F]/40 bg-[#E07A2F]/15 text-[#E07A2F]'
                            : 'border-white/[0.08] bg-[var(--hf-surface)] text-[#6B7280]'
                      }`}
                    >
                      <Icon className="size-4" />
                    </div>

                    <span className="font-mono text-xs font-semibold text-[#9BA3B0] tabular-nums">
                      {badge.targetDays}d · {badge.progress}%
                    </span>
                  </div>

                  <h3
                    className={`mt-3 text-sm font-semibold text-start ${
                      badge.unlocked ? 'text-[#F4F5F7]' : 'text-[#9BA3B0]'
                    }`}
                  >
                    {badge.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#9BA3B0] text-start">
                    {badge.description}
                  </p>

                  {/* Per-Badge Goal Progress Bar */}
                  <div
                    role="progressbar"
                    aria-label={`${badge.title} ${t('goalProgressLabel')}`}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={badge.progress}
                    className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.07]"
                  >
                    <svg
                      viewBox="0 0 100 4"
                      preserveAspectRatio="none"
                      className="block h-full w-full"
                    >
                      <rect
                        x="0"
                        y="0"
                        width={badge.progress}
                        height="4"
                        rx="2"
                        fill={
                          badge.acknowledged
                            ? '#34d399'
                            : `url(#${gradientId})`
                        }
                      />
                    </svg>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.05] pt-3 text-xs">
                  {badge.unlocked ? (
                    <>
                      {badge.acknowledged ? (
                        <span className="flex items-center gap-1.5 font-medium text-emerald-300">
                          <Check className="size-3.5 text-emerald-400" />
                          <span>{t('acknowledgedBadge')}</span>
                        </span>
                      ) : (
                        <span className="flex items-center gap-1.5 font-medium text-[#F7B277]">
                          <Sparkles className="size-3.5 text-[#E07A2F]" />
                          <span>{t('unlockedBadge')}</span>
                        </span>
                      )}

                      <div className="flex items-center gap-2">
                        {!badge.acknowledged && (
                          <button
                            type="button"
                            onClick={() => handleAcknowledge(badge.id)}
                            className="ember-gradient flex min-h-[32px] items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-opacity hover:opacity-95"
                          >
                            <Check className="size-3" />
                            <span>{t('acknowledgeAction')}</span>
                          </button>
                        )}
                        {onCelebrateBadge && (
                          <button
                            type="button"
                            onClick={() => onCelebrateBadge(badge.id)}
                            className="flex min-h-[32px] items-center gap-1 px-1.5 text-xs font-medium text-[#E07A2F] whitespace-nowrap shrink-0 hover:underline"
                          >
                            <Sparkles className="size-3" />
                            <span>{t('celebrate')}</span>
                          </button>
                        )}
                      </div>
                    </>
                  ) : (
                    <span className="flex items-center gap-1.5">
                      <Lock className="size-3.5 shrink-0 text-[#6B7280]" />
                      <span className="font-mono text-[#9BA3B0] tabular-nums">
                        {badge.remaining}{' '}
                        {badge.remaining === 1
                          ? t('remainingSuffixSingular')
                          : t('remainingSuffixPlural')}
                      </span>
                    </span>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
