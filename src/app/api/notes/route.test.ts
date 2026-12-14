import { beforeEach, describe, expect, it, vi } from 'vitest';

// In-memory stand-in for Upstash Redis (only the calls the route uses).
const store = { list: [] as unknown[], counters: new Map<string, number>(), keys: new Set<string>() };
const fakeRedis = {
  multi: () => {
    let key = '';
    const chain = {
      incr: (k: string) => ((key = k), chain),
      expire: () => chain,
      exec: async () => {
        const n = (store.counters.get(key) ?? 0) + 1;
        store.counters.set(key, n);
        return [n, 1];
      },
    };
    return chain;
  },
  set: async (k: string) => (store.keys.has(k) ? null : (store.keys.add(k), 'OK')),
  lpush: async (_k: string, v: unknown) => store.list.unshift(v),
  ltrim: async () => 'OK',
  lrange: async () => store.list,
  llen: async () => store.list.length,
};

vi.mock('@/lib/notes', async (orig) => ({
  ...(await orig<typeof import('@/lib/notes')>()),
  getRedis: () => fakeRedis,
}));

import { GET, POST } from './route';

const post = (body: unknown, ip = '1.1.1.1') =>
  POST(
    new Request('http://x/api/notes', {
      method: 'POST',
      headers: { 'x-forwarded-for': ip },
      body: typeof body === 'string' ? body : JSON.stringify(body),
    })
  );

beforeEach(() => {
  store.list = [];
  store.counters.clear();
  store.keys.clear();
});

describe('/api/notes', () => {
  it('stores a valid note and returns it from GET', async () => {
    const res = await post({ name: 'Anna', text: 'Nice work!' });
    expect(res.status).toBe(201);
    const { note } = await res.json();
    expect(note).toMatchObject({ name: 'Anna', text: 'Nice work!' });
    expect(Date.parse(note.createdAt)).not.toBeNaN();

    const got = await (await GET()).json();
    expect(got.total).toBe(1);
    expect(got.notes[0].id).toBe(note.id);
  });

  it('returns 400 for bad JSON, links and blocked words, and stores nothing', async () => {
    expect((await post('{')).status).toBe(400);
    expect((await post({ name: 'a', text: 'http://x.com' })).status).toBe(400);
    expect((await post({ name: 'a', text: 'fuck' })).status).toBe(400);
    expect(store.list).toHaveLength(0);
  });

  it('silently drops honeypot submissions', async () => {
    const res = await post({ name: 'a', text: 'hi', website: 'bot' });
    expect(res.status).toBe(200);
    expect(store.list).toHaveLength(0);
  });

  it('rate limits after 3 notes per IP and rejects duplicates', async () => {
    expect((await post({ name: 'a', text: 'one' })).status).toBe(201);
    expect((await post({ name: 'a', text: 'one' })).status).toBe(409);
    expect((await post({ name: 'a', text: 'two' })).status).toBe(201);
    expect((await post({ name: 'a', text: 'three' })).status).toBe(429);
    expect((await post({ name: 'a', text: 'other ip' }, '2.2.2.2')).status).toBe(201);
  });
});
