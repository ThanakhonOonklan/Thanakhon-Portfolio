import { Redis } from '@upstash/redis';
import { hasBlockedWord } from './profanity';

export const NOTES_KEY = 'notes';
export const MAX_NOTES = 200;
export const NAME_MAX = 40;
export const TEXT_MAX = 500;
const RATE_LIMIT = 3; // notes per IP per window
const RATE_WINDOW_S = 60 * 60;
const DUP_WINDOW_S = 10 * 60;

export interface Note {
  id: string;
  name: string;
  text: string;
  createdAt: string; // ISO UTC
}

export type NoteError = 'invalid' | 'link' | 'blocked' | 'rate' | 'dup';

let client: Redis | null | undefined;
/** Returns null (not a crash) when env vars are missing. */
export function getRedis(): Redis | null {
  if (client === undefined) {
    const url = process.env.UPSTASH_REDIS_REST_URL;
    const token = process.env.UPSTASH_REDIS_REST_TOKEN;
    client = url && token ? new Redis({ url, token }) : null;
  }
  return client;
}

export function getClientIp(request: Request): string {
  return (
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    request.headers.get('x-real-ip') ||
    'unknown'
  );
}

const clean = (s: string) =>
  s.replace(/[\u0000-\u001F\u007F​-‍﻿]/g, ' ').replace(/\s+/g, ' ').trim();

const LINK_RE = /(https?:|www\.|\w\.(com|net|org|io|co|th|xyz|ru|cn|me|ly|app|info|biz|link)\b)/i;

/** Validates + sanitises input. Returns the cleaned values or an error code. */
export function validateNote(
  rawName: unknown,
  rawText: unknown
): { name: string; text: string } | { error: NoteError } {
  if (typeof rawName !== 'string' || typeof rawText !== 'string') return { error: 'invalid' };
  const name = clean(rawName);
  // keep line breaks in the message but collapse everything else
  const text = rawText
    .replace(/[\u0000-\u0009\u000B-\u001F\u007F​-‍﻿]/g, '')
    .replace(/[ \t]+/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
  if (!name || name.length > NAME_MAX || !text || text.length > TEXT_MAX) return { error: 'invalid' };
  if (LINK_RE.test(name) || LINK_RE.test(text)) return { error: 'link' };
  if (hasBlockedWord(name) || hasBlockedWord(text)) return { error: 'blocked' };
  return { name, text };
}

/** Atomic fixed-window limit: INCR + EXPIRE NX run in one MULTI. True = allowed. */
export async function allowNote(redis: Redis, ip: string): Promise<boolean> {
  const key = `notes:rate:${ip}`;
  const [count] = await redis.multi().incr(key).expire(key, RATE_WINDOW_S, 'NX').exec<[number, number]>();
  return count <= RATE_LIMIT;
}

/** SET NX: false when the same IP posted the same text in the last 10 minutes. */
export async function isNewText(redis: Redis, ip: string, text: string): Promise<boolean> {
  const key = `notes:dup:${ip}:${text.toLowerCase().slice(0, 120)}`;
  return (await redis.set(key, 1, { nx: true, ex: DUP_WINDOW_S })) === 'OK';
}
