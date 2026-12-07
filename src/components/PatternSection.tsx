import { useMemo } from 'react';
import { Calendar, Clock, ShieldAlert, TrendingUp } from 'lucide-react';
import {
  Area,
  Bar,
  CartesianGrid,
  ComposedChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useLanguage } from '../contexts/LanguageContext';
import { analyzePatterns, formatDateKey } from '../lib/storage';
import { HoldfirmData } from '../types/holdfirm';

interface PatternSectionProps {
  data: HoldfirmData;
}

interface WeeklyTrendPoint {
  weekStartKey: string;
  label: string;
  rangeLabel: string;
  clean: number;
  slips: number;
}

interface WeeklyTooltipProps {
  active?: boolean;
  payload?: ReadonlyArray<{ payload?: WeeklyTrendPoint }>;
  cleanLabel: string;
  slipLabel: string;
}

function WeeklyTrendTooltip({
  active,
  payload,
  cleanLabel,
  slipLabel,
}: WeeklyTooltipProps) {
  if (!active || !payload || payload.length === 0) return null;
  const point = payload[0]?.payload;
  if (!point) return null;

  return (
    <div className="rounded-xl border border-white/[0.12] bg-[var(--hf-surface-elevated)] px-3.5 py-2.5 text-xs shadow-xl">
      <p className="font-medium text-[#F4F5F7]">{point.rangeLabel}</p>
      <div className="mt-2 space-y-1">
        <p className="flex items-center justify-between gap-4 text-emerald-300">
          <span className="flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-emerald-400" />
            {cleanLabel}
          </span>
          <span className="font-mono font-semibold tabular-nums">
            {point.clean}
          </span>
        </p>
        <p className="flex items-center justify-between gap-4 text-red-300">
          <span className="flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-red-400" />
            {slipLabel}
          </span>
          <span className="font-mono font-semibold tabular-nums">
            {point.slips}
          </span>
        </p>
      </div>
    </div>
  );
}

export function PatternSection({ data }: PatternSectionProps) {
  const { language, meta, t } = useLanguage();
  const analysis = useMemo(
    () => analyzePatterns(data, { lang: language, locale: meta.locale }),
    [data, language, meta.locale]
  );
  const today = new Date();
  const todayKey = formatDateKey(today);

  const weekdayShort = useMemo(() => {
    const fmt = new Intl.DateTimeFormat(meta.locale, { weekday: 'short' });
    return Array.from({ length: 7 }, (_, idx) =>
      fmt.format(new Date(2024, 0, 7 + idx))
    );
  }, [meta.locale]);

  const weeklyTrend = useMemo<WeeklyTrendPoint[]>(() => {
    const dateFmt = new Intl.DateTimeFormat(meta.locale, {
      month: 'short',
      day: 'numeric',
    });
    const currentWeekStart = new Date(
      today.getFullYear(),
      today.getMonth(),
      today.getDate() - today.getDay()
    );

    return Array.from({ length: 8 }, (_, idx) => {
      const weeksAgo = 7 - idx;
      const weekStart = new Date(currentWeekStart);
      weekStart.setDate(currentWeekStart.getDate() - weeksAgo * 7);

      const weekEnd = new Date(weekStart);
      weekEnd.setDate(weekStart.getDate() + 6);
      const effectiveEnd = weekEnd > today ? today : weekEnd;

      let clean = 0;
      let logSlips = 0;

      const cursor = new Date(weekStart);
      while (cursor <= effectiveEnd) {
        const key = formatDateKey(cursor);
        const status = data.log[key];
        if (status === 'clean') clean += 1;
        if (status === 'slip') logSlips += 1;
        cursor.setDate(cursor.getDate() + 1);
      }

      const startMs = weekStart.getTime();
      const endMs = new Date(
        effectiveEnd.getFullYear(),
        effectiveEnd.getMonth(),
        effectiveEnd.getDate(),
        23,
        59,
        59,
        999
      ).getTime();
      const timestampSlips = (data.slipTimes ?? []).filter(
        (ts) => ts >= startMs && ts <= endMs
      ).length;

      return {
        weekStartKey: formatDateKey(weekStart),
        label: dateFmt.format(weekStart),
        rangeLabel: `${dateFmt.format(weekStart)} – ${dateFmt.format(effectiveEnd)}`,
        clean,
        slips: Math.max(logSlips, timestampSlips),
      };
    });
  }, [data.log, data.slipTimes, todayKey, meta.locale]);

  const hasAnyTrendLogs = weeklyTrend.some((w) => w.clean > 0 || w.slips > 0);
  const currentWeekStats = weeklyTrend[weeklyTrend.length - 1] ?? {
    clean: 0,
    slips: 0,
  };

  const last30Days = useMemo(() => {
    return Array.from({ length: 30 }, (_, idx) => {
      const d = new Date(today);
      d.setDate(d.getDate() - (29 - idx));
      const key = formatDateKey(d);
      return {
        key,
        label: d.toLocaleDateString(meta.locale, {
          month: 'short',
          day: 'numeric',
        }),
        dayNum: d.getDate(),
        status: data.log[key],
      };
    });
  }, [data.log, todayKey, meta.locale]);

  const maxWeekday = Math.max(1, ...analysis.weekdayCounts);
  const maxWindow = Math.max(
    1,
    ...analysis.windowCounts.map((w) => w.count)
  );

  return (
    <div className="space-y-6">
      <div className="border-b border-white/[0.06] pb-4">
        <h1 className="font-display text-2xl font-medium tracking-tight text-[#F4F5F7]">
          {t('patternsTitle')}
        </h1>
        <p className="mt-1 text-xs text-[#9BA3B0]">
          {t('patternsSubtitleLogged', {
            clean: analysis.cleanDaysLogged,
            slips: analysis.totalSlips,
          })}
        </p>
      </div>

      {/* Insight Summary Banner */}
      <section className="rounded-2xl border border-white/[0.08] bg-[var(--hf-surface)] p-6">
        <div className="flex items-start gap-3.5">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-[var(--hf-surface-elevated)]">
            <ShieldAlert className="size-4 text-[#E07A2F]" />
          </div>
          <div>
            <h2 className="text-base font-semibold text-[#F4F5F7]">
              {analysis.headline}
            </h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#9BA3B0]">
              {analysis.guidance}
            </p>
          </div>
        </div>
      </section>

      {/* Weekly Clean vs Slip Trend Graph (Recharts) */}
      <section className="rounded-2xl border border-white/[0.08] bg-[var(--hf-surface)] p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <TrendingUp className="size-4 text-[#E07A2F]" />
              <h2 className="text-sm font-semibold text-[#F4F5F7]">
                {t('weeklyTrendTitle')}
              </h2>
            </div>
            <p className="mt-1 text-xs text-[#9BA3B0]">
              {t('weeklyTrendSubtitle')}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs text-[#9BA3B0]">
            <span className="font-mono text-[11px] text-[#D0D5DD] tabular-nums">
              {t('thisWeekSummary', {
                clean: currentWeekStats.clean,
                slips: currentWeekStats.slips,
                slipWord:
                  currentWeekStats.slips === 1
                    ? t('slipSingular')
                    : t('slipPlural'),
              })}
            </span>
            <span className="flex items-center gap-1.5">
              <span className="size-2 rounded-full bg-emerald-400" />
              {t('cleanStatus')}
            </span>
            <span className="flex items-center gap-1.5">
              <span className="size-2 rounded-full bg-red-400" />
              {t('slipStatus')}
            </span>
          </div>
        </div>

        <div className="mt-5 h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart
              data={weeklyTrend}
              margin={
                meta.dir === 'rtl'
                  ? { top: 10, right: -16, left: 8, bottom: 0 }
                  : { top: 10, right: 8, left: -16, bottom: 0 }
              }
            >
              <defs>
                <linearGradient id="cleanTrendFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#34D399" stopOpacity={0.35} />
                  <stop offset="95%" stopColor="#34D399" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid
                stroke="rgba(255,255,255,0.06)"
                strokeDasharray="3 3"
                vertical={false}
              />
              <XAxis
                dataKey="label"
                reversed={meta.dir === 'rtl'}
                tick={{ fill: '#9BA3B0', fontSize: 11 }}
                axisLine={{ stroke: 'rgba(255,255,255,0.08)' }}
                tickLine={false}
              />
              <YAxis
                orientation={meta.dir === 'rtl' ? 'right' : 'left'}
                allowDecimals={false}
                domain={[0, (dataMax: number) => Math.max(7, dataMax)]}
                tick={{ fill: '#9BA3B0', fontSize: 11 }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                cursor={{ fill: 'rgba(255,255,255,0.04)' }}
                content={
                  <WeeklyTrendTooltip
                    cleanLabel={t('cleanStatus')}
                    slipLabel={t('slipStatus')}
                  />
                }
              />
              <Area
                type="monotone"
                dataKey="clean"
                name={t('cleanStatus')}
                stroke="#34D399"
                strokeWidth={2.25}
                fill="url(#cleanTrendFill)"
                dot={{ r: 3.5, fill: '#34D399', strokeWidth: 0 }}
                activeDot={{ r: 5, fill: '#34D399', stroke: '#070A12', strokeWidth: 2 }}
              />
              <Bar
                dataKey="slips"
                name={t('slipStatus')}
                fill="#F87171"
                maxBarSize={18}
                radius={[4, 4, 0, 0]}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>

        {!hasAnyTrendLogs && (
          <p className="mt-3 text-center text-xs text-[#9BA3B0]">
            {t('noTrendLogsYet')}
          </p>
        )}
      </section>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Day of Week Breakdown */}
        <section className="rounded-2xl border border-white/[0.08] bg-[var(--hf-surface)] p-6">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Calendar className="size-4 text-[#E07A2F]" />
              <h2 className="text-sm font-semibold text-[#F4F5F7]">
                {t('slipsByWeekday')}
              </h2>
            </div>
            <span className="text-xs text-[#9BA3B0]">
              {analysis.peakWeekday
                ? t('peakPrefix', { day: analysis.peakWeekday })
                : t('noPatternYet')}
            </span>
          </div>

          <div className="mt-6 grid grid-cols-7 items-end gap-3 h-36">
            {weekdayShort.map((day, idx) => {
              const count = analysis.weekdayCounts[idx] ?? 0;
              const heightPct =
                count === 0
                  ? 6
                  : Math.max(16, Math.round((count / maxWeekday) * 100));
              return (
                <div
                  key={`${day}-${idx}`}
                  className="flex h-full flex-col items-center justify-end gap-2"
                >
                  <span className="font-mono text-xs text-[#9BA3B0] tabular-nums">
                    {count}
                  </span>
                  <div className="flex w-full flex-1 items-end">
                    <div
                      style={{ height: `${heightPct}%` }}
                      className={`w-full rounded-md transition-all ${
                        count > 0 ? 'bg-[#E07A2F]' : 'bg-white/[0.07]'
                      }`}
                    />
                  </div>
                  <span className="text-xs text-[#9BA3B0]">{day}</span>
                </div>
              );
            })}
          </div>
        </section>

        {/* Time of Day Breakdown */}
        <section className="rounded-2xl border border-white/[0.08] bg-[var(--hf-surface)] p-6">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Clock className="size-4 text-[#E07A2F]" />
              <h2 className="text-sm font-semibold text-[#F4F5F7]">
                {t('highRiskHours')}
              </h2>
            </div>
            <span className="text-xs text-[#9BA3B0]">
              {analysis.peakWindow ?? t('noTimestampsYet')}
            </span>
          </div>

          <div className="mt-5 space-y-4">
            {analysis.windowCounts.map((win) => {
              const pct =
                win.count === 0
                  ? 0
                  : Math.max(8, Math.round((win.count / maxWindow) * 100));
              return (
                <div key={win.label} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-[#F4F5F7]">
                      {win.label}{' '}
                      <span className="font-normal text-[#9BA3B0]">
                        · {win.range}
                      </span>
                    </span>
                    <span className="font-mono text-[#D0D5DD] tabular-nums">
                      {win.count}{' '}
                      {win.count === 1 ? t('slipSingular') : t('slipPlural')}
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-white/[0.06]">
                    <div
                      style={{ width: `${pct}%` }}
                      className="h-full rounded-full bg-[#E07A2F] transition-all"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* 30-Day Ledger */}
      <section className="rounded-2xl border border-white/[0.08] bg-[var(--hf-surface)] p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-sm font-semibold text-[#F4F5F7]">
            {t('thirtyDayLedger')}
          </h2>
          <div className="flex items-center gap-4 text-xs text-[#9BA3B0]">
            <span className="flex items-center gap-1.5">
              <span className="size-2 rounded-full bg-emerald-400" />
              {t('cleanStatus')}
            </span>
            <span className="flex items-center gap-1.5">
              <span className="size-2 rounded-full bg-red-400" />
              {t('slipStatus')}
            </span>
            <span className="flex items-center gap-1.5">
              <span className="size-2 rounded-full bg-white/15" />
              {t('unloggedStatus')}
            </span>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-5 gap-2 sm:grid-cols-10">
          {last30Days.map((day) => {
            const statusText =
              day.status === 'clean'
                ? t('cleanStatus')
                : day.status === 'slip'
                  ? t('slipStatus')
                  : t('unloggedStatus');
            return (
              <div
                key={day.key}
                className={`flex flex-col justify-between rounded-xl border p-2.5 ${
                  day.status === 'clean'
                    ? 'border-emerald-500/25 bg-emerald-500/[0.07]'
                    : day.status === 'slip'
                      ? 'border-red-500/25 bg-red-500/[0.07]'
                      : 'border-white/[0.05] bg-[var(--hf-surface-inset)]'
                }`}
              >
                <span className="font-mono text-[11px] text-[#9BA3B0] tabular-nums">
                  {day.label}
                </span>
                <span
                  className={`mt-2 text-xs font-medium ${
                    day.status === 'clean'
                      ? 'text-emerald-300'
                      : day.status === 'slip'
                        ? 'text-red-300'
                        : 'text-[#6B7280]'
                  }`}
                >
                  {statusText}
                </span>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
