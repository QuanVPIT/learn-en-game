// Lời khen / động viên theo bé đang chơi, kèm hiệu ứng âm thanh
import {
  DONE,
  DONE_OWN,
  DONE_SUBJECT,
  PRAISES_COMMON,
  PRAISES_EN,
  PRAISES_OWN,
  PRAISES_SUBJECT,
  TEASE_COMMON,
  TEASE_OWN,
  TIMEOUT_TEASE,
  fillName,
} from '../data/phrases';
import type { Lang, Player, SubjectId } from '../data/types';
import { pick } from './random';
import { sfx } from './sfx';

export function cheer(p: Player, subject: SubjectId = 'en'): { text: string; lang: Lang } {
  sfx.fun();
  const r = Math.random();
  if (subject === 'en' && r < 0.25) return { text: fillName(pick(PRAISES_EN), p), lang: 'en' };
  const own = PRAISES_OWN[p.id] ?? [];
  const pool = r < 0.6 && own.length ? own : r < 0.8 ? PRAISES_SUBJECT[subject] : PRAISES_COMMON;
  return { text: fillName(pick(pool), p), lang: 'vi' };
}

/** Chê ngộ nghĩnh khi sai (kèm tiếng "oa oa oa") hoặc hết giờ */
export function tease(p: Player, timeout = false): string {
  if (timeout) {
    sfx.timeout();
    return fillName(pick(TIMEOUT_TEASE), p);
  }
  sfx.wrong();
  const own = TEASE_OWN[p.id] ?? [];
  return fillName(pick(Math.random() < 0.35 && own.length ? own : TEASE_COMMON), p);
}

/** Lời khen cuối lượt (có thể 2 câu) */
export function finishLines(p: Player, stars: 0 | 1 | 2 | 3, subject: SubjectId = 'en'): string[] {
  sfx.finish();
  const pool = DONE[Math.max(1, stars) as 1 | 2 | 3];
  const lines = [fillName(stars === 3 && Math.random() < 0.5 ? DONE_SUBJECT[subject] : pick(pool), p)];
  if (stars === 3 && DONE_OWN[p.id]) lines.push(DONE_OWN[p.id]);
  return lines;
}
