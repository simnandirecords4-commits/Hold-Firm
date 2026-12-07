import { FormEvent, useEffect, useState } from 'react';
import { NotebookPen, Pencil, Trash2 } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface DailyCheckInCardProps {
  todayKey: string;
  savedNote: string;
  onSaveNote: (note: string) => void;
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function DailyCheckInCard({
  todayKey,
  savedNote,
  onSaveNote,
}: DailyCheckInCardProps) {
  const { t } = useLanguage();
  const [editing, setEditing] = useState(() => !savedNote);
  const [draft, setDraft] = useState(() => savedNote);

  const starterGrateful = t('starterGrateful');
  const starterStruggle = t('starterStruggle');
  const checkInStarters = [
    { key: 'grateful', label: starterGrateful, prefix: `${starterGrateful}: ` },
    { key: 'struggle', label: starterStruggle, prefix: `${starterStruggle}: ` },
  ];

  useEffect(() => {
    setDraft(savedNote);
    setEditing(!savedNote);
  }, [todayKey, savedNote]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = draft.trim().slice(0, 280);
    onSaveNote(cleaned);
    if (cleaned) {
      setEditing(false);
    }
  };

  const handleStarter = (prefix: string) => {
    setDraft((prev) => {
      const stripped = prev
        .replace(new RegExp(`^${escapeRegExp(starterGrateful)}[:：]\\s*`, 'i'), '')
        .replace(new RegExp(`^${escapeRegExp(starterStruggle)}[:：]\\s*`, 'i'), '')
        .replace(/^Grateful for:\s*/i, '')
        .replace(/^Struggle today:\s*/i, '');
      return `${prefix}${stripped}`;
    });
  };

  const handleClear = () => {
    setDraft('');
    onSaveNote('');
    setEditing(true);
  };

  return (
    <section
      aria-label={t('dailyCheckInOptional')}
      className="rounded-2xl border border-white/[0.08] bg-[var(--hf-surface)] px-6 py-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-medium text-[#E07A2F]">
          <NotebookPen className="size-3.5 shrink-0" />
          <span>{t('dailyCheckInOptional')}</span>
          <span aria-hidden="true" className="text-[#9BA3B0]">
            ·
          </span>
          <span className="font-mono text-[#9BA3B0] tabular-nums">
            {todayKey}
          </span>
        </div>

        {!editing && savedNote && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setDraft(savedNote);
                setEditing(true);
              }}
              aria-label={t('edit')}
              className="flex min-h-[36px] items-center gap-1.5 rounded-xl border border-white/[0.08] bg-[var(--hf-surface-elevated)] px-3 py-1.5 text-xs font-medium text-[#9BA3B0] transition-colors hover:text-[#F4F5F7]"
            >
              <Pencil className="size-3.5" />
              <span>{t('edit')}</span>
            </button>

            <button
              type="button"
              onClick={handleClear}
              aria-label={t('clear')}
              className="flex min-h-[36px] items-center gap-1.5 rounded-xl border border-white/[0.08] bg-[var(--hf-surface-elevated)] px-3 py-1.5 text-xs font-medium text-[#9BA3B0] transition-colors hover:text-red-300"
            >
              <Trash2 className="size-3.5" />
              <span>{t('clear')}</span>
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
              placeholder={t('checkInPlaceholder')}
              maxLength={280}
              aria-label={t('dailyCheckInOptional')}
              className="min-h-[42px] flex-1 rounded-xl border border-white/[0.1] bg-[var(--hf-bg)] px-3.5 text-sm text-[#F4F5F7] placeholder:text-[#6B7280] focus:border-[#E07A2F] focus:outline-none"
            />
            <div className="flex items-center gap-2 shrink-0">
              {savedNote && (
                <button
                  type="button"
                  onClick={() => {
                    setDraft(savedNote);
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
                className="ember-gradient min-h-[42px] rounded-xl px-5 text-xs font-semibold text-white whitespace-nowrap transition-opacity hover:opacity-90 disabled:opacity-45"
              >
                {t('saveCheckIn')}
              </button>
            </div>
          </form>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs text-[#9BA3B0]">{t('promptLabel')}</span>
              {checkInStarters.map((starter) => (
                <button
                  key={starter.key}
                  type="button"
                  onClick={() => handleStarter(starter.prefix)}
                  className="rounded-lg border border-white/[0.07] bg-[var(--hf-surface-inset)] px-2.5 py-1.5 text-xs text-[#D0D5DD] transition-colors hover:border-[#E07A2F]/50 hover:text-[#F4F5F7]"
                >
                  {starter.label}
                </button>
              ))}
            </div>
            <span className="font-mono text-[11px] text-[#9BA3B0] tabular-nums">
              {draft.length}/280
            </span>
          </div>
        </div>
      ) : (
        <p className="font-display mt-3 text-base leading-relaxed text-[#D0D5DD] italic">
          “{savedNote}”
        </p>
      )}
    </section>
  );
}
