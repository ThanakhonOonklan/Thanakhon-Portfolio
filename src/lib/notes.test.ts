import { describe, expect, it } from 'vitest';
import { validateNote } from './notes';
import { hasBlockedWord } from './profanity';

const err = (r: ReturnType<typeof validateNote>) => ('error' in r ? r.error : null);

describe('validateNote', () => {
  it('accepts normal English and Thai notes and trims them', () => {
    expect(validateNote('  Anna ', ' Nice work! ')).toEqual({ name: 'Anna', text: 'Nice work!' });
    expect(validateNote('สมชาย', 'สวัสดีครับ ผลงานเยี่ยมมาก')).toEqual({
      name: 'สมชาย',
      text: 'สวัสดีครับ ผลงานเยี่ยมมาก',
    });
  });

  it('rejects non-strings, empty and too-long input', () => {
    expect(err(validateNote(1, 'x'))).toBe('invalid');
    expect(err(validateNote('a', undefined))).toBe('invalid');
    expect(err(validateNote('   ', 'x'))).toBe('invalid');
    expect(err(validateNote('a', '   '))).toBe('invalid');
    expect(err(validateNote('a'.repeat(41), 'x'))).toBe('invalid');
    expect(err(validateNote('a', 'x'.repeat(501)))).toBe('invalid');
    expect(validateNote('a'.repeat(40), 'x'.repeat(500))).not.toHaveProperty('error');
  });

  it('rejects links in name or text', () => {
    for (const t of ['http://x.com', 'https://a.b', 'www.test', 'see spam.ru', 'go to foo.io now']) {
      expect(err(validateNote('a', t))).toBe('link');
    }
    expect(err(validateNote('visit.com', 'hi'))).toBe('link');
  });

  it('rejects blocked words, including spaced / punctuated / Thai-with-marks forms', () => {
    for (const t of ['fuck', 'F U C K', 'f.u.c.k', 'shiiiit', 'ไอ้เหี้ย', 'เ ห ี้ ย', 'ควย']) {
      expect(err(validateNote('a', t))).toBe('blocked');
    }
    for (const t of ['fucking', 'bullshit', 's h i t', 'S-H-I-T!', 'shitมาก', 'buy crypto now', 'free porn']) {
      expect(err(validateNote('a', t)), t).toBe('blocked');
    }
    expect(err(validateNote('shit', 'hello'))).toBe('blocked');
  });

  it('does not block ordinary words', () => {
    for (const t of ['Great portfolio, love the design', 'ขอบคุณครับ ผลงานดีมาก', 'Class assignment']) {
      expect(validateNote('a', t)).not.toHaveProperty('error');
    }
  });

  it('does not block names or phrases that only contain a blocked word', () => {
    for (const name of ['Siriporn', 'Pornchai', 'Somporn Jaidee', 'Yamashita', 'Kinoshita Ken']) {
      expect(validateNote(name, 'hi'), name).not.toHaveProperty('error');
    }
    for (const t of [
      'for example, the robot',
      'people who read this',
      'you should push it further',
      'Hello from Nigeria',
      'I study cryptography',
    ]) {
      expect(validateNote('a', t), t).not.toHaveProperty('error');
    }
  });

  it('stays fast on long repeated input', () => {
    const start = performance.now();
    for (const t of ['a', 's ', 'g', 'n.i.g.g.', 's.h.i.']) hasBlockedWord(t.repeat(500).slice(0, 500));
    expect(performance.now() - start).toBeLessThan(200);
  });

  it('strips control and zero-width characters', () => {
    expect(validateNote('A​n\u0000na', 'hi​ there')).toEqual({ name: 'A n na', text: 'hi there' });
  });
});

describe('hasBlockedWord', () => {
  it('is false for empty text', () => {
    expect(hasBlockedWord('')).toBe(false);
  });
});
