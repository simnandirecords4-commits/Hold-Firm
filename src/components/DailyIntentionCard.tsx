import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, Circle, Pencil, Target } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { getLocalizedPresetIntentions } from '../i18n/contentTranslations';
import {
  DailyIntentionState,
  loadDailyIntention,
  saveDailyIntention,
} from '../lib/storage';

interface DailyIntentionCardProps {
  todayKey: string;
}

export function DailyIntentionCard({ todayKey }: DailyIntentionCardProps) {
  const { language, t } = useLanguage();
  const presetIntentions = getLocalizedPresetIntentions(language);
  const [intention, setIntention] = useState<DailyIntentionState>(() =>
    loadDailyIntention(todayKey)
  );
  const [editing, setEditing] = useState(() => !loadDailyIntention(todayKey).goal);
  const [draft, setDraft] = useState(() => loadDailyIntention(todayKey).goal);

  useEffect(() => {
    const loaded = loadDailyIntention(todayKey);
    setIntention(loaded);
    setDraft(loaded.goal);
    setEditing(!loaded.goal);
  }, [todayKey]);

  const commitGoal = (goalText: string) => {
    const cleaned = goalText.trim().slice(0, 140);
    if (!cleaned) return;
    const next: DailyIntentionState = {
      dateKey: todayKey,
      goal: cleaned,
      completed: false,
    };
    setIntention(next);
    setDraft(cleaned);
    saveDailyIntention(next);
    setEditing(false);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    commitGoal(draft);
  };

  const handleToggleComplete = () => {
    const next: DailyIntentionState = {
      ...intention,
      completed: !intention.completed,
    };
    setIntention(next);
    saveDailyIntention(next);
  };

  return (
    <section
      aria-label={t('todaysFocusIntention')}
      className="rounded-2xl border border-[#E07A2F]/35 bg-[var(--hf-surface)] px-6 py-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-medium text-[#E07A2F]">
          <Target className="size-3.5 shrink-0" />
          <span>{t('todaysFocusIntention')}</span>
          <span aria-hidden="true" className="text-[#9BA3B0]">
            ·
          </span>
          <span className="font-mono text-[#9BA3B0] tabular-nums">
            {todayKey}
          </span>
        </div>

        {!editing && intention.goal && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleToggleComplete}
              className={`flex min-h-[36px] items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors ${
                intention.completed
                  ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300'
                  : 'border-white/[0.08] bg-[var(--hf-surface-elevated)] text-[#F4F5F7] hover:border-[#E07A2F]/50'
              }`}
            >
              {intention.completed ? (
                <>
                  <CheckCircle2 className="size-3.5 text-emerald-400" />
                  <span>{t('fulfilled')}</span>
                </>
              ) : (
                <>
                  <Circle className="size-3.5 text-[#9BA3B0]" />
                  <span>{t('markFulfilled')}</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                setDraft(intention.goal);
                setEditing(true);
              }}
              aria-label={t('edit')}
              className="flex min-h-[36px] items-center gap-1.5 rounded-xl border border-white/[0.08] bg-[var(--hf-surface-elevated)] px-3 py-1.5 text-xs font-medium text-[#9BA3B0] transition-colors hover:text-[#F4F5F7]"
            >
              <Pencil className="size-3.5" />
              <span>{t('edit')}</span>
            </button>
          </div>
        )}
      </div>

      {editing ? (
        <div className="mt-3 space-y-3">
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-2.5 sm:flex-row"
          >
            <input
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder={t('focusGoalPlaceholder')}
              maxLength={140}
              aria-label={t('todaysFocusIntention')}
              className="min-h-[42px] flex-1 rounded-xl border border-white/[0.1] bg-[var(--hf-bg)] px-3.5 text-sm text-[#F4F5F7] placeholder:text-[#6B7280] focus:border-[#E07A2F] focus:outline-none"
            />
            <div className="flex items-center gap-2 shrink-0">
              {intention.goal && (
                <button
                  type="button"
                  onClick={() => {
                    setDraft(intention.goal);
                    setEditing(false);
                  }}
                  className="min-h-[42px] rounded-xl border border-white/[0.08] bg-[var(--hf-surface-elevated)] px-4 text-xs font-medium text-[#9BA3B0] hover:text-[#F4F5F7]"
                >
                  {t('cancel')}
                </button>
              )}
              <button
                type="submit"
                disabled={!draft.trim()}
                className="ember-gradient min-h-[42px] rounded-xl px-5 text-xs font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-45"
              >
                {t('setGoal')}
              </button>
            </div>
          </form>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-[#9BA3B0]">{t('quickPicks')}</span>
            {presetIntentions.map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => commitGoal(preset)}
                className="rounded-lg border border-white/[0.07] bg-[var(--hf-surface-inset)] px-2.5 py-1.5 text-xs text-[#D0D5DD] transition-colors hover:border-[#E07A2F]/50 hover:text-[#F4F5F7]"
              >
                {preset}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <p
          className={`font-display mt-3 text-xl leading-snug sm:text-2xl ${
            intention.completed
              ? 'text-emerald-200'
              : 'text-[#F4F5F7]'
          }`}
        >
          {intention.goal}
        </p>
      )}
    </section>
  );
}
