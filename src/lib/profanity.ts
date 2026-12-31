// Blocked words, edit freely. Which list a word goes in decides how it is matched.

// Thai is written without spaces, so these match anywhere, ignoring spaces/punctuation.
const THAI = [
  'ควย', 'เหี้ย', 'เย็ด', 'สัส', 'ไอ้สัตว์', 'อีสัตว์', 'ไอ้ห่า', 'ระยำ', 'ชาติหมา', 'แม่ง', 'อีดอก', 'ไอ้เหี้ย',
];

// No ordinary word contains these, so they also match inside a longer word ("fucking").
const INSIDE_WORD = ['fuck', 'bitch', 'asshole', 'nigger', 'faggot', 'viagra', 'casino', 'bitcoin'];

// Ordinary names and words contain these (Siriporn, Yamashita), so only the whole word matches.
const WHOLE_WORD = [
  'shit', 'shits', 'shitty', 'bullshit', 'cunt', 'cunts', 'whore', 'whores',
  'porn', 'porno', 'pornhub', 'crypto', 'forex',
];

function normalize(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFKC')
    .replace(/[\u200B-\u200D\uFEFF]/g, '');
}

function stripThai(input: string): string {
  return normalize(input)
    .replace(/[^\p{L}\p{M}\p{N}]/gu, '')
    .replace(/(.)\1+/gu, '$1'); // runs collapse so stretched words still match
}

const THAI_WORDS = THAI.map(stripThai);

// "shiiiit": each letter may repeat. "s.h.i.t" / "s h i t": every letter separated, never
// just some of them, or "push it" would match. Edges are Latin-only because Thai text can
// touch an English word without a space.
const letters = (word: string, gap: string) => [...word].map((c) => `${c}+`).join(gap);
const GAP = '[^\\p{L}\\p{M}\\p{N}]+';
const wholeWord = (body: string) => `(?<![\\p{Script=Latin}\\p{N}])(?:${body})(?![\\p{Script=Latin}\\p{N}])`;

const LATIN_RE = new RegExp(
  [
    ...INSIDE_WORD.map((w) => letters(w, '')),
    ...WHOLE_WORD.map((w) => wholeWord(letters(w, ''))),
    ...[...INSIDE_WORD, ...WHOLE_WORD].map((w) => wholeWord(letters(w, GAP))),
  ].join('|'),
  'u'
);

export function hasBlockedWord(input: string): boolean {
  if (LATIN_RE.test(normalize(input))) return true;
  const thai = stripThai(input);
  return THAI_WORDS.some((w) => thai.includes(w));
}
