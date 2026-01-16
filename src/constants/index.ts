export const APP_NAME = "NewEnglish";

export const XP_PER_LESSON = 10;
export const XP_PER_EXERCISE = 2;
export const XP_PER_FLASHCARD = 1;
export const XP_BONUS_STREAK = 5;

export const FREE_TIER_LIMITS = {
  flashcardsPerDay: 50,
  lessonsPerDay: 3,
} as const;

export const STREAK_FREEZE_DAYS = 1;

export const LEVELS = [
  { level: 1, xpRequired: 0 },
  { level: 2, xpRequired: 100 },
  { level: 3, xpRequired: 250 },
  { level: 4, xpRequired: 500 },
  { level: 5, xpRequired: 1000 },
  { level: 6, xpRequired: 2000 },
  { level: 7, xpRequired: 3500 },
  { level: 8, xpRequired: 5500 },
  { level: 9, xpRequired: 8000 },
  { level: 10, xpRequired: 11000 },
] as const;
