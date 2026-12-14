import { NextResponse } from 'next/server';
import {
  allowNote,
  getClientIp,
  getRedis,
  isNewText,
  MAX_NOTES,
  NOTES_KEY,
  validateNote,
  type Note,
} from '@/lib/notes';

export const dynamic = 'force-dynamic';

const fail = (error: string, status: number) =>
  NextResponse.json({ error }, { status, headers: { 'Cache-Control': 'no-store' } });

export async function GET() {
  const redis = getRedis();
  if (!redis) return fail('server', 503);
  try {
    const [notes, total] = await Promise.all([
      redis.lrange<Note>(NOTES_KEY, 0, 49),
      redis.llen(NOTES_KEY),
    ]);
    return NextResponse.json({ notes, total }, { headers: { 'Cache-Control': 'no-store' } });
  } catch (e) {
    console.error('[notes] GET', e);
    return fail('server', 500);
  }
}

export async function POST(request: Request) {
  const redis = getRedis();
  if (!redis) return fail('server', 503);

  let body: { name?: unknown; text?: unknown; website?: unknown };
  try {
    body = await request.json();
  } catch {
    return fail('invalid', 400);
  }

  // Honeypot: real users never see this field. Pretend success so bots don't adapt.
  if (typeof body.website === 'string' && body.website.length > 0) {
    return NextResponse.json({ ok: true });
  }

  const checked = validateNote(body.name, body.text);
  if ('error' in checked) return fail(checked.error, 400);

  try {
    const ip = getClientIp(request);
    if (!(await allowNote(redis, ip))) return fail('rate', 429);
    if (!(await isNewText(redis, ip, checked.text))) return fail('dup', 409);

    const note: Note = {
      id: crypto.randomUUID(),
      name: checked.name,
      text: checked.text,
      createdAt: new Date().toISOString(),
    };
    await redis.lpush(NOTES_KEY, note);
    await redis.ltrim(NOTES_KEY, 0, MAX_NOTES - 1);
    return NextResponse.json({ note }, { status: 201, headers: { 'Cache-Control': 'no-store' } });
  } catch (e) {
    console.error('[notes] POST', e);
    return fail('server', 500);
  }
}
