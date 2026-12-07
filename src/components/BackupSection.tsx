import { ChangeEvent, useRef, useState } from 'react';
import { FileDown, FileUp, ShieldCheck, Trash2 } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import {
  createInitialData,
  formatDateKey,
  mergeHoldfirmBackup,
  validateImportedData,
} from '../lib/storage';
import { HoldfirmData } from '../types/holdfirm';

interface BackupSectionProps {
  data: HoldfirmData;
  onUpdateData: (next: HoldfirmData) => void;
}

export function BackupSection({ data, onUpdateData }: BackupSectionProps) {
  const { t } = useLanguage();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const handleExport = () => {
    const payload = {
      app: 'HOLDFIRM',
      version: 1,
      exportedAt: new Date().toISOString(),
      data,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `holdfirm-backup-${formatDateKey(new Date())}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    setFeedback({
      type: 'success',
      message: t('backupExportedSuccess'),
    });
  };

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as Record<string, unknown>;
      const rawData =
        parsed && typeof parsed === 'object' && 'data' in parsed
          ? parsed.data
          : parsed;
      const valid = validateImportedData(rawData);
      if (!valid) {
        setFeedback({
          type: 'error',
          message: t('backupInvalidError'),
        });
        return;
      }

      const merged = mergeHoldfirmBackup(data, valid, new Date());
      onUpdateData(merged);
      setFeedback({
        type: 'success',
        message: t('backupImportedSuccess'),
      });
    } catch {
      setFeedback({
        type: 'error',
        message: t('backupReadError'),
      });
    }
  };

  const handleReset = () => {
    onUpdateData(createInitialData(new Date()));
    setConfirmReset(false);
    setFeedback({
      type: 'success',
      message: t('deviceResetSuccess'),
    });
  };

  return (
    <div className="space-y-6">
      <div className="border-b border-white/[0.06] pb-4">
        <h1 className="font-display text-2xl font-medium tracking-tight text-[#F4F5F7]">
          {t('backupTitle')}
        </h1>
        <p className="mt-1 text-xs text-[#9BA3B0]">
          {t('backupSubtitle')}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Export / Import */}
        <section className="rounded-2xl border border-white/[0.08] bg-[var(--hf-surface)] p-6">
          <div className="flex items-start gap-3">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-[var(--hf-surface-elevated)]">
              <ShieldCheck className="size-4 text-[#E07A2F]" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-[#F4F5F7]">
                {t('localBackupTitle')}
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-[#9BA3B0]">
                {t('localBackupDesc')}
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handleExport}
              className="flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl border border-white/[0.1] bg-[var(--hf-surface-elevated)] px-4 py-2.5 text-sm font-medium text-[#F4F5F7] transition-colors hover:bg-[var(--hf-surface-hover)] whitespace-nowrap"
            >
              <FileDown className="size-4 text-[#E07A2F]" />
              <span>{t('exportJson')}</span>
            </button>

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl border border-white/[0.1] bg-[var(--hf-surface-elevated)] px-4 py-2.5 text-sm font-medium text-[#F4F5F7] transition-colors hover:bg-[var(--hf-surface-hover)] whitespace-nowrap"
            >
              <FileUp className="size-4 text-[#E07A2F]" />
              <span>{t('importMerge')}</span>
            </button>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            onChange={(e) => void handleFileChange(e)}
            className="hidden"
          />

          {feedback && (
            <p
              role="status"
              className={`mt-4 text-xs font-medium ${
                feedback.type === 'success' ? 'text-emerald-400' : 'text-red-400'
              }`}
            >
              {feedback.message}
            </p>
          )}
        </section>

        {/* Device Record Summary & Reset */}
        <section className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[var(--hf-surface)] p-6">
          <div>
            <h2 className="text-sm font-semibold text-[#F4F5F7]">
              {t('deviceSummaryTitle')}
            </h2>
            <dl className="mt-4 divide-y divide-white/[0.06] text-xs">
              <div className="flex items-center justify-between py-2.5">
                <dt className="text-[#9BA3B0]">{t('streakStartLabel')}</dt>
                <dd className="font-mono text-[#F4F5F7] tabular-nums">
                  {data.streakStart}
                </dd>
              </div>
              <div className="flex items-center justify-between py-2.5">
                <dt className="text-[#9BA3B0]">
                  {t('daysLoggedCalendarLabel')}
                </dt>
                <dd className="font-mono text-[#F4F5F7] tabular-nums">
                  {Object.keys(data.log).length}
                </dd>
              </div>
              <div className="flex items-center justify-between py-2.5">
                <dt className="text-[#9BA3B0]">{t('dailyCheckInNotesLabel')}</dt>
                <dd className="font-mono text-[#F4F5F7] tabular-nums">
                  {Object.keys(data.dailyCheckIns ?? {}).length}
                </dd>
              </div>
              <div className="flex items-center justify-between py-2.5">
                <dt className="text-[#9BA3B0]">{t('bankedCleanDaysLabel')}</dt>
                <dd className="font-mono text-[#F4F5F7] tabular-nums">
                  {data.bankedCleanDays}
                </dd>
              </div>
            </dl>
          </div>

          <div className="mt-6 border-t border-white/[0.06] pt-4">
            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="flex min-h-[40px] items-center gap-2 text-xs font-medium text-[#9BA3B0] transition-colors hover:text-red-400"
              >
                <Trash2 className="size-3.5" />
                <span>{t('clearAllDeviceData')}</span>
              </button>
            ) : (
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs text-red-300">
                  {t('eraseLogsConfirmPrompt')}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="min-h-[36px] rounded-lg border border-white/[0.08] px-3 py-1.5 text-xs font-medium text-[#F4F5F7] hover:bg-[var(--hf-surface-elevated)]"
                  >
                    {t('cancel')}
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="min-h-[36px] rounded-lg bg-red-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-500"
                  >
                    {t('confirmErase')}
                  </button>
                </div>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
