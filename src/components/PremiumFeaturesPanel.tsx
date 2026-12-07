import { FormEvent, useCallback, useEffect, useMemo, useState } from 'react';
import {
  BarChart3,
  FileDown,
  History,
  Lock,
  Plus,
  ShieldAlert,
  Trash2,
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { apiUrl, safeFetchJson } from '../lib/api';
import { formatDateKey } from '../lib/storage';
import {
  ActiveView,
  HoldfirmData,
  SubscriptionStatus,
  TriggerLogEntry,
} from '../types/holdfirm';

interface PremiumFeaturesPanelProps {
  data: HoldfirmData;
  subscriptionStatus: SubscriptionStatus;
  onNavigate: (view: ActiveView) => void;
  onOpenEmergencyRoutine: () => void;
}

export function PremiumFeaturesPanel({
  data,
  subscriptionStatus,
  onNavigate,
  onOpenEmergencyRoutine,
}: PremiumFeaturesPanelProps) {
  const { t } = useLanguage();
  const { user, getIdToken, signInWithGoogle } = useAuth();
  const isPremium = subscriptionStatus === 'premium';

  const triggerOptions = [
    { value: 'stress', label: t('triggerStress') },
    { value: 'boredom', label: t('triggerBoredom') },
    { value: 'late_night', label: t('triggerLateNight') },
    { value: 'loneliness', label: t('triggerLoneliness') },
    { value: 'scroll', label: t('triggerScroll') },
    { value: 'other', label: t('triggerOther') },
  ];

  const outcomeLabels: Record<'held' | 'surfed' | 'slipped', string> = {
    held: t('outcomeHeld'),
    surfed: t('outcomeSurfed'),
    slipped: t('outcomeSlipped'),
  };

  const [logs, setLogs] = useState<TriggerLogEntry[]>([]);
  const [loadingLogs, setLoadingLogs] = useState(false);
  const [triggerType, setTriggerType] = useState('late_night');
  const [intensity, setIntensity] = useState(3);
  const [outcome, setOutcome] = useState<'held' | 'surfed' | 'slipped'>('held');
  const [notes, setNotes] = useState('');
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const loadLogs = useCallback(async () => {
    if (!isPremium || !user) return;
    setLoadingLogs(true);
    try {
      const token = await getIdToken();
      if (!token) return;
      const result = await safeFetchJson<{ logs: TriggerLogEntry[] }>(
        apiUrl('/api/triggers'),
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      if (!result.ok || !result.data) return;
      setLogs(result.data.logs ?? []);
    } catch {
      // Keep quiet on transient load issues
    } finally {
      setLoadingLogs(false);
    }
  }, [isPremium, user, getIdToken]);

  useEffect(() => {
    void loadLogs();
  }, [loadLogs]);

  const weeklyReport = useMemo(() => {
    const today = new Date();
    let cleanThisWeek = 0;
    let slipsThisWeek = 0;
    let cleanLastWeek = 0;

    for (let i = 0; i < 7; i++) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      const status = data.log[formatDateKey(d)];
      if (status === 'clean') cleanThisWeek += 1;
      if (status === 'slip') slipsThisWeek += 1;
    }
    for (let i = 7; i < 14; i++) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      if (data.log[formatDateKey(d)] === 'clean') cleanLastWeek += 1;
    }

    const delta = cleanThisWeek - cleanLastWeek;
    const consistencyPct = Math.round((cleanThisWeek / 7) * 100);

    return {
      cleanThisWeek,
      slipsThisWeek,
      delta,
      consistencyPct,
    };
  }, [data.log]);

  const handleAddTrigger = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSaving(true);
    try {
      const token = await getIdToken();
      if (!token) return;
      const result = await safeFetchJson<{
        entry?: TriggerLogEntry;
        error?: string;
      }>(apiUrl('/api/triggers'), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          triggerType,
          intensity,
          outcome,
          notes,
        }),
      });
      if (!result.ok) {
        setErrorMsg(result.error ?? 'Could not save trigger entry.');
        return;
      }
      if (result.data?.entry) {
        setLogs((prev) => [result.data!.entry!, ...prev]);
        setNotes('');
      }
    } catch {
      setErrorMsg('Failed to save trigger log.');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteTrigger = async (id: number) => {
    try {
      const token = await getIdToken();
      if (!token) return;
      const res = await fetch(apiUrl(`/api/triggers/${id}`), {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        setLogs((prev) => prev.filter((item) => item.id !== id));
      }
    } catch {
      // Ignore
    }
  };

  const handleDownloadWeeklyReport = () => {
    const summary = [
      `HOLDFIRM Weekly Progress Report (${formatDateKey(new Date())})`,
      `Clean days logged (last 7 days): ${weeklyReport.cleanThisWeek} / 7 (${weeklyReport.consistencyPct}%)`,
      `Slips (last 7 days): ${weeklyReport.slipsThisWeek}`,
      `Week-over-week clean day change: ${weeklyReport.delta >= 0 ? '+' : ''}${weeklyReport.delta}`,
      `Trigger entries logged: ${logs.length}`,
    ].join('\n');

    const blob = new Blob([summary], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `holdfirm-weekly-report-${formatDateKey(new Date())}.txt`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  // Locked State when subscription_status !== 'premium'
  if (!isPremium) {
    return (
      <section className="rounded-2xl border border-white/[0.08] bg-[var(--hf-surface)] p-6">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
          <div className="flex items-start gap-3.5">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-[var(--hf-surface-elevated)]">
              <Lock className="size-4 text-[#E07A2F]" />
            </div>
            <div>
              <h2 className="text-base font-semibold text-[#F4F5F7]">
                {t('premiumToolsLockedTitle')}
              </h2>
              <p className="mt-1 max-w-2xl text-xs leading-relaxed text-[#9BA3B0]">
                {t('premiumToolsLockedDesc')}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {!user && (
              <button
                type="button"
                onClick={() => void signInWithGoogle()}
                className="min-h-[42px] rounded-xl border border-white/[0.1] bg-[var(--hf-surface-elevated)] px-4 py-2 text-xs font-medium text-[#F4F5F7] hover:bg-[var(--hf-surface-hover)]"
              >
                {t('signInToCheckStatus')}
              </button>
            )}
            <button
              type="button"
              onClick={() => onNavigate('pricing')}
              className="ember-gradient min-h-[42px] rounded-xl px-5 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90 whitespace-nowrap"
            >
              {t('upgradeToPremium')}
            </button>
          </div>
        </div>
      </section>
    );
  }

  // Unlocked State when subscription_status === 'premium'
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] pt-6">
        <div>
          <h2 className="font-display text-xl font-medium text-[#F4F5F7]">
            {t('premiumWorkspaceTitle')}
          </h2>
          <p className="mt-0.5 text-xs text-[#9BA3B0]">
            {t('premiumWorkspaceDesc')}
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenEmergencyRoutine}
          className="flex min-h-[42px] items-center gap-2 rounded-xl border border-[#E07A2F]/45 bg-[var(--hf-surface-elevated)] px-4 py-2 text-xs font-semibold text-[#F7B277] transition-colors hover:border-[#E07A2F] hover:bg-[var(--hf-surface-hover)]"
        >
          <ShieldAlert className="size-4" />
          <span>{t('launchEmergencyRoutine')}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Weekly Progress Report */}
        <section className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[var(--hf-surface)] p-6 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <BarChart3 className="size-4 text-[#E07A2F]" />
                <h3 className="text-sm font-semibold text-[#F4F5F7]">
                  {t('weeklyProgressReport')}
                </h3>
              </div>
              <button
                type="button"
                onClick={handleDownloadWeeklyReport}
                className="flex items-center gap-1.5 text-xs font-medium text-[#E07A2F] hover:underline"
              >
                <FileDown className="size-3.5" />
                <span>{t('download')}</span>
              </button>
            </div>

            <div className="mt-5 grid grid-cols-3 divide-x divide-white/[0.06] rounded-xl border border-white/[0.06] bg-[var(--hf-surface-inset)]">
              <div className="p-3.5 text-center">
                <p className="font-mono text-xl font-semibold text-[#F4F5F7] tabular-nums">
                  {weeklyReport.cleanThisWeek}/7
                </p>
                <p className="mt-1 text-[11px] text-[#9BA3B0]">
                  {t('cleanDaysShort')}
                </p>
              </div>
              <div className="p-3.5 text-center">
                <p className="font-mono text-xl font-semibold text-[#F4F5F7] tabular-nums">
                  {weeklyReport.consistencyPct}%
                </p>
                <p className="mt-1 text-[11px] text-[#9BA3B0]">
                  {t('consistencyLabel')}
                </p>
              </div>
              <div className="p-3.5 text-center">
                <p className="font-mono text-xl font-semibold text-[#F4F5F7] tabular-nums">
                  {weeklyReport.delta >= 0
                    ? `+${weeklyReport.delta}`
                    : weeklyReport.delta}
                </p>
                <p className="mt-1 text-[11px] text-[#9BA3B0]">
                  {t('vsLastWeek')}
                </p>
              </div>
            </div>

            <p className="mt-4 text-xs leading-relaxed text-[#9BA3B0]">
              {t('weeklySummaryLine', {
                clean: weeklyReport.cleanThisWeek,
                slips: weeklyReport.slipsThisWeek,
              })}
            </p>
          </div>
        </section>

        {/* Full Trigger Logging History */}
        <section className="rounded-2xl border border-white/[0.08] bg-[var(--hf-surface)] p-6 lg:col-span-7">
          <div className="flex items-center gap-2">
            <History className="size-4 text-[#E07A2F]" />
            <h3 className="text-sm font-semibold text-[#F4F5F7]">
              {t('fullTriggerHistory')}
            </h3>
          </div>

          <form
            onSubmit={(e) => void handleAddTrigger(e)}
            className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-12"
          >
            <select
              aria-label={t('fullTriggerHistory')}
              value={triggerType}
              onChange={(e) => setTriggerType(e.target.value)}
              className="min-h-[40px] rounded-xl border border-white/[0.08] bg-[var(--hf-bg)] px-3 text-xs text-[#F4F5F7] sm:col-span-4"
            >
              {triggerOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>

            <select
              aria-label={t('intensityLevelPrefix', { lvl: intensity })}
              value={intensity}
              onChange={(e) => setIntensity(Number(e.target.value))}
              className="min-h-[40px] rounded-xl border border-white/[0.08] bg-[var(--hf-bg)] px-3 text-xs text-[#F4F5F7] sm:col-span-3"
            >
              {[1, 2, 3, 4, 5].map((lvl) => (
                <option key={lvl} value={lvl}>
                  {t('intensityLevelPrefix', { lvl })}
                </option>
              ))}
            </select>

            <select
              aria-label={outcomeLabels[outcome]}
              value={outcome}
              onChange={(e) =>
                setOutcome(e.target.value as 'held' | 'surfed' | 'slipped')
              }
              className="min-h-[40px] rounded-xl border border-white/[0.08] bg-[var(--hf-bg)] px-3 text-xs text-[#F4F5F7] sm:col-span-3"
            >
              <option value="held">{t('outcomeHeld')}</option>
              <option value="surfed">{t('outcomeSurfed')}</option>
              <option value="slipped">{t('outcomeSlipped')}</option>
            </select>

            <button
              type="submit"
              disabled={saving}
              className="ember-gradient flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl px-3 text-xs font-semibold text-white sm:col-span-2 disabled:opacity-60"
            >
              <Plus className="size-3.5" />
              <span>{saving ? t('saving') : t('logAction')}</span>
            </button>

            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={t('triggerNotesPlaceholder')}
              maxLength={240}
              className="min-h-[40px] rounded-xl border border-white/[0.08] bg-[var(--hf-bg)] px-3 text-xs text-[#F4F5F7] placeholder:text-[#6B7280] sm:col-span-12"
            />
          </form>

          {errorMsg && (
            <p className="mt-2 text-xs text-red-400">{errorMsg}</p>
          )}

          <div className="mt-5 divide-y divide-white/[0.06] border-t border-white/[0.06]">
            {loadingLogs ? (
              <p className="py-4 text-xs text-[#9BA3B0]">
                {t('loadingTriggerHistory')}
              </p>
            ) : logs.length === 0 ? (
              <p className="py-4 text-xs text-[#9BA3B0]">
                {t('noTriggersYet')}
              </p>
            ) : (
              logs.slice(0, 6).map((entry) => {
                const label =
                  triggerOptions.find((opt) => opt.value === entry.triggerType)
                    ?.label ?? entry.triggerType;
                const mappedOutcome =
                  entry.outcome === 'held' ||
                  entry.outcome === 'surfed' ||
                  entry.outcome === 'slipped'
                    ? outcomeLabels[entry.outcome]
                    : entry.outcome;
                return (
                  <div
                    key={entry.id}
                    className="flex items-start justify-between gap-3 py-3 text-xs"
                  >
                    <div>
                      <p className="font-medium text-[#F4F5F7]">
                        {label}{' '}
                        <span className="font-normal text-[#9BA3B0]">
                          · {t('intensityLevelPrefix', { lvl: entry.intensity })}{' '}
                          · {mappedOutcome}
                        </span>
                      </p>
                      {entry.notes && (
                        <p className="mt-1 text-[#9BA3B0]">{entry.notes}</p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => void handleDeleteTrigger(entry.id)}
                      aria-label={t('clear')}
                      className="p-1.5 text-[#9BA3B0] hover:text-red-400"
                    >
                      <Trash2 className="size-3.5" />
                    </button>
                  </div>
                );
              })
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
