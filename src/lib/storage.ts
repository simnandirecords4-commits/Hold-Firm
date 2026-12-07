import { SCRIPTURES } from '../data/scriptures';
import { getLanguageMeta, LanguageCode, translate } from '../i18n';
import {
  getLocalizedReflections,
  getLocalizedScriptures,
} from '../i18n/contentTranslations';
import {
  HoldfirmData,
  PatternInsight,
  ScriptureVerse,
  ThemePalette,
} from '../types/holdfirm';

const DATA_KEY = 'holdfirm:data:v1';
const LOCKDOWN_KEY = 'holdfirm:lockdownEnd:v1';
const CHIME_KEY = 'holdfirm:chime:v1';
const ANCHOR_VERSE_KEY = 'holdfirm:anchorVerse:v1';
const DAILY_INTENTION_KEY = 'holdfirm:dailyIntention:v1';
const THEME_PALETTE_KEY = 'holdfirm:palette:v1';
const ACKNOWLEDGED_MILESTONES_KEY = 'holdfirm:acknowledgedMilestones:v1';
const DAILY_ENCOURAGEMENT_KEY = 'holdfirm:dailyEncouragement:v1';

export function formatDateKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function parseDateKey(key: string): Date {
  const [y = 1970, m = 1, d = 1] = key.split('-').map(Number);
  return new Date(y, m - 1, d);
}

export function daysBetween(startKey: string, endDate: Date): number {
  const start = parseDateKey(startKey);
  const startMidnight = new Date(
    start.getFullYear(),
    start.getMonth(),
    start.getDate()
  ).getTime();
  const endMidnight = new Date(
    endDate.getFullYear(),
    endDate.getMonth(),
    endDate.getDate()
  ).getTime();
  const diffDays = Math.floor((endMidnight - startMidnight) / 86_400_000);
  return Math.max(1, diffDays + 1);
}

export function createInitialData(now = new Date()): HoldfirmData {
  return {
    streakStart: formatDateKey(now),
    streakStartedAt: now.getTime(),
    bestStreak: 1,
    bankedCleanDays: 0,
    slips: 0,
    log: {},
    slipTimes: [],
    dailyCheckIns: {},
  };
}

export function loadHoldfirmData(): HoldfirmData {
  try {
    const raw = localStorage.getItem(DATA_KEY);
    if (!raw) return createInitialData();
    const parsed = JSON.parse(raw) as Partial<HoldfirmData>;
    if (
      typeof parsed.streakStart !== 'string' ||
      typeof parsed.bestStreak !== 'number' ||
      typeof parsed.bankedCleanDays !== 'number' ||
      typeof parsed.slips !== 'number' ||
      typeof parsed.log !== 'object' ||
      parsed.log === null
    ) {
      return createInitialData();
    }
    const cleanCheckIns: Record<string, string> = {};
    if (
      parsed.dailyCheckIns &&
      typeof parsed.dailyCheckIns === 'object' &&
      !Array.isArray(parsed.dailyCheckIns)
    ) {
      for (const [k, v] of Object.entries(parsed.dailyCheckIns)) {
        if (/^\d{4}-\d{2}-\d{2}$/.test(k) && typeof v === 'string') {
          const trimmed = v.trim().slice(0, 280);
          if (trimmed) cleanCheckIns[k] = trimmed;
        }
      }
    }
    return {
      streakStart: parsed.streakStart,
      streakStartedAt:
        typeof parsed.streakStartedAt === 'number' &&
        Number.isFinite(parsed.streakStartedAt) &&
        parsed.streakStartedAt > 0
          ? parsed.streakStartedAt
          : undefined,
      bestStreak: Math.max(1, parsed.bestStreak),
      bankedCleanDays: Math.max(0, parsed.bankedCleanDays),
      slips: Math.max(0, parsed.slips),
      log: parsed.log,
      slipTimes: Array.isArray(parsed.slipTimes)
        ? parsed.slipTimes.filter((t): t is number => typeof t === 'number')
        : [],
      dailyCheckIns: cleanCheckIns,
    };
  } catch {
    return createInitialData();
  }
}

export function saveHoldfirmData(data: HoldfirmData): void {
  try {
    localStorage.setItem(DATA_KEY, JSON.stringify(data));
  } catch {
    // Ignore quota errors cleanly
  }
}

export function getCurrentStreak(data: HoldfirmData, now = new Date()): number {
  return daysBetween(data.streakStart, now);
}

export function getStreakOriginTimestamp(data: HoldfirmData): number {
  if (
    typeof data.streakStartedAt === 'number' &&
    Number.isFinite(data.streakStartedAt) &&
    data.streakStartedAt > 0
  ) {
    return data.streakStartedAt;
  }

  const startMidnight = parseDateKey(data.streakStart).getTime();
  const slipsAfterStart = (data.slipTimes ?? []).filter(
    (ts) => Number.isFinite(ts) && ts >= startMidnight
  );
  if (slipsAfterStart.length > 0) {
    return Math.max(...slipsAfterStart);
  }
  return startMidnight;
}

export function getStreakElapsed(
  data: HoldfirmData,
  now = new Date()
): {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalSeconds: number;
} {
  const origin = getStreakOriginTimestamp(data);
  const totalSeconds = Math.max(0, Math.floor((now.getTime() - origin) / 1000));
  const hours = Math.floor((totalSeconds % 86_400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return {
    days: getCurrentStreak(data, now),
    hours,
    minutes,
    seconds,
    totalSeconds,
  };
}

export function getTotalCleanDays(data: HoldfirmData, now = new Date()): number {
  return data.bankedCleanDays + getCurrentStreak(data, now);
}

export function recordCleanDay(
  data: HoldfirmData,
  now = new Date()
): HoldfirmData {
  const key = formatDateKey(now);
  const current = getCurrentStreak(data, now);
  return {
    ...data,
    bestStreak: Math.max(data.bestStreak, current),
    log: {
      ...data.log,
      [key]: 'clean',
    },
  };
}

export function recordSlip(
  data: HoldfirmData,
  now = new Date(),
  checkInNote?: string
): HoldfirmData {
  const current = getCurrentStreak(data, now);
  const todayKey = formatDateKey(now);
  const trimmedNote = checkInNote?.trim().slice(0, 280) ?? '';
  const nextCheckIns = { ...(data.dailyCheckIns ?? {}) };
  if (trimmedNote) {
    nextCheckIns[todayKey] = trimmedNote;
  }
  return {
    ...data,
    streakStart: todayKey,
    streakStartedAt: now.getTime(),
    bestStreak: Math.max(data.bestStreak, current),
    bankedCleanDays: data.bankedCleanDays + Math.max(0, current - 1),
    slips: data.slips + 1,
    log: {
      ...data.log,
      [todayKey]: 'slip',
    },
    slipTimes: [...(data.slipTimes ?? []), now.getTime()],
    dailyCheckIns: nextCheckIns,
  };
}

export function saveDailyCheckIn(
  data: HoldfirmData,
  note: string,
  now = new Date()
): HoldfirmData {
  const todayKey = formatDateKey(now);
  const trimmed = note.trim().slice(0, 280);
  const nextCheckIns = { ...(data.dailyCheckIns ?? {}) };
  if (trimmed) {
    nextCheckIns[todayKey] = trimmed;
  } else {
    delete nextCheckIns[todayKey];
  }
  return {
    ...data,
    dailyCheckIns: nextCheckIns,
  };
}

export function mergeHoldfirmBackup(
  current: HoldfirmData,
  incoming: HoldfirmData,
  now = new Date()
): HoldfirmData {
  const mergedLog = { ...current.log, ...incoming.log };
  for (const [dateKey, status] of Object.entries(incoming.log)) {
    if (status === 'slip') {
      mergedLog[dateKey] = 'slip';
    }
  }
  const earlierStart =
    current.streakStart < incoming.streakStart
      ? current.streakStart
      : incoming.streakStart;

  const slipDates = Object.keys(mergedLog)
    .filter((k) => mergedLog[k] === 'slip')
    .sort();
  const latestSlipDate = slipDates[slipDates.length - 1] ?? '';
  const effectiveStart =
    latestSlipDate > earlierStart ? latestSlipDate : earlierStart;

  const mergedSlipTimes = Array.from(
    new Set([...(current.slipTimes ?? []), ...(incoming.slipTimes ?? [])])
  ).sort((a, b) => a - b);

  const mergedCheckIns: Record<string, string> = {
    ...(current.dailyCheckIns ?? {}),
    ...(incoming.dailyCheckIns ?? {}),
  };

  const mergedOriginCandidates = [
    current.streakStartedAt,
    incoming.streakStartedAt,
  ].filter((t): t is number => typeof t === 'number' && Number.isFinite(t) && t > 0);
  const latestMergedSlip =
    mergedSlipTimes.length > 0
      ? mergedSlipTimes[mergedSlipTimes.length - 1]
      : undefined;
  const effectiveStartMidnight = parseDateKey(effectiveStart).getTime();
  const mergedStartedAt =
    latestMergedSlip && latestMergedSlip >= effectiveStartMidnight
      ? latestMergedSlip
      : mergedOriginCandidates.length > 0
        ? Math.min(...mergedOriginCandidates)
        : undefined;

  return {
    streakStart: effectiveStart,
    streakStartedAt: mergedStartedAt,
    bestStreak: Math.max(
      current.bestStreak,
      incoming.bestStreak,
      daysBetween(effectiveStart, now)
    ),
    bankedCleanDays: Math.max(
      current.bankedCleanDays,
      incoming.bankedCleanDays
    ),
    slips: Math.max(current.slips, incoming.slips),
    log: mergedLog,
    slipTimes: mergedSlipTimes,
    dailyCheckIns: mergedCheckIns,
  };
}

export function validateImportedData(raw: unknown): HoldfirmData | null {
  if (!raw || typeof raw !== 'object') return null;
  const candidate = raw as Record<string, unknown>;
  if (
    typeof candidate.streakStart !== 'string' ||
    !/^\d{4}-\d{2}-\d{2}$/.test(candidate.streakStart) ||
    typeof candidate.bestStreak !== 'number' ||
    typeof candidate.bankedCleanDays !== 'number' ||
    typeof candidate.slips !== 'number' ||
    typeof candidate.log !== 'object' ||
    candidate.log === null
  ) {
    return null;
  }

  const cleanLog: Record<string, 'clean' | 'slip'> = {};
  for (const [k, v] of Object.entries(
    candidate.log as Record<string, unknown>
  )) {
    if (/^\d{4}-\d{2}-\d{2}$/.test(k) && (v === 'clean' || v === 'slip')) {
      cleanLog[k] = v;
    }
  }

  const slipTimes = Array.isArray(candidate.slipTimes)
    ? candidate.slipTimes.filter((t): t is number => typeof t === 'number')
    : [];

  const cleanCheckIns: Record<string, string> = {};
  if (
    candidate.dailyCheckIns &&
    typeof candidate.dailyCheckIns === 'object' &&
    !Array.isArray(candidate.dailyCheckIns)
  ) {
    for (const [k, v] of Object.entries(
      candidate.dailyCheckIns as Record<string, unknown>
    )) {
      if (/^\d{4}-\d{2}-\d{2}$/.test(k) && typeof v === 'string') {
        const trimmed = v.trim().slice(0, 280);
        if (trimmed) cleanCheckIns[k] = trimmed;
      }
    }
  }

  return {
    streakStart: candidate.streakStart,
    streakStartedAt:
      typeof candidate.streakStartedAt === 'number' &&
      Number.isFinite(candidate.streakStartedAt) &&
      candidate.streakStartedAt > 0
        ? candidate.streakStartedAt
        : undefined,
    bestStreak: Math.max(1, Math.floor(candidate.bestStreak)),
    bankedCleanDays: Math.max(0, Math.floor(candidate.bankedCleanDays)),
    slips: Math.max(0, Math.floor(candidate.slips)),
    log: cleanLog,
    slipTimes,
    dailyCheckIns: cleanCheckIns,
  };
}

export function loadLockdownEnd(): number | null {
  try {
    const raw = localStorage.getItem(LOCKDOWN_KEY);
    if (!raw) return null;
    const end = Number(raw);
    if (!Number.isFinite(end) || end <= Date.now()) {
      localStorage.removeItem(LOCKDOWN_KEY);
      return null;
    }
    return end;
  } catch {
    return null;
  }
}

export function saveLockdownEnd(endTimestamp: number | null): void {
  try {
    if (endTimestamp === null) {
      localStorage.removeItem(LOCKDOWN_KEY);
    } else {
      localStorage.setItem(LOCKDOWN_KEY, String(endTimestamp));
    }
  } catch {
    // Ignore storage errors
  }
}

export function loadChimeEnabled(): boolean {
  try {
    const raw = localStorage.getItem(CHIME_KEY);
    return raw === null ? true : raw === 'true';
  } catch {
    return true;
  }
}

export function saveChimeEnabled(enabled: boolean): void {
  try {
    localStorage.setItem(CHIME_KEY, String(enabled));
  } catch {
    // Ignore
  }
}

export function loadAnchorVerseId(): string {
  try {
    return localStorage.getItem(ANCHOR_VERSE_KEY) ?? SCRIPTURES[0].id;
  } catch {
    return SCRIPTURES[0].id;
  }
}

export function saveAnchorVerseId(id: string): void {
  try {
    localStorage.setItem(ANCHOR_VERSE_KEY, id);
  } catch {
    // Ignore
  }
}

export interface DailyIntentionState {
  dateKey: string;
  goal: string;
  completed: boolean;
}

export function loadDailyIntention(dateKey: string): DailyIntentionState {
  try {
    const raw = localStorage.getItem(DAILY_INTENTION_KEY);
    if (!raw) return { dateKey, goal: '', completed: false };
    const parsed = JSON.parse(raw) as Partial<DailyIntentionState>;
    if (parsed.dateKey !== dateKey || typeof parsed.goal !== 'string') {
      return { dateKey, goal: '', completed: false };
    }
    return {
      dateKey,
      goal: parsed.goal,
      completed: Boolean(parsed.completed),
    };
  } catch {
    return { dateKey, goal: '', completed: false };
  }
}

export function saveDailyIntention(state: DailyIntentionState): void {
  try {
    localStorage.setItem(DAILY_INTENTION_KEY, JSON.stringify(state));
  } catch {
    // Ignore
  }
}

export function loadThemePalette(): ThemePalette {
  try {
    const raw = localStorage.getItem(THEME_PALETTE_KEY);
    return raw === 'charcoal' ? 'charcoal' : 'midnight';
  } catch {
    return 'midnight';
  }
}

export function saveThemePalette(palette: ThemePalette): void {
  try {
    localStorage.setItem(THEME_PALETTE_KEY, palette);
  } catch {
    // Ignore
  }
}

export function loadAcknowledgedMilestones(): string[] {
  try {
    const raw = localStorage.getItem(ACKNOWLEDGED_MILESTONES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((id): id is string => typeof id === 'string')
      : [];
  } catch {
    return [];
  }
}

export function saveAcknowledgedMilestones(ids: string[]): void {
  try {
    localStorage.setItem(
      ACKNOWLEDGED_MILESTONES_KEY,
      JSON.stringify(Array.from(new Set(ids)))
    );
  } catch {
    // Ignore
  }
}

export function loadDailyEncouragementId(dateKey: string): string | null {
  try {
    const raw = localStorage.getItem(DAILY_ENCOURAGEMENT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { dateKey?: string; itemId?: string };
    if (parsed.dateKey !== dateKey || typeof parsed.itemId !== 'string') {
      return null;
    }
    return parsed.itemId;
  } catch {
    return null;
  }
}

export function saveDailyEncouragementId(
  dateKey: string,
  itemId: string | null
): void {
  try {
    if (!itemId) {
      localStorage.removeItem(DAILY_ENCOURAGEMENT_KEY);
      return;
    }
    localStorage.setItem(
      DAILY_ENCOURAGEMENT_KEY,
      JSON.stringify({ dateKey, itemId })
    );
  } catch {
    // Ignore
  }
}

export function getDailyReflection(
  now = new Date(),
  lang: LanguageCode = 'en'
): string {
  const reflections = getLocalizedReflections(lang);
  const dayOfYear = Math.floor(
    (now.getTime() - new Date(now.getFullYear(), 0, 0).getTime()) / 86_400_000
  );
  return reflections[dayOfYear % reflections.length];
}

export function getScriptureByOffset(
  offset: number,
  lang: LanguageCode = 'en'
): ScriptureVerse {
  const scriptures = getLocalizedScriptures(lang);
  return scriptures[((offset % scriptures.length) + scriptures.length) % scriptures.length];
}

function getLocalizedWeekdayNames(locale: string): string[] {
  try {
    const fmt = new Intl.DateTimeFormat(locale, { weekday: 'long' });
    return Array.from({ length: 7 }, (_, idx) =>
      fmt.format(new Date(2024, 0, 7 + idx))
    );
  } catch {
    return [
      'Sunday',
      'Monday',
      'Tuesday',
      'Wednesday',
      'Thursday',
      'Friday',
      'Saturday',
    ];
  }
}

const PEAK_DAY_WINDOW_TEMPLATES: Record<
  LanguageCode,
  {
    dayWindowHeadline: (day: string, win: string, range: string) => string;
    dayOnlyHeadline: (day: string) => string;
    dayOnlyGuidance: (day: string) => string;
  }
> = {
  en: {
    dayWindowHeadline: (day, win, range) =>
      `Most slips cluster on ${day} during ${win.toLowerCase()} hours (${range}).`,
    dayOnlyHeadline: (day) => `Your highest vulnerability appears on ${day}.`,
    dayOnlyGuidance: (day) =>
      `Schedule an automatic 30-minute lockdown or physical routine change on ${day} before unstructured time begins.`,
  },
  es: {
    dayWindowHeadline: (day, win, range) =>
      `La mayoría de las recaídas se concentran en ${day} durante el horario de ${win.toLowerCase()} (${range}).`,
    dayOnlyHeadline: (day) => `Tu mayor vulnerabilidad aparece en ${day}.`,
    dayOnlyGuidance: (day) =>
      `Programa un bloqueo automático de 30 minutos o un cambio físico de rutina en ${day} antes de que empiece el tiempo libre.`,
  },
  fr: {
    dayWindowHeadline: (day, win, range) =>
      `La plupart des rechutes surviennent le ${day} pendant la tranche « ${win} » (${range}).`,
    dayOnlyHeadline: (day) => `Votre plus grande vulnérabilité apparaît le ${day}.`,
    dayOnlyGuidance: (day) =>
      `Programmez un verrouillage automatique de 30 minutes ou un changement d’activité le ${day} avant les moments sans structure.`,
  },
  pt: {
    dayWindowHeadline: (day, win, range) =>
      `A maioria das recaídas se concentra em ${day}, no período de ${win.toLowerCase()} (${range}).`,
    dayOnlyHeadline: (day) => `Sua maior vulnerabilidade aparece em ${day}.`,
    dayOnlyGuidance: (day) =>
      `Agende um bloqueio automático de 30 minutos ou uma mudança de rotina física em ${day} antes do tempo livre começar.`,
  },
  de: {
    dayWindowHeadline: (day, win, range) =>
      `Die meisten Rückfälle häufen sich an ${day} in der Zeitspanne „${win}“ (${range}).`,
    dayOnlyHeadline: (day) => `Deine größte Verwundbarkeit zeigt sich am ${day}.`,
    dayOnlyGuidance: (day) =>
      `Plane am ${day} eine automatische 30-Minuten-Sperre oder einen bewussten Ortswechsel vor freier Zeit ein.`,
  },
  it: {
    dayWindowHeadline: (day, win, range) =>
      `La maggior parte delle cadute si concentra di ${day} nella fascia ${win.toLowerCase()} (${range}).`,
    dayOnlyHeadline: (day) => `La tua maggiore vulnerabilità emerge di ${day}.`,
    dayOnlyGuidance: (day) =>
      `Programma un blocco automatico di 30 minuti o un cambio di routine fisica di ${day} prima dei momenti liberi.`,
  },
  nl: {
    dayWindowHeadline: (day, win, range) =>
      `De meeste terugvallen concentreren zich op ${day} tijdens ${win.toLowerCase()} (${range}).`,
    dayOnlyHeadline: (day) => `Je hoogste kwetsbaarheid ligt op ${day}.`,
    dayOnlyGuidance: (day) =>
      `Plan op ${day} een automatische vergrendeling van 30 minuten of een fysieke routinewissel vóór vrije tijd.`,
  },
  pl: {
    dayWindowHeadline: (day, win, range) =>
      `Większość potknięć przypada na ${day} w przedziale ${win.toLowerCase()} (${range}).`,
    dayOnlyHeadline: (day) => `Największa podatność pojawia się w ${day}.`,
    dayOnlyGuidance: (day) =>
      `Zaplanuj automatyczną 30-minutową blokadę lub zmianę rutyny w ${day}, zanim zacznie się wolny czas.`,
  },
  ru: {
    dayWindowHeadline: (day, win, range) =>
      `Большинство срывов происходит в ${day} в период «${win}» (${range}).`,
    dayOnlyHeadline: (day) => `Наибольшая уязвимость проявляется в ${day}.`,
    dayOnlyGuidance: (day) =>
      `Запланируйте автоматическую 30-минутную блокировку или смену обстановки в ${day} до начала свободного времени.`,
  },
  tr: {
    dayWindowHeadline: (day, win, range) =>
      `Çoğu kayma ${day} günü ${win.toLowerCase()} saatlerinde (${range}) yoğunlaşıyor.`,
    dayOnlyHeadline: (day) => `En yüksek hassasiyetin ${day} günü görülüyor.`,
    dayOnlyGuidance: (day) =>
      `${day} günü boş vakit başlamadan önce otomatik 30 dakikalık kilit veya fiziksel rutin değişikliği planla.`,
  },
  ar: {
    dayWindowHeadline: (day, win, range) =>
      `تتركز معظم الزلّات في يوم ${day} خلال فترة ${win} (${range}).`,
    dayOnlyHeadline: (day) => `تظهر أعلى نقطة ضعف لديك في يوم ${day}.`,
    dayOnlyGuidance: (day) =>
      `رتّب قفلاً تلقائياً لمدة 30 دقيقة أو تغييراً بدنياً للروتين في يوم ${day} قبل بدء أوقات الفراغ.`,
  },
  hi: {
    dayWindowHeadline: (day, win, range) =>
      `अधिकांश फिसलन ${day} को ${win} समय (${range}) के दौरान होती हैं।`,
    dayOnlyHeadline: (day) => `आपकी सबसे अधिक संवेदनशीलता ${day} को दिखाई देती है।`,
    dayOnlyGuidance: (day) =>
      `खाली समय शुरू होने से पहले ${day} को 30 मिनट का स्वचालित लॉकडाउन या शारीरिक दिनचर्या में बदलाव तय करें।`,
  },
  zh: {
    dayWindowHeadline: (day, win, range) =>
      `多数失守集中在${day}的${win}时段（${range}）。`,
    dayOnlyHeadline: (day) => `你最脆弱的时段出现在${day}。`,
    dayOnlyGuidance: (day) =>
      `请在${day}自由独处时段开始前，预先设定30分钟锁定或户外活动切换。`,
  },
  ja: {
    dayWindowHeadline: (day, win, range) =>
      `再発の多くは${day}の「${win}」（${range}）に集中しています。`,
    dayOnlyHeadline: (day) => `最も無防備になりやすいのは${day}です。`,
    dayOnlyGuidance: (day) =>
      `予定のない時間帯が始まる前に、${day}に30分間の自動ロックダウンや行動切替を設定しましょう。`,
  },
  ko: {
    dayWindowHeadline: (day, win, range) =>
      `대부분의 실수는 ${day} ${win} 시간대(${range})에 집중됩니다.`,
    dayOnlyHeadline: (day) => `가장 취약한 시점이 ${day}에 나타납니다.`,
    dayOnlyGuidance: (day) =>
      `비어 있는 시간이 시작되기 전 ${day}에 30분 자동 잠금이나 신체 활동 전환을 미리 예약하세요.`,
  },
  id: {
    dayWindowHeadline: (day, win, range) =>
      `Sebagian besar kegagalan terkumpul pada hari ${day} saat ${win.toLowerCase()} (${range}).`,
    dayOnlyHeadline: (day) => `Kerentanan tertinggi Anda terlihat pada hari ${day}.`,
    dayOnlyGuidance: (day) =>
      `Jadwalkan penguncian otomatis 30 menit atau perubahan rutinitas fisik pada hari ${day} sebelum waktu luang dimulai.`,
  },
  vi: {
    dayWindowHeadline: (day, win, range) =>
      `Phần lớn lần vấp ngã tập trung vào ${day} trong khung ${win.toLowerCase()} (${range}).`,
    dayOnlyHeadline: (day) => `Thời điểm dễ tổn thương nhất của bạn là vào ${day}.`,
    dayOnlyGuidance: (day) =>
      `Hãy đặt khóa màn hình tự động 30 phút hoặc đổi hoạt động thể chất vào ${day} trước giờ rảnh.`,
  },
  af: {
    dayWindowHeadline: (day, win, range) =>
      `Die meeste terugvalle bondel op ${day} gedurende ${win.toLowerCase()} (${range}).`,
    dayOnlyHeadline: (day) => `Jou hoogste kwesbaarheid verskyn op ${day}.`,
    dayOnlyGuidance: (day) =>
      `Beplan ’n outomatiese 30-minute-afsluiting of fisieke roetineverandering op ${day} voor ongestruktureerde tyd begin.`,
  },
  zu: {
    dayWindowHeadline: (day, win, range) =>
      `Izikhathi eziningi zokuwa zenzeka ngo-${day} phakathi kwe-${win.toLowerCase()} (${range}).`,
    dayOnlyHeadline: (day) => `Ubuthakathaka bakho obukhulu buvela ngo-${day}.`,
    dayOnlyGuidance: (day) =>
      `Hlela ukuvala isikrini okuzenzakalelayo kwemizuzu engama-30 noma ushintshe umsebenzi womzimba ngo-${day} ngaphambi kwesikhathi samahhala.`,
  },
  sw: {
    dayWindowHeadline: (day, win, range) =>
      `Kuteleza kwingi hukusanyika siku ya ${day} wakati wa ${win.toLowerCase()} (${range}).`,
    dayOnlyHeadline: (day) => `Udhaifu wako mkuu huonekana siku ya ${day}.`,
    dayOnlyGuidance: (day) =>
      `Panga kifungio cha kiotomatiki cha dakika 30 au mabadiliko ya ratiba ya mwili siku ya ${day} kabla ya muda wa faragha kuanza.`,
  },
};

export function analyzePatterns(
  data: HoldfirmData,
  options?: { lang?: LanguageCode; locale?: string }
): PatternInsight {
  const lang = options?.lang ?? 'en';
  const locale = options?.locale ?? getLanguageMeta(lang).locale;
  const weekdayNames = getLocalizedWeekdayNames(locale);

  const weekdayCounts = Array.from({ length: 7 }, () => 0);
  const hourCounts = Array.from({ length: 24 }, () => 0);

  for (const [dateKey, status] of Object.entries(data.log)) {
    if (status === 'slip') {
      const day = parseDateKey(dateKey).getDay();
      weekdayCounts[day] = (weekdayCounts[day] ?? 0) + 1;
    }
  }

  for (const ts of data.slipTimes ?? []) {
    const hour = new Date(ts).getHours();
    hourCounts[hour] = (hourCounts[hour] ?? 0) + 1;
  }

  const windows = [
    {
      label: translate(lang, 'windowLateNight'),
      range: '10 PM – 3 AM',
      hours: [22, 23, 0, 1, 2],
      tip: translate(lang, 'windowLateNightTip'),
    },
    {
      label: translate(lang, 'windowEarlyMorning'),
      range: '4 AM – 9 AM',
      hours: [3, 4, 5, 6, 7, 8],
      tip: translate(lang, 'windowEarlyMorningTip'),
    },
    {
      label: translate(lang, 'windowMidday'),
      range: '10 AM – 4 PM',
      hours: [9, 10, 11, 12, 13, 14, 15],
      tip: translate(lang, 'windowMiddayTip'),
    },
    {
      label: translate(lang, 'windowEvening'),
      range: '5 PM – 9 PM',
      hours: [16, 17, 18, 19, 20, 21],
      tip: translate(lang, 'windowEveningTip'),
    },
  ];

  const windowCounts = windows.map((w) => ({
    label: w.label,
    range: w.range,
    count: w.hours.reduce((sum, h) => sum + (hourCounts[h] ?? 0), 0),
    tip: w.tip,
  }));

  const cleanDaysLogged = Object.values(data.log).filter(
    (s) => s === 'clean'
  ).length;

  const maxWeekdayCount = Math.max(...weekdayCounts);
  const peakWeekdayIdx =
    maxWeekdayCount > 0 ? weekdayCounts.indexOf(maxWeekdayCount) : -1;
  const peakWeekday =
    peakWeekdayIdx >= 0 ? weekdayNames[peakWeekdayIdx] : null;

  const sortedWindows = [...windowCounts].sort((a, b) => b.count - a.count);
  const topWindow = sortedWindows[0]?.count > 0 ? sortedWindows[0] : null;

  let headline = translate(lang, 'patternBaselineHeadline');
  let guidance = translate(lang, 'patternBaselineGuidance');

  const tmpl = PEAK_DAY_WINDOW_TEMPLATES[lang] ?? PEAK_DAY_WINDOW_TEMPLATES.en;

  if (data.slips >= 2) {
    if (peakWeekday && topWindow) {
      headline = tmpl.dayWindowHeadline(
        peakWeekday,
        topWindow.label,
        topWindow.range
      );
      guidance = topWindow.tip;
    } else if (peakWeekday) {
      headline = tmpl.dayOnlyHeadline(peakWeekday);
      guidance = tmpl.dayOnlyGuidance(peakWeekday);
    } else {
      headline = translate(lang, 'patternEvenSlipsHeadline');
      guidance = translate(lang, 'patternEvenSlipsGuidance');
    }
  } else if (data.slips === 1) {
    headline = translate(lang, 'patternOneSlipHeadline');
    guidance = translate(lang, 'patternOneSlipGuidance');
  } else if (cleanDaysLogged >= 3) {
    headline = translate(lang, 'patternCleanMomentumHeadline');
    guidance = translate(lang, 'patternCleanMomentumGuidance');
  }

  return {
    peakWeekday,
    peakWindow: topWindow ? `${topWindow.label} (${topWindow.range})` : null,
    headline,
    guidance,
    weekdayCounts,
    windowCounts: windowCounts.map(({ label, range, count }) => ({
      label,
      range,
      count,
    })),
    totalSlips: data.slips,
    cleanDaysLogged,
  };
}

export function playChime(type: 'start' | 'end'): void {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const freqs = type === 'start' ? [396, 528] : [528, 660, 792];

    freqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.14);

      gain.gain.setValueAtTime(0.0001, now + idx * 0.14);
      gain.gain.exponentialRampToValueAtTime(0.09, now + idx * 0.14 + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.14 + 1.4);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now + idx * 0.14);
      osc.stop(now + idx * 0.14 + 1.5);
    });

    setTimeout(() => {
      void ctx.close().catch(() => {});
    }, 2200);
  } catch {
    // Ignore audio context blocks
  }
}
