import { describe, expect, it } from 'vitest';
import { MATH_ACTIVITIES, MATH_TOPICS, mathActivitiesFor, mathPhrases, type MathActId } from '.';
import { buildQueue, buildReviewQueue, itemKey, secondsFor } from '../app/quiz';
import { emptyProgress, recordAnswer } from '../app/progress';
import { readNumber, roman } from './numbers';

describe('đọc số tiếng Việt', () => {
  it('đọc đúng các trường hợp đặc biệt', () => {
    const cases: [number, string][] = [
      [0, 'không'],
      [5, 'năm'],
      [10, 'mười'],
      [15, 'mười lăm'],
      [21, 'hai mươi mốt'],
      [24, 'hai mươi tư'],
      [25, 'hai mươi lăm'],
      [100, 'một trăm'],
      [105, 'một trăm linh năm'],
      [110, 'một trăm mười'],
      [999, 'chín trăm chín mươi chín'],
      [1000, 'một nghìn'],
      [2005, 'hai nghìn không trăm linh năm'],
      [2050, 'hai nghìn không trăm năm mươi'],
      [10000, 'mười nghìn'],
    ];
    for (const [n, s] of cases) expect(readNumber(n), String(n)).toBe(s);
  });
  it('số La Mã', () => {
    expect([1, 4, 9, 14, 19, 20].map(roman)).toEqual(['I', 'IV', 'IX', 'XIV', 'XIX', 'XX']);
  });
});

describe('chủ đề Toán', () => {
  it('đủ lớp 1–3, mã chủ đề duy nhất, mỗi chủ đề có ít nhất 1 trò', () => {
    for (const g of [1, 2, 3]) expect(MATH_TOPICS.filter((t) => t.grade === g).length).toBeGreaterThanOrEqual(7);
    expect(new Set(MATH_TOPICS.map((t) => t.id)).size).toBe(MATH_TOPICS.length);
    for (const t of MATH_TOPICS) expect(mathActivitiesFor(t).length, t.id).toBeGreaterThan(0);
  });

  it('mọi câu hỏi tạo ra đều hợp lệ: 3–4 phương án khác nhau, có đáp án, không âm', () => {
    for (const t of MATH_TOPICS)
      for (const [id, gen] of Object.entries(t.gens))
        for (let k = 0; k < 150; k++) {
          const q = gen!();
          const where = `${t.id}/${id}: ${q.label}`;
          expect(q.options.length, where).toBeGreaterThanOrEqual(3);
          expect(new Set(q.options).size, where).toBe(q.options.length);
          expect(q.options, where).toContain(q.answer);
          for (const o of q.options) expect(o, where).not.toMatch(/^-|NaN|undefined/);
          expect(q.label.length, where).toBeGreaterThan(0);
        }
  });

  it('đáp án các phép tính là đúng', () => {
    const calcTopics = MATH_TOPICS.filter((t) => t.gens.mQuick);
    for (const t of calcTopics)
      for (let k = 0; k < 100; k++) {
        const q = t.gens.mQuick!();
        if (q.visual.t !== 'expr' || q.visual.parts.length !== 5 || typeof q.visual.parts[1] !== 'string') continue;
        const [a, op, b] = q.visual.parts as string[];
        if (!['+', '-', '×', ':'].includes(op)) continue;
        const n = (s: string) => Number(s.replace(/\./g, ''));
        const r = op === '+' ? n(a) + n(b) : op === '-' ? n(a) - n(b) : op === '×' ? n(a) * n(b) : n(a) / n(b);
        expect(n(q.answer), `${t.id}: ${q.label}`).toBe(r);
      }
  });

  it('mọi câu máy đọc đều có trong danh sách giọng đọc (trừ số lớn hơn 1000)', () => {
    const known = new Set(mathPhrases());
    const big = /nghìn/;
    for (const t of MATH_TOPICS)
      for (const gen of Object.values(t.gens))
        for (let k = 0; k < 120; k++)
          for (const s of gen!().say) if (!big.test(s)) expect(known.has(s), `${t.id}: "${s}"`).toBe(true);
  });

  it('một lượt 8 câu, đúng trò; Thử thách trộn nhiều trò', () => {
    for (const t of MATH_TOPICS)
      for (const a of mathActivitiesFor(t)) {
        const q = buildQueue(t, a);
        expect(q).toHaveLength(8);
        for (const it of q) {
          expect(it.kind).toBe('math');
          if (a.id !== 'challenge') expect(it.type).toBe(a.id);
        }
      }
  });

  it('sổ ôn tập Toán lưu và dựng lại được câu sai, tách riêng với Tiếng Anh', () => {
    const t = MATH_TOPICS[0];
    const item = buildQueue(
      t,
      MATH_ACTIVITIES.find((a) => a.id === Object.keys(t.gens)[0])!,
    )[0];
    let p = recordAnswer(emptyProgress(), t.id, itemKey(item), false);
    p = recordAnswer(p, 'zoo', 'snake', false);
    const math = buildReviewQueue(p, 'math');
    expect(math).toHaveLength(1);
    expect(math[0].kind === 'math' && math[0].q.label).toBe(item.kind === 'math' && item.q.label);
    expect(buildReviewQueue(p, 'en')).toHaveLength(1);
  });

  it('thời gian: toán đố gấp 3, tính nhẩm gấp 2', () => {
    expect(secondsFor('mWord' as MathActId, 'easy')).toBe(27);
    expect(secondsFor('mQuick', 'hard')).toBe(6);
    expect(secondsFor('mCount', 'medium')).toBe(6);
  });
});
