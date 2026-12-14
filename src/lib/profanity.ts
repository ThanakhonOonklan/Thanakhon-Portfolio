// Blocked words (Thai + English). Edit freely: matched after lowercasing and
// stripping spaces/punctuation, so "f u c k" and "f.u.c.k" are caught too.
// shortcut: substring match can false-positive on rare words; trim the list if it does.
export const BLOCKED_WORDS = [
  // Thai
  'ควย', 'เหี้ย', 'เย็ด', 'สัส', 'ไอ้สัตว์', 'อีสัตว์', 'ไอ้ห่า', 'ระยำ', 'ชาติหมา', 'แม่ง', 'อีดอก', 'ไอ้เหี้ย',
  // English
  'fuck', 'shit', 'bitch', 'asshole', 'cunt', 'nigger', 'faggot', 'whore',
  // Spam
  'viagra', 'casino', 'porn', 'xxx', 'bitcoin', 'crypto', 'forex',
];

export function normalize(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFKC')
    .replace(/[​-‍﻿]/g, '')
    .replace(/[^\p{L}\p{M}\p{N}]/gu, '')
    .replace(/(.)\1{2,}/gu, '$1$1');
}

export function hasBlockedWord(input: string): boolean {
  const n = normalize(input);
  return BLOCKED_WORDS.some((w) => n.includes(w));
}
