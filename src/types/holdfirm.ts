export type DayStatus = 'clean' | 'slip';

export interface HoldfirmData {
  streakStart: string;
  streakStartedAt?: number;
  bestStreak: number;
  bankedCleanDays: number;
  slips: number;
  log: Record<string, DayStatus>;
  slipTimes?: number[];
  dailyCheckIns?: Record<string, string>;
}

export interface ScriptureVerse {
  id: string;
  text: string;
  ref: string;
  theme: 'strength' | 'focus' | 'peace' | 'renewal';
}

export interface PatternInsight {
  peakWeekday: string | null;
  peakWindow: string | null;
  headline: string;
  guidance: string;
  weekdayCounts: number[];
  windowCounts: {
    label: string;
    range: string;
    count: number;
  }[];
  totalSlips: number;
  cleanDaysLogged: number;
}

export type SubscriptionStatus = 'free' | 'premium';

export interface UserProfile {
  uid: string;
  email: string;
  subscription_status: SubscriptionStatus;
  subscription_currency: string;
  has_billing_customer: boolean;
  is_owner_comped?: boolean;
}

export interface TriggerLogEntry {
  id: number;
  userId: number;
  triggerType: string;
  intensity: number;
  notes: string;
  outcome: 'held' | 'surfed' | 'slipped';
  createdAt: string;
}

export type ThemePalette = 'midnight' | 'charcoal';

export type ActiveView =
  | 'overview'
  | 'patterns'
  | 'scripture'
  | 'pricing'
  | 'backup'
  | 'account';
