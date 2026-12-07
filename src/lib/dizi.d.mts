import type { ZodObject } from 'astro/zod';

export const DIZI_KIMLIK: RegExp;
export const diziSemasi: ZodObject<any>;
export function diziYazilari<T extends { id: string; data: { date: Date; lang?: string; dizi?: { kimlik: string; sira: number } } }>(
  post: T,
  adaylar: T[]
): T[];
