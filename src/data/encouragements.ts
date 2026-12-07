export interface DailyEncouragementItem {
  id: string;
  kind: 'scripture' | 'quote';
  text: string;
  source: string;
}

export const DAILY_ENCOURAGEMENTS: DailyEncouragementItem[] = [
  {
    id: 'enc-phil-4-13',
    kind: 'scripture',
    text: 'I can do all this through him who gives me strength.',
    source: 'Philippians 4:13',
  },
  {
    id: 'enc-josh-1-9',
    kind: 'scripture',
    text: 'Be strong and courageous. Do not be afraid; do not be discouraged, for the Lord your God will be with you wherever you go.',
    source: 'Joshua 1:9',
  },
  {
    id: 'enc-2cor-12-9',
    kind: 'scripture',
    text: 'My grace is sufficient for you, for my power is made perfect in weakness.',
    source: '2 Corinthians 12:9',
  },
  {
    id: 'enc-gal-6-9',
    kind: 'scripture',
    text: 'Let us not become weary in doing good, for at the proper time we will reap a harvest if we do not give up.',
    source: 'Galatians 6:9',
  },
  {
    id: 'enc-isa-41-10',
    kind: 'scripture',
    text: 'So do not fear, for I am with you; do not be dismayed, for I am your God. I will strengthen you and help you.',
    source: 'Isaiah 41:10',
  },
  {
    id: 'enc-psalm-46-1',
    kind: 'scripture',
    text: 'God is our refuge and strength, an ever-present help in trouble.',
    source: 'Psalm 46:1',
  },
  {
    id: 'enc-lam-3-22',
    kind: 'scripture',
    text: 'Because of the Lord’s great love we are not consumed, for his compassions never fail. They are new every morning.',
    source: 'Lamentations 3:22–23',
  },
  {
    id: 'enc-prov-24-16',
    kind: 'scripture',
    text: 'For though the righteous fall seven times, they rise again.',
    source: 'Proverbs 24:16',
  },
  {
    id: 'enc-rom-8-37',
    kind: 'scripture',
    text: 'In all these things we are more than conquerors through him who loved us.',
    source: 'Romans 8:37',
  },
  {
    id: 'enc-quote-discipline',
    kind: 'quote',
    text: 'We must all suffer one of two pains: the pain of discipline or the pain of regret.',
    source: 'Jim Rohn',
  },
  {
    id: 'enc-quote-today',
    kind: 'quote',
    text: 'You do not need to win the whole year today. Just win the next faithful decision right in front of you.',
    source: 'HOLDFIRM Focus',
  },
  {
    id: 'enc-quote-quiet',
    kind: 'quote',
    text: 'Self-respect is built in the quiet hours when nobody is watching and you still keep your word.',
    source: 'HOLDFIRM Focus',
  },
  {
    id: 'enc-quote-chain',
    kind: 'quote',
    text: 'The chains of habit are too weak to be felt until they are too strong to be broken—today you forged strength instead.',
    source: 'Inspired by Samuel Johnson',
  },
  {
    id: 'enc-quote-mastery',
    kind: 'quote',
    text: 'Every time you resist an impulse, you cast a vote for the person you are becoming.',
    source: 'James Clear',
  },
  {
    id: 'enc-quote-courage',
    kind: 'quote',
    text: 'Courage is not the absence of temptation; it is deciding that your peace matters more than a passing craving.',
    source: 'HOLDFIRM Focus',
  },
  {
    id: 'enc-quote-clearmind',
    kind: 'quote',
    text: 'Guard the clarity of your mind today—nothing cheap is worth trading your calm for.',
    source: 'HOLDFIRM Focus',
  },
];

export function pickRandomEncouragement(
  excludeId?: string
): DailyEncouragementItem {
  const pool =
    excludeId && DAILY_ENCOURAGEMENTS.length > 1
      ? DAILY_ENCOURAGEMENTS.filter((item) => item.id !== excludeId)
      : DAILY_ENCOURAGEMENTS;
  const idx = Math.floor(Math.random() * pool.length);
  return pool[idx] ?? DAILY_ENCOURAGEMENTS[0];
}
