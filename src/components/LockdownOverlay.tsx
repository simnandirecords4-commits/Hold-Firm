import { useEffect, useState } from 'react';
import { BookOpen, Lock } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { getScriptureByOffset } from '../lib/storage';

interface LockdownOverlayProps {
  endTimestamp: number;
  onExpire: () => void;
}

export function LockdownOverlay({
  endTimestamp,
  onExpire,
}: LockdownOverlayProps) {
  const { language, t } = useLanguage();
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const id = window.setInterval(() => {
      setNow(Date.now());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const remainingMs = Math.max(0, endTimestamp - now);
  const expired = remainingMs === 0;

  useEffect(() => {
    if (expired) {
      onExpire();
    }
  }, [expired, onExpire]);

  const totalSec = Math.ceil(remainingMs / 1000);
  const hours = Math.floor(totalSec / 3600);
  const mins = String(Math.floor((totalSec % 3600) / 60)).padStart(2, '0');
  const secs = String(totalSec % 60).padStart(2, '0');
  const formattedClock =
    hours > 0
      ? `${String(hours).padStart(2, '0')}:${mins}:${secs}`
      : `${mins}:${secs}`;

  const elapsedMs = Math.max(0, 60 * 60 * 1000 - remainingMs);
  const verse = getScriptureByOffset(Math.floor(elapsedMs / 25_000), language);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t('lockdownActive')}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[var(--hf-bg)] px-6 text-center"
    >
      <div className="ember-gradient flex size-14 items-center justify-center rounded-2xl">
        <Lock className="size-6 text-white" />
      </div>

      <p className="mt-6 text-xs font-medium tracking-wide text-[#9BA3B0]">
        {t('lockdownActive')}
      </p>

      <p className="font-mono mt-2 text-6xl font-semibold tracking-tight text-[#F4F5F7] tabular-nums">
        {formattedClock}
      </p>

      <p className="mt-3 text-xs text-[#9BA3B0]">
        {t('lockdownTimerNote')}
      </p>

      <div className="mt-10 w-full max-w-md rounded-2xl border border-white/[0.08] bg-[var(--hf-surface)] px-6 py-6">
        <BookOpen className="mx-auto size-5 text-[#E07A2F]" />
        <p className="font-display mt-4 text-lg leading-relaxed text-[#F4F5F7] italic">
          “{verse.text}”
        </p>
        <p className="mt-3 text-xs font-medium text-[#E07A2F]">{verse.ref}</p>
      </div>

      <p className="mt-8 max-w-sm text-sm text-[#9BA3B0]">
        {t('lockdownStillnessNote')}
      </p>
    </div>
  );
}
