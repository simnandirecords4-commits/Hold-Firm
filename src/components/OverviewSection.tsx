import { useEffect, useMemo, useState } from 'react';
import {
  Award,
  BookOpen,
  CalendarCheck,
  Flame,
  Lock,
  LogIn,
  LogOut,
  RotateCcw,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import {
  DailyEncouragementItem,
  pickRandomEncouragement,
} from '../data/encouragements';
import {
  getLocalizedEncouragements,
  getLocalizedMilestones,
  getLocalizedScriptures,
} from '../i18n/contentTranslations';
import {
  analyzePatterns,
  formatDateKey,
  getCurrentStreak,
  getDailyReflection,
  getStreakElapsed,
  getTotalCleanDays,
  loadAcknowledgedMilestones,
  loadChimeEnabled,
  loadDailyEncouragementId,
  playChime,
  saveAcknowledgedMilestones,
  saveDailyEncouragementId,
} from '../lib/storage';
import { ActiveView, HoldfirmData } from '../types/holdfirm';
import { Milestones } from './Milestones';
import { DailyAffirmation } from './DailyAffirmation';
import { DailyCheckInCard } from './DailyCheckInCard';
import { DailyEncouragementCard } from './DailyEncouragementCard';
import { DailyIntentionCard } from './DailyIntentionCard';
import { DailyWisdomWidget } from './DailyWisdomWidget';
import { MilestoneCelebrationBanner } from './MilestoneCelebrationBanner';
import { OverviewCalendar } from './OverviewCalendar';
import { PremiumFeaturesPanel } from './PremiumFeaturesPanel';
import { VoiceJesusCard } from './VoiceJesusCard';

interface OverviewSectionProps {
  data: HoldfirmData;
  anchorVerseId: string;
  onMarkCleanToday: () => void;
  onSaveCheckIn: (note: string) => void;
  onStartLockdown: (minutes: number) => void;
  onRequestSlip: () => void;
  onNavigate: (view: ActiveView) => void;
  onOpenEmergencyRoutine: () => void;
}

const LOCKDOWN_OPTIONS = [5, 15, 30, 60];

export function OverviewSection({
  data,
  anchorVerseId,
  onMarkCleanToday,
  onSaveCheckIn,
  onStartLockdown,
  onRequestSlip,
  onNavigate,
  onOpenEmergencyRoutine,
}: OverviewSectionProps) {
  const { user, subscriptionStatus, signInWithGoogle, signOut } = useAuth();
  const { language, meta, t } = useLanguage();
  const [acknowledgedIds, setAcknowledgedIds] = useState<string[]>(() =>
    loadAcknowledgedMilestones()
  );
  const [now, setNow] = useState<Date>(() => new Date());

  useEffect(() => {
    const id = window.setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const today = now;
  const todayKey = formatDateKey(today);
  const currentStreak = getCurrentStreak(data, today);
  const elapsed = getStreakElapsed(data, today);
  const bestStreak = Math.max(data.bestStreak, currentStreak);
  const totalClean = getTotalCleanDays(data, today);
  const todayStatus = data.log[todayKey];
  const isCleanToday = todayStatus === 'clean';
  const reflection = useMemo(
    () => getDailyReflection(today, language),
    [todayKey, language]
  );

  const [encouragementId, setEncouragementId] = useState<string | null>(() =>
    loadDailyEncouragementId(todayKey)
  );

  useEffect(() => {
    const stored = loadDailyEncouragementId(todayKey);
    if (isCleanToday && !stored) {
      const picked = pickRandomEncouragement();
      saveDailyEncouragementId(todayKey, picked.id);
      setEncouragementId(picked.id);
      return;
    }
    setEncouragementId(stored);
  }, [todayKey, isCleanToday]);

  const localizedEncouragements = useMemo(
    () => getLocalizedEncouragements(language),
    [language]
  );

  const activeEncouragement: DailyEncouragementItem | null = useMemo(() => {
    if (!isCleanToday) return null;
    if (!encouragementId) return null;
    return (
      localizedEncouragements.find((item) => item.id === encouragementId) ??
      localizedEncouragements[0]
    );
  }, [isCleanToday, encouragementId, localizedEncouragements]);

  const handleLogCleanToday = () => {
    const wasCleanToday = isCleanToday;
    onMarkCleanToday();
    if (!wasCleanToday) {
      const existingId = loadDailyEncouragementId(todayKey);
      if (!existingId) {
        const picked = pickRandomEncouragement();
        saveDailyEncouragementId(todayKey, picked.id);
        setEncouragementId(picked.id);
      } else {
        setEncouragementId(existingId);
      }
    }
  };

  const handleDrawAnotherEncouragement = () => {
    const picked = pickRandomEncouragement(encouragementId ?? undefined);
    saveDailyEncouragementId(todayKey, picked.id);
    setEncouragementId(picked.id);
  };

  const localizedScriptures = useMemo(
    () => getLocalizedScriptures(language),
    [language]
  );

  const anchorVerse =
    localizedScriptures.find((v) => v.id === anchorVerseId) ??
    localizedScriptures[0];

  const pattern = useMemo(
    () => analyzePatterns(data, { lang: language, locale: meta.locale }),
    [data, language, meta.locale]
  );

  const localizedMilestones = useMemo(
    () => getLocalizedMilestones(language),
    [language]
  );

  const unlockedMilestones = useMemo(
    () => localizedMilestones.filter((m) => bestStreak >= m.targetDays),
    [localizedMilestones, bestStreak]
  );

  const pendingMilestones = useMemo(
    () =>
      unlockedMilestones.filter((m) => !acknowledgedIds.includes(m.id)),
    [unlockedMilestones, acknowledgedIds]
  );

  const latestMilestone =
    unlockedMilestones[unlockedMilestones.length - 1] ?? null;

  const handleAcknowledgeMilestones = (ids: string[]) => {
    if (loadChimeEnabled()) {
      playChime('end');
    }
    const merged = Array.from(new Set([...acknowledgedIds, ...ids]));
    setAcknowledgedIds(merged);
    saveAcknowledgedMilestones(merged);
  };

  const handleReplayMilestone = (badgeId: string) => {
    const next = acknowledgedIds.filter((id) => id !== badgeId);
    setAcknowledgedIds(next);
    saveAcknowledgedMilestones(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleScrollToBadges = () => {
    document
      .getElementById('milestone-achievements')
      ?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="space-y-6">
      {/* Workspace sub-header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.06] pb-4">
        <div>
          <h1 className="font-display text-2xl font-medium tracking-tight text-[#F4F5F7] text-balance">
            {t('reclaimFocus')}
          </h1>
          <p className="mt-1 text-xs text-[#9BA3B0]">
            {t('streakStarted', { date: data.streakStart })} ·{' '}
            {user ? (
              <>
                {user.email} · {t('planLabel')}{' '}
                <span className="text-[#F4F5F7]">
                  {subscriptionStatus === 'premium'
                    ? t('planPremium')
                    : t('planFree')}
                </span>
              </>
            ) : (
              t('onDeviceSyncNote')
            )}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {user ? (
            <button
              type="button"
              onClick={() => void signOut()}
              className="flex min-h-[44px] items-center gap-2 rounded-xl border border-white/[0.08] bg-[var(--hf-surface)] px-3.5 py-2 text-xs font-medium text-[#9BA3B0] transition-colors hover:text-[#F4F5F7]"
            >
              <LogOut className="size-3.5" />
              <span>{t('signOut')}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => void signInWithGoogle()}
              className="flex min-h-[44px] items-center gap-2 rounded-xl border border-white/[0.08] bg-[var(--hf-surface)] px-3.5 py-2 text-xs font-medium text-[#F4F5F7] transition-colors hover:bg-[var(--hf-surface-hover)]"
            >
              <LogIn className="size-3.5 text-[#E07A2F]" />
              <span>{t('signIn')}</span>
            </button>
          )}

          <button
            type="button"
            onClick={handleLogCleanToday}
            disabled={isCleanToday}
            className={`flex min-h-[44px] items-center gap-2.5 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
              isCleanToday
                ? 'cursor-default border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
                : 'border-white/[0.1] bg-[var(--hf-surface)] text-[#F4F5F7] hover:border-[#E07A2F]/50 hover:bg-[var(--hf-surface-hover)]'
            }`}
          >
            <CalendarCheck
              className={`size-4 ${isCleanToday ? 'text-emerald-400' : 'text-[#E07A2F]'}`}
            />
            <span>{isCleanToday ? t('cleanDayLogged') : t('logCleanDay')}</span>
          </button>

          <button
            type="button"
            onClick={onRequestSlip}
            className="flex min-h-[44px] items-center gap-2 rounded-xl border border-white/[0.08] bg-[var(--hf-surface)] px-3.5 py-2.5 text-xs font-medium text-[#9BA3B0] transition-colors hover:border-red-500/40 hover:text-red-300 whitespace-nowrap shrink-0"
          >
            <RotateCcw className="size-3.5" />
            <span>{t('iSlipped')}</span>
          </button>
        </div>
      </div>

      {/* Celebratory Streak Milestone Notification */}
      <MilestoneCelebrationBanner
        milestones={pendingMilestones}
        currentStreak={currentStreak}
        onAcknowledgeAll={handleAcknowledgeMilestones}
        onViewBadges={handleScrollToBadges}
      />

      {/* Opening Greeting: Randomized Quote or Prayer */}
      <DailyWisdomWidget now={today} />

      {/* Daily Encouragement unlocked on first clean check-in */}
      <DailyEncouragementCard
        todayKey={todayKey}
        todayStatus={todayStatus}
        encouragement={activeEncouragement}
        onMarkCleanAndDraw={handleLogCleanToday}
        onDrawAnother={handleDrawAnotherEncouragement}
        onRequestSlip={onRequestSlip}
      />

      {/* Daily Scriptural Affirmation */}
      <DailyAffirmation today={today} />

      {/* Daily Focus Intention & Optional Daily Check-In */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:items-start">
        <DailyIntentionCard todayKey={todayKey} />
        <DailyCheckInCard
          todayKey={todayKey}
          savedNote={data.dailyCheckIns?.[todayKey] ?? ''}
          onSaveNote={onSaveCheckIn}
        />
      </div>

      {/* Live Voice of Jesus Encouragement */}
      <VoiceJesusCard currentStreak={currentStreak} anchorVerse={anchorVerse} />

      {/* Main 12-col Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
        {/* Dominant Focal Anchor: Current Streak */}
        <section className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[var(--hf-surface)] p-7 lg:col-span-7">
          <div>
            <p className="text-xs font-medium text-[#9BA3B0]">
              {t('currentStreak')}
            </p>
            <div className="mt-4 flex items-baseline gap-3">
              <span className="font-display ember-text-gradient text-7xl font-medium leading-none tabular-nums sm:text-8xl">
                {currentStreak}
              </span>
              <span className="font-display text-2xl text-[#9BA3B0] italic">
                {currentStreak === 1 ? t('daySingular') : t('dayPlural')}
              </span>
            </div>

            <div
              aria-label={`${elapsed.hours} ${t('hoursUnit')}, ${elapsed.minutes} ${t('minutesUnit')}, ${elapsed.seconds} ${t('secondsUnit')}`}
              className="mt-5 grid max-w-sm grid-cols-3 gap-2.5"
            >
              <div className="rounded-xl border border-white/[0.06] bg-[var(--hf-surface-inset)] px-3.5 py-2.5">
                <p className="font-mono text-2xl font-semibold text-[#F4F5F7] tabular-nums sm:text-3xl">
                  {String(elapsed.hours).padStart(2, '0')}
                </p>
                <p className="mt-0.5 text-[11px] font-medium text-[#9BA3B0]">
                  {t('hoursUnit')}
                </p>
              </div>
              <div className="rounded-xl border border-white/[0.06] bg-[var(--hf-surface-inset)] px-3.5 py-2.5">
                <p className="font-mono text-2xl font-semibold text-[#F4F5F7] tabular-nums sm:text-3xl">
                  {String(elapsed.minutes).padStart(2, '0')}
                </p>
                <p className="mt-0.5 text-[11px] font-medium text-[#9BA3B0]">
                  {t('minutesUnit')}
                </p>
              </div>
              <div className="rounded-xl border border-white/[0.06] bg-[var(--hf-surface-inset)] px-3.5 py-2.5">
                <p className="font-mono text-2xl font-semibold text-[#F7B277] tabular-nums sm:text-3xl">
                  {String(elapsed.seconds).padStart(2, '0')}
                </p>
                <p className="mt-0.5 text-[11px] font-medium text-[#9BA3B0]">
                  {t('secondsUnit')}
                </p>
              </div>
            </div>

            <p className="mt-4 flex items-center gap-2 text-sm text-[#9BA3B0]">
              <Flame className="size-4 shrink-0 text-[#E07A2F]" />
              <span>{t('streakTagline')}</span>
            </p>
            {latestMilestone && (
              <p className="mt-2.5 flex items-center gap-2 text-xs font-medium text-[#F7B277]">
                <Award className="size-3.5 shrink-0 text-[#E07A2F]" />
                <span>
                  {t('currentMilestoneBadge', {
                    title: latestMilestone.title,
                    days: latestMilestone.targetDays,
                  })}
                </span>
              </p>
            )}
          </div>

          <div className="mt-8 border-t border-white/[0.06] pt-5">
            <p className="font-display text-base leading-relaxed text-[#D0D5DD] italic">
              “{reflection}”
            </p>
          </div>
        </section>

        {/* Right Column: Stats + Lockdown */}
        <div className="flex flex-col justify-between gap-6 lg:col-span-5">
          {/* 3-stat horizontal grid */}
          <section
            aria-label={t('currentStreak')}
            className="grid grid-cols-3 divide-x divide-white/[0.06] rounded-2xl border border-white/[0.08] bg-[var(--hf-surface)]"
          >
            <div className="px-4 py-5 text-center">
              <TrendingUp className="mx-auto size-4 text-[#E07A2F]" />
              <p className="font-mono mt-2.5 text-2xl font-semibold text-[#F4F5F7] tabular-nums">
                {bestStreak}d
              </p>
              <p className="mt-1 text-xs text-[#9BA3B0]">{t('bestStreak')}</p>
            </div>
            <div className="px-4 py-5 text-center">
              <Flame className="mx-auto size-4 text-[#E07A2F]" />
              <p className="font-mono mt-2.5 text-2xl font-semibold text-[#F4F5F7] tabular-nums">
                {totalClean}d
              </p>
              <p className="mt-1 text-xs text-[#9BA3B0]">{t('totalClean')}</p>
            </div>
            <div className="px-4 py-5 text-center">
              <RotateCcw className="mx-auto size-4 text-[#9BA3B0]" />
              <p className="font-mono mt-2.5 text-2xl font-semibold text-[#F4F5F7] tabular-nums">
                {data.slips}
              </p>
              <p className="mt-1 text-xs text-[#9BA3B0]">{t('slipsLabel')}</p>
            </div>
          </section>

          {/* Lockdown Mode Card */}
          <section className="flex-1 rounded-2xl border border-white/[0.08] bg-[var(--hf-surface)] p-6">
            <div className="flex items-start gap-3.5">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-[var(--hf-surface-elevated)]">
                <Lock className="size-4 text-[#E07A2F]" />
              </div>
              <div>
                <h2 className="text-sm font-semibold text-[#F4F5F7]">
                  {t('lockdownMode')}
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-[#9BA3B0]">
                  {t('lockdownDesc')}
                </p>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-4 gap-2">
              {LOCKDOWN_OPTIONS.map((mins) => (
                <button
                  key={mins}
                  type="button"
                  onClick={() => onStartLockdown(mins)}
                  className="min-h-[44px] rounded-xl border border-[#E07A2F]/35 bg-[var(--hf-surface-elevated)] px-2 py-2.5 font-mono text-xs font-semibold text-[#F7B277] transition-colors hover:border-[#E07A2F] hover:bg-[var(--hf-surface-hover)] active:scale-[0.98]"
                >
                  {mins}m
                </button>
              ))}
            </div>
          </section>
        </div>

        {/* Interactive Visual Calendar View */}
        <OverviewCalendar
          log={data.log}
          dailyCheckIns={data.dailyCheckIns}
          today={today}
        />

        {/* Pattern Preview + Anchor Scripture */}
        <section className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[var(--hf-surface)] p-6 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <Sparkles className="size-4 text-[#E07A2F]" />
                <h2 className="text-sm font-semibold text-[#F4F5F7]">
                  {t('yourPattern')}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('patterns')}
                className="text-xs font-medium text-[#E07A2F] hover:underline"
              >
                {t('viewDetails')}
              </button>
            </div>

            <p className="mt-3 text-sm font-medium text-[#F4F5F7]">
              {pattern.headline}
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-[#9BA3B0]">
              {pattern.guidance}
            </p>
          </div>

          <div className="mt-5 border-t border-white/[0.06] pt-4">
            <div className="flex items-center justify-between gap-2">
              <span className="flex items-center gap-1.5 text-xs font-medium text-[#9BA3B0]">
                <BookOpen className="size-3.5 text-[#E07A2F]" />
                {t('anchorScriptureLabel')} · {anchorVerse.ref}
              </span>
              <button
                type="button"
                onClick={() => onNavigate('scripture')}
                className="text-xs font-medium text-[#9BA3B0] hover:text-[#F4F5F7]"
              >
                {t('changeAction')}
              </button>
            </div>
            <p className="font-display mt-2 text-sm leading-relaxed text-[#D0D5DD] italic">
              “{anchorVerse.text}”
            </p>
          </div>
        </section>
      </div>

      {/* Milestone Achievements */}
      <Milestones
        currentStreak={currentStreak}
        bestStreak={bestStreak}
        totalCleanDays={totalClean}
        acknowledgedIds={acknowledgedIds}
        onAcknowledgeBadge={(badgeId) => handleAcknowledgeMilestones([badgeId])}
        onCelebrateBadge={handleReplayMilestone}
      />

      {/* Dynamic Premium Focus Feature Gating */}
      <PremiumFeaturesPanel
        data={data}
        subscriptionStatus={subscriptionStatus}
        onNavigate={onNavigate}
        onOpenEmergencyRoutine={onOpenEmergencyRoutine}
      />

      {/* Honest Slip Action & Privacy Footer */}
      <footer className="flex flex-col items-center justify-between gap-3 border-t border-white/[0.06] pt-6 sm:flex-row">
        <p className="text-xs text-[#9BA3B0]">
          {t('overviewFooterPrivacy')}
        </p>
        <button
          type="button"
          onClick={onRequestSlip}
          className="min-h-[40px] px-3 text-xs font-medium text-[#9BA3B0] underline-offset-4 transition-colors hover:text-red-400 hover:underline whitespace-nowrap shrink-0"
        >
          {t('overviewFooterSlip')}
        </button>
      </footer>
    </div>
  );
}
