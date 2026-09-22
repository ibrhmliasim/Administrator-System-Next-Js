// constants/paginationLimits.ts
export const ALLOWED_LIMITS = [10, 15, 20, 50, 100] as const;
export type AllowedLimit = (typeof ALLOWED_LIMITS)[number];
