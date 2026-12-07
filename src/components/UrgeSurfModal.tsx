import { useEffect, useRef, useState } from 'react';
import {
  AudioLines,
  BookOpen,
  Brain,
  CheckCircle2,
  Circle,
  Lock,
  Volume2,
  VolumeX,
  Wind,
  X,
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { SCRIPTURES } from '../data/scriptures';
import {
  getLocalizedEmergencyRoutines,
  getLocalizedUrgePrompts,
} from '../i18n/contentTranslations';
import {
  getScriptureByOffset,
  loadChimeEnabled,
  playChime,
  saveChimeEnabled,
} from '../lib/storage';
import { ScriptureVerse, SubscriptionStatus } from '../types/holdfirm';
import { BreathingGuide } from './BreathingGuide';
import { VoiceJesusCard } from './VoiceJesusCard';

interface UrgeSurfModalProps {
  subscriptionStatus: SubscriptionStatus;
  currentStreak?: number;
  anchorVerse?: ScriptureVerse;
  initialMode?: 'timer' | 'breathing' | 'routine' | 'voice';
  onOpenPricing: () => void;
  onClose: () => void;
}

const TOTAL_SECONDS = 120;

export function UrgeSurfModal({
  subscriptionStatus,
  currentStreak = 0,
  anchorVerse = SCRIPTURES[0],
  initialMode = 'timer',
  onOpenPricing,
  onClose,
}: UrgeSurfModalProps) {
  const { language, t } = useLanguage();
  const [mode, setMode] = useState<'timer' | 'breathing' | 'routine' | 'voice'>(
    initialMode === 'routine' && subscriptionStatus === 'premium'
      ? 'routine'
      : initialMode === 'voice'
        ? 'voice'
        : initialMode === 'breathing'
          ? 'breathing'
          : 'timer'
  );
  const [secondsLeft, setSecondsLeft] = useState(TOTAL_SECONDS);
  const [chimeOn, setChimeOn] = useState(() => loadChimeEnabled());
  const [completedSteps, setCompletedSteps] = useState<Record<string, boolean>>(
    {}
  );
  const playedEndRef = useRef(false);
  const isPremium = subscriptionStatus === 'premium';

  const urgePrompts = getLocalizedUrgePrompts(language);
  const emergencyRoutines = getLocalizedEmergencyRoutines(language);

  useEffect(() => {
    if (chimeOn) {
      playChime('start');
    }
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (secondsLeft === 0 && !playedEndRef.current) {
      playedEndRef.current = true;
      if (chimeOn) {
        playChime('end');
      }
    }
  }, [secondsLeft, chimeOn]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  const toggleChime = () => {
    const next = !chimeOn;
    setChimeOn(next);
    saveChimeEnabled(next);
    if (next) playChime('start');
  };

  const toggleStep = (key: string) => {
    setCompletedSteps((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const elapsed = TOTAL_SECONDS - secondsLeft;
  const isFinished = secondsLeft === 0;
  const minutes = String(Math.floor(secondsLeft / 60));
  const seconds = String(secondsLeft % 60).padStart(2, '0');

  // 4-7-8 breathing exercise cycle (4s inhale + 7s hold + 8s exhale = 19s total)
  const breathCycle = elapsed % 19;
  const activeBreathStage: 'inhale' | 'hold' | 'exhale' =
    breathCycle < 4 ? 'inhale' : breathCycle < 11 ? 'hold' : 'exhale';
  const breathPhaseLabel =
    activeBreathStage === 'inhale'
      ? t('breatheIn')
      : activeBreathStage === 'hold'
        ? t('holdGently')
        : t('exhaleSlowly');
  const stageSecondsRemaining =
    activeBreathStage === 'inhale'
      ? 4 - breathCycle
      : activeBreathStage === 'hold'
        ? 11 - breathCycle
        : 19 - breathCycle;

  const currentPrompt =
    urgePrompts[Math.floor(elapsed / 12) % urgePrompts.length];
  const currentVerse = getScriptureByOffset(
    Math.floor(elapsed / 30),
    language
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t('urgeSurfCta')}
      className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-[var(--hf-bg)]/95 backdrop-blur-md"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-5">
        <button
          type="button"
          onClick={toggleChime}
          aria-label={chimeOn ? t('chimeOn') : t('chimeOff')}
          className="flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-xl border border-white/[0.08] bg-[var(--hf-surface)] px-3.5 text-xs font-medium text-[#9BA3B0] transition-colors hover:text-[#F4F5F7] focus-visible:outline-2 focus-visible:outline-[#E07A2F]"
        >
          {chimeOn ? (
            <Volume2 className="size-4 text-[#E07A2F]" />
          ) : (
            <VolumeX className="size-4" />
          )}
          <span>{chimeOn ? t('chimeOn') : t('chimeOff')}</span>
        </button>

        {/* Mode toggle */}
        <div className="flex flex-wrap items-center justify-center gap-1 rounded-xl border border-white/[0.08] bg-[var(--hf-surface)] p-1">
          <button
            type="button"
            onClick={() => setMode('timer')}
            className={`min-h-[36px] rounded-lg px-3 text-xs font-medium whitespace-nowrap transition-colors ${
              mode === 'timer'
                ? 'bg-[var(--hf-surface-active)] text-[#F4F5F7]'
                : 'text-[#9BA3B0] hover:text-[#F4F5F7]'
            }`}
          >
            {t('urgeTimerTab')}
          </button>
          <button
            type="button"
            onClick={() => setMode('breathing')}
            className={`flex min-h-[36px] items-center gap-1.5 rounded-lg px-3 text-xs font-medium whitespace-nowrap transition-colors ${
              mode === 'breathing'
                ? 'bg-[var(--hf-surface-active)] text-[#F4F5F7]'
                : 'text-[#9BA3B0] hover:text-[#F4F5F7]'
            }`}
          >
            <Wind className="size-3.5 text-[#E07A2F]" />
            <span>{t('breathingGuideTab')}</span>
          </button>
          <button
            type="button"
            onClick={() => setMode('voice')}
            className={`flex min-h-[36px] items-center gap-1.5 rounded-lg px-3 text-xs font-medium whitespace-nowrap transition-colors ${
              mode === 'voice'
                ? 'bg-[var(--hf-surface-active)] text-[#F4F5F7]'
                : 'text-[#9BA3B0] hover:text-[#F4F5F7]'
            }`}
          >
            <AudioLines className="size-3.5 text-[#E07A2F]" />
            <span>{t('voiceOfJesusTab')}</span>
          </button>
          <button
            type="button"
            onClick={() => setMode('routine')}
            className={`flex min-h-[36px] items-center gap-1.5 rounded-lg px-3 text-xs font-medium whitespace-nowrap transition-colors ${
              mode === 'routine'
                ? 'bg-[var(--hf-surface-active)] text-[#F4F5F7]'
                : 'text-[#9BA3B0] hover:text-[#F4F5F7]'
            }`}
          >
            {!isPremium && <Lock className="size-3 text-[#E07A2F]" />}
            <span>{t('emergencyRoutinesTab')}</span>
          </button>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label={t('dismiss')}
          className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-white/[0.08] bg-[var(--hf-surface)] text-[#9BA3B0] transition-colors hover:text-[#F4F5F7] focus-visible:outline-2 focus-visible:outline-[#E07A2F]"
        >
          <X className="size-5" />
        </button>
      </div>

      {mode === 'timer' ? (
        <div className="mx-auto flex flex-1 w-full max-w-xl flex-col items-center justify-center px-6 pb-10 text-center">
          <p className="text-xs font-medium tracking-wide text-[#9BA3B0]">
            {t('urgeSurfSubtitle')}
          </p>

          <div className="relative mt-8 flex size-56 items-center justify-center">
            <div
              aria-hidden="true"
              className={`ember-gradient absolute inset-0 rounded-full blur-2xl ${
                isFinished ? 'opacity-20' : 'animate-breathe-478-halo'
              }`}
            />
            <div
              aria-hidden="true"
              className={`absolute inset-4 rounded-full border transition-colors duration-500 ${
                isFinished
                  ? 'border-emerald-400/50'
                  : activeBreathStage === 'hold'
                    ? 'animate-breathe-478 border-emerald-400/65 bg-emerald-500/[0.05]'
                    : activeBreathStage === 'exhale'
                      ? 'animate-breathe-478 border-[#E07A2F]/45'
                      : 'animate-breathe-478 border-[#F7B277]/75 bg-[#E07A2F]/[0.06]'
              }`}
            />
            <div className="relative z-10 flex flex-col items-center">
              {isFinished ? (
                <Brain className="size-12 text-[#E07A2F]" />
              ) : (
                <>
                  <p className="font-mono text-5xl font-semibold tracking-tight text-[#F4F5F7] tabular-nums">
                    {minutes}:{seconds}
                  </p>
                  <p
                    className={`mt-2 text-xs font-semibold transition-colors ${
                      activeBreathStage === 'hold'
                        ? 'text-emerald-300'
                        : activeBreathStage === 'inhale'
                          ? 'text-[#F7B277]'
                          : 'text-[#D0D5DD]'
                    }`}
                  >
                    {breathPhaseLabel} ·{' '}
                    <span className="font-mono tabular-nums">
                      {stageSecondsRemaining}s
                    </span>
                  </p>
                </>
              )}
            </div>
          </div>

          {!isFinished && (
            <div
              aria-label={t('urgeSurfSubtitle')}
              className="mt-5 grid w-full max-w-sm grid-cols-3 gap-2"
            >
              {(
                [
                  { id: 'inhale', seconds: '4s', label: t('inhaleLabel') },
                  { id: 'hold', seconds: '7s', label: t('holdLabel') },
                  { id: 'exhale', seconds: '8s', label: t('exhaleLabel') },
                ] as const
              ).map((step) => {
                const isActive = activeBreathStage === step.id;
                return (
                  <div
                    key={step.id}
                    className={`rounded-xl border px-3 py-2 transition-colors ${
                      isActive
                        ? step.id === 'hold'
                          ? 'border-emerald-500/50 bg-emerald-500/12 text-emerald-200'
                          : 'border-[#E07A2F]/55 bg-[#E07A2F]/12 text-[#F4F5F7]'
                        : 'border-white/[0.06] bg-[var(--hf-surface)] text-[#9BA3B0]'
                    }`}
                  >
                    <p className="font-mono text-xs font-semibold tabular-nums">
                      {step.seconds}
                    </p>
                    <p className="text-[11px] font-medium">{step.label}</p>
                  </div>
                );
              })}
            </div>
          )}

          <h2 className="font-display mt-7 max-w-md text-2xl leading-snug text-[#F4F5F7] text-balance">
            {isFinished ? t('waveBrokeTitle') : currentPrompt}
          </h2>

          {!isFinished && (
            <div className="mt-6 w-full max-w-md rounded-2xl border border-white/[0.08] bg-[var(--hf-surface)] px-6 py-5">
              <BookOpen className="mx-auto size-4 text-[#E07A2F]" />
              <p className="font-display mt-3 text-base leading-relaxed text-[#F4F5F7] italic">
                “{currentVerse.text}”
              </p>
              <p className="mt-2.5 text-xs font-medium text-[#E07A2F]">
                {currentVerse.ref}
              </p>
            </div>
          )}

          <p className="mt-5 text-xs text-[#9BA3B0]">
            {isFinished ? t('waveBrokeTip') : t('breatheWithRingTip')}
          </p>

          {isFinished && (
            <button
              type="button"
              onClick={onClose}
              className="ember-gradient mt-6 min-h-[44px] rounded-xl px-8 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90 active:scale-[0.98]"
            >
              {t('throughItBtn')}
            </button>
          )}
        </div>
      ) : mode === 'breathing' ? (
        <BreathingGuide chimeOn={chimeOn} onCompleteSession={onClose} />
      ) : mode === 'voice' ? (
        <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center px-6 py-6">
          <VoiceJesusCard
            currentStreak={currentStreak}
            anchorVerse={anchorVerse}
            compact
          />
        </div>
      ) : isPremium ? (
        <div className="mx-auto w-full max-w-3xl flex-1 px-6 py-6">
          <div className="text-center">
            <p className="text-xs font-medium text-[#E07A2F]">
              {t('emergencyRoutinesHeading')}
            </p>
            <h2 className="font-display mt-1 text-2xl font-medium text-[#F4F5F7]">
              {t('followProtocolSubtitle')}
            </h2>
          </div>

          <div className="mt-6 space-y-4">
            {emergencyRoutines.map((routine) => (
              <div
                key={routine.id}
                className="rounded-2xl border border-white/[0.08] bg-[var(--hf-surface)] p-5"
              >
                <h3 className="text-sm font-semibold text-[#F4F5F7]">
                  {routine.title}
                </h3>
                <div className="mt-3 space-y-2.5">
                  {routine.steps.map((step, idx) => {
                    const key = `${routine.id}-${idx}`;
                    const done = Boolean(completedSteps[key]);
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => toggleStep(key)}
                        className="flex w-full items-start gap-3 rounded-xl border border-white/[0.05] bg-[var(--hf-surface-inset)] px-3.5 py-2.5 text-start text-xs transition-colors hover:border-white/[0.12]"
                      >
                        {done ? (
                          <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-400" />
                        ) : (
                          <Circle className="mt-0.5 size-4 shrink-0 text-[#9BA3B0]" />
                        )}
                        <span
                          className={
                            done
                              ? 'text-[#9BA3B0] line-through'
                              : 'text-[#F4F5F7]'
                          }
                        >
                          {step}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="mx-auto flex flex-1 w-full max-w-md flex-col items-center justify-center px-6 text-center">
          <div className="flex size-12 items-center justify-center rounded-2xl border border-white/[0.08] bg-[var(--hf-surface)]">
            <Lock className="size-5 text-[#E07A2F]" />
          </div>
          <h2 className="font-display mt-4 text-2xl font-medium text-[#F4F5F7]">
            {t('emergencyRoutinesLockedTitle')}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#9BA3B0]">
            {t('emergencyRoutinesLockedDesc')}
          </p>
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenPricing();
            }}
            className="ember-gradient mt-6 min-h-[44px] rounded-xl px-6 py-2.5 text-sm font-semibold text-white"
          >
            {t('viewPremiumFocus')}
          </button>
        </div>
      )}
    </div>
  );
}
