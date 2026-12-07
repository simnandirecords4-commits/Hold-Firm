import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface SlipConfirmModalProps {
  currentStreak: number;
  onConfirm: (checkInNote?: string) => void;
  onCancel: () => void;
}

export function SlipConfirmModal({
  currentStreak,
  onConfirm,
  onCancel,
}: SlipConfirmModalProps) {
  const { t } = useLanguage();
  const [note, setNote] = useState('');

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="slip-modal-title"
      className="fixed inset-0 z-40 flex items-center justify-center bg-black/70 p-5 backdrop-blur-sm"
    >
      <div className="w-full max-w-sm rounded-2xl border border-white/[0.08] bg-[var(--hf-surface)] p-6 text-center">
        <div className="mx-auto flex size-11 items-center justify-center rounded-xl border border-red-500/25 bg-red-500/10">
          <RotateCcw className="size-5 text-red-400" />
        </div>

        <h2
          id="slip-modal-title"
          className="font-display mt-4 text-xl font-medium text-[#F4F5F7]"
        >
          {t('slipModalTitle')}
        </h2>

        <p className="mt-2 text-sm leading-relaxed text-[#9BA3B0]">
          {t('slipModalBodyPrefix')}{' '}
          <span className="tabular-nums text-[#F4F5F7]">
            {currentStreak}d
          </span>{' '}
          {t('slipModalBodySuffix')}
        </p>

        <div className="mt-4 text-start">
          <label
            htmlFor="slip-checkin-note"
            className="block text-xs font-medium text-[#9BA3B0]"
          >
            {t('slipCheckInLabel')}
          </label>
          <input
            id="slip-checkin-note"
            type="text"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            maxLength={280}
            placeholder={t('slipCheckInPlaceholder')}
            className="mt-1.5 min-h-[40px] w-full rounded-xl border border-white/[0.08] bg-[var(--hf-bg)] px-3 py-2 text-xs text-[#F4F5F7] placeholder:text-[#6B7280] focus:border-[#E07A2F] focus:outline-none"
          />
        </div>

        <div className="mt-6 flex gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="min-h-[44px] flex-1 rounded-xl border border-white/[0.08] bg-[var(--hf-surface-elevated)] px-4 py-2.5 text-sm font-medium text-[#F4F5F7] transition-colors hover:bg-[var(--hf-surface-hover)]"
          >
            {t('keepHolding')}
          </button>
          <button
            type="button"
            onClick={() => onConfirm(note)}
            className="min-h-[44px] flex-1 rounded-xl bg-red-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-red-500"
          >
            {t('logSlipBtn')}
          </button>
        </div>
      </div>
    </div>
  );
}
