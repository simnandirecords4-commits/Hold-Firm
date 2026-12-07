import { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Pause, Play, RotateCcw, Wind } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { playChime } from '../lib/storage';

const INHALE_MS = 4000;
const HOLD_MS = 7000;
const EXHALE_MS = 8000;
const CYCLE_MS = INHALE_MS + HOLD_MS + EXHALE_MS; // 19000ms

type BreathPhase = 'inhale' | 'hold' | 'exhale';
type TargetRounds = null | 3 | 5;

interface BreathingGuideProps {
  chimeOn?: boolean;
  onCompleteSession?: () => void;
}

export function BreathingGuide({
  chimeOn = false,
  onCompleteSession,
}: BreathingGuideProps) {
  const { t } = useLanguage();
  const [isPlaying, setIsPlaying] = useState(true);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [targetRounds, setTargetRounds] = useState<TargetRounds>(null);
  const [animationKey, setAnimationKey] = useState(0);
  const lastCompletedRef = useRef(0);
  const lastTickRef = useRef<number>(Date.now());

  const completedCycles = Math.floor(elapsedMs / CYCLE_MS);
  const isTargetComplete =
    targetRounds !== null && completedCycles >= targetRounds;

  useEffect(() => {
    if (!isPlaying || isTargetComplete) {
      return;
    }

    lastTickRef.current = Date.now();
    const interval = window.setInterval(() => {
      const now = Date.now();
      const delta = Math.max(0, now - lastTickRef.current);
      lastTickRef.current = now;
      setElapsedMs((prev) => prev + delta);
    }, 100);

    return () => window.clearInterval(interval);
  }, [isPlaying, isTargetComplete]);

  useEffect(() => {
    if (completedCycles > lastCompletedRef.current) {
      lastCompletedRef.current = completedCycles;
      if (targetRounds !== null && completedCycles >= targetRounds) {
        setIsPlaying(false);
        if (chimeOn) {
          playChime('end');
        }
      } else if (chimeOn) {
        playChime('start');
      }
    }
  }, [completedCycles, targetRounds, chimeOn]);

  const cycleMs = isTargetComplete ? 0 : elapsedMs % CYCLE_MS;

  let activePhase: BreathPhase = 'inhale';
  let phaseDurationMs = INHALE_MS;
  let phaseElapsedMs = cycleMs;

  if (cycleMs < INHALE_MS) {
    activePhase = 'inhale';
    phaseDurationMs = INHALE_MS;
    phaseElapsedMs = cycleMs;
  } else if (cycleMs < INHALE_MS + HOLD_MS) {
    activePhase = 'hold';
    phaseDurationMs = HOLD_MS;
    phaseElapsedMs = cycleMs - INHALE_MS;
  } else {
    activePhase = 'exhale';
    phaseDurationMs = EXHALE_MS;
    phaseElapsedMs = cycleMs - (INHALE_MS + HOLD_MS);
  }

  const stageSecondsRemaining = Math.max(
    1,
    Math.ceil((phaseDurationMs - phaseElapsedMs) / 1000)
  );
  const phasePercent = Math.min(
    100,
    Math.max(0, Math.round((phaseElapsedMs / phaseDurationMs) * 100))
  );

  const phaseLabel =
    activePhase === 'inhale'
      ? t('breatheIn')
      : activePhase === 'hold'
        ? t('holdGently')
        : t('exhaleSlowly');

  const currentRoundDisplay =
    targetRounds !== null
      ? Math.min(completedCycles + 1, targetRounds)
      : completedCycles + 1;

  const handleRestart = () => {
    lastCompletedRef.current = 0;
    lastTickRef.current = Date.now();
    setElapsedMs(0);
    setAnimationKey((prev) => prev + 1);
    setIsPlaying(true);
    if (chimeOn) {
      playChime('start');
    }
  };

  const handleTogglePlay = () => {
    if (isTargetComplete) {
      handleRestart();
      return;
    }
    lastTickRef.current = Date.now();
    setIsPlaying((prev) => !prev);
  };

  const handleSelectTarget = (nextTarget: TargetRounds) => {
    setTargetRounds(nextTarget);
    if (nextTarget !== null && completedCycles >= nextTarget) {
      setIsPlaying(false);
    }
  };

  const animationActive = isPlaying && !isTargetComplete;
  const playStateClass = animationActive ? '' : '[animation-play-state:paused]';

  const ringPhaseClasses = isTargetComplete
    ? 'border-emerald-400/65 bg-emerald-500/[0.08]'
    : activePhase === 'hold'
      ? 'animate-breathe-478 border-emerald-400/65 bg-emerald-500/[0.06]'
      : activePhase === 'exhale'
        ? 'animate-breathe-478 border-[#E07A2F]/45 bg-[#E07A2F]/[0.03]'
        : 'animate-breathe-478 border-[#F7B277]/80 bg-[#E07A2F]/[0.07]';

  const progressStroke = isTargetComplete
    ? '#34D399'
    : activePhase === 'hold'
      ? '#34D399'
      : activePhase === 'inhale'
        ? '#F7B277'
        : '#E07A2F';

  return (
    <div className="mx-auto flex w-full max-w-xl flex-1 flex-col items-center justify-center px-6 pb-10 text-center">
      <div className="flex items-center gap-2 text-xs font-medium tracking-wide text-[#E07A2F]">
        <Wind className="size-3.5" />
        <span>{t('breathingGuideTitle')}</span>
      </div>

      <p className="mt-1.5 max-w-md text-xs text-[#9BA3B0]">
        {t('breathingGuideSubtitle')}
      </p>

      {/* Target rounds selector */}
      <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
        <span className="text-[11px] font-medium text-[#9BA3B0]">
          {t('breathingTargetLabel')}:
        </span>
        <div
          role="group"
          aria-label={t('breathingTargetLabel')}
          className="flex items-center gap-1 rounded-xl border border-white/[0.08] bg-[var(--hf-surface)] p-1"
        >
          {(
            [
              { value: null, label: t('breathingContinuousOption') },
              {
                value: 3 as const,
                label: t('breathingRoundsOption', { count: 3 }),
              },
              {
                value: 5 as const,
                label: t('breathingRoundsOption', { count: 5 }),
              },
            ] as const
          ).map((option) => {
            const selected = targetRounds === option.value;
            return (
              <button
                key={String(option.value)}
                type="button"
                onClick={() => handleSelectTarget(option.value)}
                className={`min-h-[32px] rounded-lg px-2.5 text-[11px] font-medium whitespace-nowrap transition-colors ${
                  selected
                    ? 'bg-[var(--hf-surface-active)] text-[#F4F5F7]'
                    : 'text-[#9BA3B0] hover:text-[#F4F5F7]'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive 4-7-8 Breathing Visualizer */}
      <button
        type="button"
        onClick={handleTogglePlay}
        aria-label={
          isTargetComplete
            ? t('breathingRestart')
            : isPlaying
              ? t('breathingPause')
              : t('breathingResume')
        }
        className="group relative mt-7 flex size-60 cursor-pointer items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E07A2F]"
      >
        <div
          key={`halo-${animationKey}`}
          aria-hidden="true"
          className={`ember-gradient absolute inset-0 rounded-full blur-2xl ${
            isTargetComplete
              ? 'opacity-20'
              : `animate-breathe-478-halo ${playStateClass}`
          }`}
        />

        <div
          key={`ring-${animationKey}`}
          aria-hidden="true"
          className={`absolute inset-4 rounded-full border-2 transition-colors duration-500 ${ringPhaseClasses} ${
            isTargetComplete ? '' : playStateClass
          }`}
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-8 rounded-full border border-white/[0.06]"
        />

        {/* Phase progress arc */}
        <svg
          aria-hidden="true"
          viewBox="0 0 120 120"
          className="pointer-events-none absolute inset-2 size-[calc(100%-1rem)] -rotate-90"
        >
          <circle
            cx="60"
            cy="60"
            r="56"
            fill="none"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="1.5"
          />
          <circle
            cx="60"
            cy="60"
            r="56"
            fill="none"
            stroke={progressStroke}
            strokeWidth="2"
            strokeLinecap="round"
            pathLength={100}
            strokeDasharray="100 100"
            strokeDashoffset={isTargetComplete ? 0 : 100 - phasePercent}
            className="transition-all duration-150"
          />
        </svg>

        <div className="relative z-10 flex flex-col items-center px-4">
          {isTargetComplete ? (
            <>
              <CheckCircle2 className="size-10 text-emerald-400" />
              <p className="mt-2 text-xs font-semibold text-emerald-300">
                {t('breathingCyclesCompleted', { count: completedCycles })}
              </p>
            </>
          ) : (
            <>
              <span className="text-[11px] font-medium text-[#9BA3B0]">
                {t('breathingCycleLabel', { current: currentRoundDisplay })}
                {targetRounds !== null ? ` / ${targetRounds}` : ''}
              </span>

              <p className="mt-1 font-mono text-5xl font-semibold tracking-tight text-[#F4F5F7] tabular-nums">
                {stageSecondsRemaining}
                <span className="text-2xl text-[#9BA3B0]">s</span>
              </p>

              <p
                className={`mt-1.5 text-sm font-semibold transition-colors ${
                  activePhase === 'hold'
                    ? 'text-emerald-300'
                    : activePhase === 'inhale'
                      ? 'text-[#F7B277]'
                      : 'text-[#D0D5DD]'
                }`}
              >
                {phaseLabel}
              </p>

              {!isPlaying && (
                <span className="mt-2 inline-flex items-center gap-1 rounded-lg border border-white/[0.1] bg-[var(--hf-surface-elevated)] px-2 py-0.5 text-[10px] font-medium text-[#F4F5F7]">
                  <Play className="size-2.5 fill-current text-[#E07A2F]" />
                  {t('breathingResume')}
                </span>
              )}
            </>
          )}
        </div>
      </button>

      {/* Interactive 4-7-8 Phase Cards */}
      <div
        aria-label={t('breathingGuideTitle')}
        className="mt-6 grid w-full max-w-sm grid-cols-3 gap-2.5"
      >
        {(
          [
            { id: 'inhale', seconds: '4s', label: t('inhaleLabel') },
            { id: 'hold', seconds: '7s', label: t('holdLabel') },
            { id: 'exhale', seconds: '8s', label: t('exhaleLabel') },
          ] as const
        ).map((step) => {
          const isActive = !isTargetComplete && activePhase === step.id;
          return (
            <div
              key={step.id}
              className={`rounded-xl border px-3 py-2.5 transition-colors ${
                isActive
                  ? step.id === 'hold'
                    ? 'border-emerald-500/55 bg-emerald-500/12 text-emerald-200'
                    : 'border-[#E07A2F]/60 bg-[#E07A2F]/12 text-[#F4F5F7]'
                  : 'border-white/[0.06] bg-[var(--hf-surface)] text-[#9BA3B0]'
              }`}
            >
              <div className="flex items-center justify-between gap-1">
                <span className="font-mono text-xs font-semibold tabular-nums">
                  {step.seconds}
                </span>
                {isActive && (
                  <span
                    className={`size-1.5 rounded-full ${
                      step.id === 'hold' ? 'bg-emerald-400' : 'bg-[#F7B277]'
                    }`}
                  />
                )}
              </div>
              <p className="mt-0.5 text-start text-[11px] font-medium">
                {step.label}
              </p>
            </div>
          );
        })}
      </div>

      {/* Play/Pause & Restart Controls */}
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={handleTogglePlay}
          className={`flex min-h-[44px] items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-semibold transition-all active:scale-[0.98] ${
            isPlaying && !isTargetComplete
              ? 'border border-white/[0.1] bg-[var(--hf-surface)] text-[#F4F5F7] hover:bg-[var(--hf-surface-hover)]'
              : 'ember-gradient text-white hover:opacity-95'
          }`}
        >
          {isTargetComplete ? (
            <>
              <RotateCcw className="size-3.5" />
              <span>{t('breathingRestart')}</span>
            </>
          ) : isPlaying ? (
            <>
              <Pause className="size-3.5" />
              <span>{t('breathingPause')}</span>
            </>
          ) : (
            <>
              <Play className="size-3.5 fill-current" />
              <span>{t('breathingResume')}</span>
            </>
          )}
        </button>

        {!isTargetComplete && (
          <button
            type="button"
            onClick={handleRestart}
            className="flex min-h-[44px] items-center gap-2 rounded-xl border border-white/[0.08] bg-[var(--hf-surface)] px-4 py-2.5 text-xs font-medium text-[#9BA3B0] transition-colors hover:text-[#F4F5F7] active:scale-[0.98]"
          >
            <RotateCcw className="size-3.5" />
            <span>{t('breathingRestart')}</span>
          </button>
        )}

        {isTargetComplete && onCompleteSession && (
          <button
            type="button"
            onClick={onCompleteSession}
            className="flex min-h-[44px] items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/12 px-5 py-2.5 text-xs font-semibold text-emerald-200 transition-colors hover:bg-emerald-500/20"
          >
            <span>{t('throughItBtn')}</span>
          </button>
        )}
      </div>

      <p className="mt-5 max-w-md text-xs text-[#9BA3B0]">
        {isTargetComplete
          ? t('breathingTargetComplete')
          : !isPlaying
            ? t('breathingPausedStatus')
            : t('breathingPatternNote')}
      </p>

      {completedCycles > 0 && !isTargetComplete && (
        <p className="mt-2 font-mono text-[11px] text-[#9BA3B0] tabular-nums">
          {t('breathingCyclesCompleted', { count: completedCycles })}
        </p>
      )}
    </div>
  );
}
