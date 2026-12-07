import { useMemo, useState } from 'react';
import { Check, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { formatDateKey } from '../lib/storage';
import { DayStatus } from '../types/holdfirm';

interface OverviewCalendarProps {
  log: Record<string, DayStatus>;
  dailyCheckIns?: Record<string, string>;
  today: Date;
}

export function OverviewCalendar({
  log,
  dailyCheckIns,
  today,
}: OverviewCalendarProps) {
  const { meta, t } = useLanguage();
  const [viewMode, setViewMode] = useState<'month' | '14days'>('month');
  const [monthOffset, setMonthOffset] = useState(0);
  const todayKey = formatDateKey(today);
  const [selectedKey, setSelectedKey] = useState<string>(todayKey);

  const weekdayHeaders = useMemo(() => {
    const fmt = new Intl.DateTimeFormat(meta.locale, { weekday: 'short' });
    return Array.from({ length: 7 }, (_, idx) =>
      fmt.format(new Date(2024, 0, 7 + idx))
    );
  }, [meta.locale]);

  const displayDate = useMemo(() => {
    return new Date(today.getFullYear(), today.getMonth() + monthOffset, 1);
  }, [today.getFullYear(), today.getMonth(), monthOffset]);

  const year = displayDate.getFullYear();
  const month = displayDate.getMonth();
  const monthLabel = displayDate.toLocaleDateString(meta.locale, {
    month: 'long',
    year: 'numeric',
  });

  const calendarCells = useMemo(() => {
    const firstDayOfWeek = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const cells: Array<{
      key: string;
      dayNum: number;
      status: DayStatus | undefined;
      isToday: boolean;
      isFuture: boolean;
    } | null> = [];

    for (let i = 0; i < firstDayOfWeek; i++) {
      cells.push(null);
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const dateObj = new Date(year, month, day);
      const key = formatDateKey(dateObj);
      const isFuture = key > todayKey;
      cells.push({
        key,
        dayNum: day,
        status: log[key],
        isToday: key === todayKey,
        isFuture,
      });
    }

    return cells;
  }, [year, month, log, todayKey]);

  const monthStats = useMemo(() => {
    let clean = 0;
    let slips = 0;
    for (const cell of calendarCells) {
      if (!cell || cell.isFuture) continue;
      if (cell.status === 'clean') clean += 1;
      if (cell.status === 'slip') slips += 1;
    }
    return { clean, slips };
  }, [calendarCells]);

  const last14Days = useMemo(() => {
    return Array.from({ length: 14 }, (_, idx) => {
      const d = new Date(today);
      d.setDate(d.getDate() - (13 - idx));
      const key = formatDateKey(d);
      return {
        key,
        dayNum: d.getDate(),
        weekday: d.toLocaleDateString(meta.locale, { weekday: 'short' }),
        status: log[key],
        isToday: key === todayKey,
      };
    });
  }, [log, todayKey, meta.locale]);

  const selectedStatus = log[selectedKey];
  const selectedNote = dailyCheckIns?.[selectedKey] ?? '';
  const selectedStatusLabel =
    selectedStatus === 'clean'
      ? t('cleanDayStatus')
      : selectedStatus === 'slip'
        ? t('slipRecordedStatus')
        : t('unloggedStatus');

  return (
    <section
      aria-label={t('monthTab')}
      className="rounded-2xl border border-white/[0.08] bg-[var(--hf-surface)] p-6 lg:col-span-7"
    >
      {/* Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-sm font-semibold text-[#F4F5F7]">
            {viewMode === 'month' ? monthLabel : t('last14Days')}
          </h2>
          <p className="mt-0.5 text-xs text-[#9BA3B0]">
            {viewMode === 'month' ? (
              <>
                <span className="font-mono tabular-nums text-emerald-300">
                  {monthStats.clean} {t('cleanCountSuffix')}
                </span>
                {' · '}
                <span className="font-mono tabular-nums text-red-300">
                  {monthStats.slips}{' '}
                  {monthStats.slips === 1 ? t('slipSingular') : t('slipPlural')}
                </span>
              </>
            ) : (
              t('twoWeekStripDesc')
            )}
          </p>
        </div>

        <div className="flex items-center gap-2">
          {viewMode === 'month' && (
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setMonthOffset((m) => m - 1)}
                aria-label={t('previousMonth')}
                className="flex min-h-[34px] min-w-[34px] items-center justify-center rounded-lg border border-white/[0.08] bg-[var(--hf-surface-inset)] text-[#9BA3B0] transition-colors hover:text-[#F4F5F7]"
              >
                <ChevronLeft className="size-4 rtl:rotate-180" />
              </button>
              <button
                type="button"
                onClick={() => setMonthOffset((m) => Math.min(0, m + 1))}
                disabled={monthOffset >= 0}
                aria-label={t('nextMonth')}
                className="flex min-h-[34px] min-w-[34px] items-center justify-center rounded-lg border border-white/[0.08] bg-[var(--hf-surface-inset)] text-[#9BA3B0] transition-colors hover:text-[#F4F5F7] disabled:opacity-35"
              >
                <ChevronRight className="size-4 rtl:rotate-180" />
              </button>
            </div>
          )}

          <div
            role="tablist"
            aria-label={t('monthTab')}
            className="flex items-center gap-1 rounded-xl border border-white/[0.08] bg-[var(--hf-bg)] p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'month'}
              onClick={() => setViewMode('month')}
              className={`min-h-[30px] rounded-lg px-2.5 text-xs font-medium whitespace-nowrap transition-colors ${
                viewMode === 'month'
                  ? 'bg-[var(--hf-surface-active)] text-[#F4F5F7]'
                  : 'text-[#9BA3B0] hover:text-[#F4F5F7]'
              }`}
            >
              {t('monthTab')}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === '14days'}
              onClick={() => setViewMode('14days')}
              className={`min-h-[30px] rounded-lg px-2.5 text-xs font-medium whitespace-nowrap transition-colors ${
                viewMode === '14days'
                  ? 'bg-[var(--hf-surface-active)] text-[#F4F5F7]'
                  : 'text-[#9BA3B0] hover:text-[#F4F5F7]'
              }`}
            >
              {t('fourteenDaysTab')}
            </button>
          </div>
        </div>
      </div>

      {/* Calendar Body */}
      {viewMode === 'month' ? (
        <div className="mt-5">
          <div className="grid grid-cols-7 gap-1.5 text-center">
            {weekdayHeaders.map((wd, idx) => (
              <div
                key={`${wd}-${idx}`}
                className="pb-1.5 text-[11px] font-medium text-[#9BA3B0]"
              >
                {wd}
              </div>
            ))}

            {calendarCells.map((cell, idx) => {
              if (!cell) {
                return <div key={`empty-${idx}`} className="h-11" />;
              }

              const isSelected = cell.key === selectedKey;
              let colorStyle =
                'border-white/[0.06] bg-[var(--hf-surface-inset)] text-[#9BA3B0] hover:border-white/[0.15]';

              if (cell.status === 'clean') {
                colorStyle =
                  'border-emerald-500/45 bg-emerald-500/18 text-emerald-200 hover:bg-emerald-500/25';
              } else if (cell.status === 'slip') {
                colorStyle =
                  'border-red-500/45 bg-red-500/18 text-red-200 hover:bg-red-500/25';
              }

              return (
                <button
                  key={cell.key}
                  type="button"
                  disabled={cell.isFuture}
                  onClick={() => setSelectedKey(cell.key)}
                  aria-label={`${cell.key}, ${
                    cell.status === 'clean'
                      ? t('cleanStatus')
                      : cell.status === 'slip'
                        ? t('slipStatus')
                        : t('unloggedStatus')
                  }`}
                  className={`relative flex h-11 flex-col items-center justify-center rounded-xl border transition-colors ${colorStyle} ${
                    cell.isToday ? 'ring-1 ring-[#E07A2F]' : ''
                  } ${
                    isSelected && !cell.isToday
                      ? 'ring-1 ring-white/40'
                      : ''
                  } disabled:cursor-default disabled:opacity-30`}
                >
                  <span className="font-mono text-xs font-medium tabular-nums">
                    {cell.dayNum}
                  </span>
                  {cell.status === 'clean' && (
                    <Check
                      aria-hidden="true"
                      className="mt-0.5 size-2.5 text-emerald-400"
                    />
                  )}
                  {cell.status === 'slip' && (
                    <X
                      aria-hidden="true"
                      className="mt-0.5 size-2.5 text-red-400"
                    />
                  )}
                  {Boolean(dailyCheckIns?.[cell.key]) && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-1 end-1.5 h-1 w-2 rounded-sm bg-[#E07A2F]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="mt-5 grid grid-cols-7 gap-2 sm:grid-cols-14">
          {last14Days.map((day) => {
            const statusLabel =
              day.status === 'clean'
                ? t('cleanStatus')
                : day.status === 'slip'
                  ? t('slipStatus')
                  : t('unloggedStatus');

            return (
              <button
                key={day.key}
                type="button"
                onClick={() => setSelectedKey(day.key)}
                title={`${day.key} · ${statusLabel}`}
                className={`flex flex-col items-center gap-1.5 rounded-xl border py-2.5 transition-colors ${
                  day.status === 'clean'
                    ? 'border-emerald-500/40 bg-emerald-500/15'
                    : day.status === 'slip'
                      ? 'border-red-500/40 bg-red-500/15'
                      : 'border-white/[0.06] bg-[var(--hf-surface-inset)]'
                } ${day.isToday ? 'ring-1 ring-[#E07A2F]' : ''}`}
              >
                <span className="text-[10px] text-[#9BA3B0]">
                  {day.weekday.slice(0, 3)}
                </span>
                <span
                  className={`size-2.5 rounded-full ${
                    day.status === 'clean'
                      ? 'bg-emerald-400'
                      : day.status === 'slip'
                        ? 'bg-red-400'
                        : 'bg-white/15'
                  }`}
                />
                <span className="font-mono text-[11px] text-[#D0D5DD] tabular-nums">
                  {day.dayNum}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* Legend & Selected Day Detail */}
      <div className="mt-5 space-y-3 border-t border-white/[0.06] pt-4 text-xs text-[#9BA3B0]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-4">
            <span className="flex items-center gap-1.5">
              <span className="size-2.5 rounded-sm border border-emerald-500/50 bg-emerald-500/25" />
              {t('cleanStatus')}
            </span>
            <span className="flex items-center gap-1.5">
              <span className="size-2.5 rounded-sm border border-red-500/50 bg-red-500/25" />
              {t('slipStatus')}
            </span>
            <span className="flex items-center gap-1.5">
              <span className="size-2.5 rounded-sm border border-white/15 bg-[var(--hf-surface-inset)]" />
              {t('unloggedStatus')}
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-1 w-2.5 rounded-sm bg-[#E07A2F]" />
              {t('checkInNoteLegend')}
            </span>
          </div>

          <span className="font-mono text-xs tabular-nums">
            {selectedKey} ·{' '}
            <span
              className={
                selectedStatus === 'clean'
                  ? 'text-emerald-300'
                  : selectedStatus === 'slip'
                    ? 'text-red-300'
                    : 'text-[#9BA3B0]'
              }
            >
              {selectedStatusLabel}
            </span>
          </span>
        </div>

        {selectedNote && (
          <p className="font-display rounded-xl border border-white/[0.06] bg-[var(--hf-surface-inset)] px-3.5 py-2.5 text-xs leading-relaxed text-[#D0D5DD] italic">
            “{selectedNote}”
          </p>
        )}
      </div>
    </section>
  );
}
