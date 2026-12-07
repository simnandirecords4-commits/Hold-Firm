export type DailyWisdomKind = 'quote' | 'prayer';

export interface DailyWisdomItem {
  id: string;
  kind: DailyWisdomKind;
  text: string;
  source: string;
}

export const DAILY_WISDOM_LIBRARY: DailyWisdomItem[] = [
  {
    id: 'wis-prayer-steady-heart',
    kind: 'prayer',
    text: 'Lord, steady my mind this hour. Turn every restless impulse into quiet strength and faithful attention.',
    source: 'Morning Prayer',
  },
  {
    id: 'wis-prayer-guard-eyes',
    kind: 'prayer',
    text: 'Father, guard my eyes and anchor my thoughts in what is true, honorable, and worthy of peace.',
    source: 'Daily Prayer',
  },
  {
    id: 'wis-prayer-patience',
    kind: 'prayer',
    text: 'God of mercy, grant me patience when pressure rises and courage to walk away from every empty distraction.',
    source: 'Prayer for Restraint',
  },
  {
    id: 'wis-prayer-evening-calm',
    kind: 'prayer',
    text: 'Lord, quiet the noise of this day. Keep my spirit alert and my heart content in Your stillness tonight.',
    source: 'Evening Prayer',
  },
  {
    id: 'wis-prayer-fresh-mercy',
    kind: 'prayer',
    text: 'Thank You that Your mercies are new today. Teach me to choose lasting freedom over a fleeting shadow.',
    source: 'Prayer of Renewal',
  },
  {
    id: 'wis-prayer-shepherd',
    kind: 'prayer',
    text: 'Jesus, walk beside me in unguarded moments; remind me that Your grace is stronger than any habit.',
    source: 'Shepherd Prayer',
  },
  {
    id: 'wis-quote-augustus',
    kind: 'quote',
    text: 'Self-mastery begins in the small pause before you answer an impulse.',
    source: 'HOLDFIRM Reflection',
  },
  {
    id: 'wis-quote-seneca',
    kind: 'quote',
    text: 'Most of what we fear or crave loses half its power the moment we step back and breathe.',
    source: 'Classical Wisdom',
  },
  {
    id: 'wis-quote-aurelius',
    kind: 'quote',
    text: 'You have power over your mind—not outside events. Realize this, and you will find strength.',
    source: 'Marcus Aurelius',
  },
  {
    id: 'wis-quote-chesterton',
    kind: 'quote',
    text: 'Freedom is not doing whatever passes through the mind; it is the strength to hold the course you chose.',
    source: 'Focus Proverb',
  },
  {
    id: 'wis-quote-solitude',
    kind: 'quote',
    text: 'What you protect in private shapes who you become in public.',
    source: 'HOLDFIRM Focus',
  },
  {
    id: 'wis-quote-clarity',
    kind: 'quote',
    text: 'A calm morning and an uncompromised conscience are worth far more than any easy escape.',
    source: 'Daily Counsel',
  },
];

export function pickRandomDailyWisdom(excludeId?: string): DailyWisdomItem {
  const pool =
    excludeId && DAILY_WISDOM_LIBRARY.length > 1
      ? DAILY_WISDOM_LIBRARY.filter((item) => item.id !== excludeId)
      : DAILY_WISDOM_LIBRARY;
  const idx = Math.floor(Math.random() * pool.length);
  return pool[idx] ?? DAILY_WISDOM_LIBRARY[0];
}
