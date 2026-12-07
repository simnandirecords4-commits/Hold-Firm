import {
  Award,
  Compass,
  Crown,
  Flame,
  Mountain,
  Shield,
  ShieldCheck,
  Sparkles,
  Sun,
} from 'lucide-react';

export interface MilestoneBadge {
  id: string;
  title: string;
  targetDays: number;
  description: string;
  celebrationMessage: string;
  icon: typeof Award;
}

export const MILESTONE_BADGES: MilestoneBadge[] = [
  {
    id: 'streak-3',
    title: 'First Stand',
    targetDays: 3,
    description: 'Three consecutive days interrupting the old loop.',
    celebrationMessage:
      'You broke through the hardest first 72 hours. Keep guarding your attention one moment at a time.',
    icon: Flame,
  },
  {
    id: 'streak-7',
    title: 'One Full Week',
    targetDays: 7,
    description: 'Held firm across a complete seven-day rhythm.',
    celebrationMessage:
      'Seven consecutive days holding firm — you proved you can carry steadiness across an entire week.',
    icon: Shield,
  },
  {
    id: 'streak-14',
    title: 'Two Weeks Strong',
    targetDays: 14,
    description: 'Fourteen days of deliberate attention and restraint.',
    celebrationMessage:
      'Two full weeks clear. Old triggers lose authority every time you refuse to feed them.',
    icon: Compass,
  },
  {
    id: 'streak-30',
    title: 'Thirty-Day Reset',
    targetDays: 30,
    description: 'One full month establishing calmer neural defaults.',
    celebrationMessage:
      'Thirty days of discipline and clarity — a full month building a stronger, calmer baseline.',
    icon: Sun,
  },
  {
    id: 'streak-60',
    title: 'Sixty Days Firm',
    targetDays: 60,
    description: 'Sustained steadiness through boredom and stress.',
    celebrationMessage:
      'Sixty days standing firm. You have practiced outlasting pressure without looking back.',
    icon: Mountain,
  },
  {
    id: 'streak-90',
    title: 'Ninety-Day Renewal',
    targetDays: 90,
    description: 'Three full months reshaping long-term habits and clarity.',
    celebrationMessage:
      'Ninety days standing firm — a full season of disciplined focus and lasting mental renewal.',
    icon: ShieldCheck,
  },
  {
    id: 'streak-100',
    title: 'Century Milestone',
    targetDays: 100,
    description: 'One hundred days of unbroken discipline.',
    celebrationMessage:
      'One hundred days strong — a triple-digit witness to daily faithfulness and self-control.',
    icon: Sparkles,
  },
  {
    id: 'streak-180',
    title: 'Half-Year Anchor',
    targetDays: 180,
    description: 'Six months choosing long-term clarity over impulse.',
    celebrationMessage:
      'Half a year holding the line. Clarity and quiet strength are becoming your new normal.',
    icon: Award,
  },
  {
    id: 'streak-365',
    title: 'Full Year Hold',
    targetDays: 365,
    description: 'A complete year living free and focused.',
    celebrationMessage:
      'Three hundred sixty-five days — a full year reclaiming your focus and walking in freedom.',
    icon: Crown,
  },
];
