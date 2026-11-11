// Bộ tạo câu hỏi môn Toán. Mỗi hàm trả về một câu hỏi mới (ngẫu nhiên).
import { pick, shuffle } from '../lib/random';
import { fmt, readNumber as R, rnd, roman } from './numbers';
import { CONVERSIONS, DAYS, MONTHS, MONTH_DAYS, SHAPE_NAME, T, UNIT_PICKS, countShapeAsk } from './phrases';
import { NAMES, PROBLEMS, THINGS, fillProblem, type ProblemKind } from './problems';
import type { MathQ, ShapeId } from './types';

// ---------- Phương án trả lời ----------

/** Đáp án + 3 phương án nhiễu khác nhau, trộn ngẫu nhiên */
export function withOptions(answer: string, distract: string[]): string[] {
  const seen = new Set([answer]);
  const out: string[] = [];
  for (const d of distract) {
    if (seen.has(d)) continue;
    seen.add(d);
    out.push(d);
    if (out.length === 3) break;
  }
  return shuffle([answer, ...out]);
}

/** 4 phương án số gần đáp án (không âm). `fmtFn` để thêm đơn vị. */
export function numOptions(ans: number, extra: number[] = [], fmtFn: (n: number) => string = fmt, min = 0): string[] {
  const cands = [...extra, ...shuffle([1, -1, 2, -2, 10, -10, 3, -3]).map((d) => ans + d)];
  for (let k = 4; cands.length < 20; k++) cands.push(ans + k);
  const valid = cands.filter((v) => v >= min && v !== ans && Number.isInteger(v));
  return withOptions(fmtFn(ans), valid.map(fmtFn));
}

// ---------- Phép tính ----------

export type Op = '+' | '-' | '×' | ':';
export interface Calc {
  a: number;
  b: number;
  op: Op;
  c: number;
}
const OPW: Record<Op, string> = { '+': T.plus, '-': T.minus, '×': T.times, ':': T.div };

const units = (n: number) => n % 10;
const tens = (n: number) => Math.floor(n / 10) % 10;

/** Phép cộng có tổng ≤ max. carry: có nhớ / không nhớ / tuỳ */
export function pickAdd(max: number, carry: 'no' | 'yes' | 'any' = 'any', min = 1): Calc {
  for (let i = 0; i < 500; i++) {
    const a = rnd(min, max - min);
    const b = rnd(min, max - a);
    if (b < min) continue;
    const c1 = units(a) + units(b) >= 10;
    const c2 = tens(a) + tens(b) + (c1 ? 1 : 0) >= 10 && max > 100;
    if (carry === 'no' && (c1 || c2)) continue;
    if (carry === 'yes' && !c1) continue;
    return { a, b, op: '+', c: a + b };
  }
  return { a: 1, b: 1, op: '+', c: 2 };
}

/** Phép trừ có số bị trừ ≤ max. borrow: có nhớ / không nhớ / tuỳ */
export function pickSub(max: number, borrow: 'no' | 'yes' | 'any' = 'any', min = 1): Calc {
  for (let i = 0; i < 500; i++) {
    const a = rnd(min + 1, max);
    const b = rnd(min, a - 1);
    const b1 = units(a) < units(b);
    const b2 = tens(a) - (b1 ? 1 : 0) < tens(b) && max > 100;
    if (borrow === 'no' && (b1 || b2)) continue;
    if (borrow === 'yes' && !b1) continue;
    return { a, b, op: '-', c: a - b };
  }
  return { a: 2, b: 1, op: '-', c: 1 };
}

export const pickAddSub = (max: number, carry: 'no' | 'yes' | 'any' = 'any', min = 1): Calc =>
  Math.random() < 0.5 ? pickAdd(max, carry, min) : pickSub(max, carry, min);

/** Phép nhân trong các bảng nhân `tables` */
export function pickMul(tables: number[]): Calc {
  const t = pick(tables);
  const k = rnd(1, 10);
  return { a: t, b: k, op: '×', c: t * k };
}

/** Phép chia trong các bảng chia `tables` */
export function pickDiv(tables: number[]): Calc {
  const t = pick(tables);
  const k = rnd(1, 10);
  return { a: t * k, b: t, op: ':', c: k };
}

export const pickMulDiv = (tables: number[]) => (Math.random() < 0.5 ? pickMul(tables) : pickDiv(tables));

/** Nhân số có 2–3 chữ số với số có 1 chữ số, kết quả ≤ max */
export function pickMulBig(max: number): Calc {
  for (;;) {
    const b = rnd(2, 9);
    const a = rnd(max > 100 ? 100 : 11, Math.floor(max / b));
    if (a >= 11) return { a, b, op: '×', c: a * b };
  }
}

/** Chia số có 2–3 chữ số cho số có 1 chữ số (chia hết), số bị chia ≤ max */
export function pickDivBig(max: number): Calc {
  for (;;) {
    const b = rnd(2, 9);
    const c = rnd(max > 100 ? 21 : 11, Math.floor(max / b));
    if (c * b >= 20) return { a: c * b, b, op: ':', c };
  }
}

const exprText = (x: Calc) => `${fmt(x.a)} ${x.op} ${fmt(x.b)}`;
const exprSay = (x: Calc) => [R(x.a), OPW[x.op], R(x.b)];

/** Tính nhẩm: a + b = ? */
export const qQuick = (x: Calc): MathQ => ({
  ask: T.calc,
  visual: { t: 'expr', parts: [fmt(x.a), x.op, fmt(x.b), '=', null] },
  say: [...exprSay(x), T.eqWhat],
  options: numOptions(x.c),
  answer: fmt(x.c),
  label: `${exprText(x)} = ?`,
});

/** Nghe phép tính rồi chọn kết quả */
export const qListenCalc = (x: Calc): MathQ => ({
  ...qQuick(x),
  ask: T.listenCalc,
  visual: { t: 'listen' },
  say: [T.listenCalc, ...exprSay(x), T.eqWhat],
  label: `Nghe: ${exprText(x)} = ?`,
});

/** Điền số còn thiếu: a + ? = c */
export function qMissing(x: Calc): MathQ {
  const hideA = Math.random() < 0.4;
  const hidden = hideA ? x.a : x.b;
  return {
    ask: T.missing,
    visual: {
      t: 'expr',
      parts: hideA ? [null, x.op, fmt(x.b), '=', fmt(x.c)] : [fmt(x.a), x.op, null, '=', fmt(x.c)],
    },
    say: hideA ? [T.what, OPW[x.op], R(x.b), T.eq, R(x.c)] : [R(x.a), OPW[x.op], T.what, T.eq, R(x.c)],
    options: numOptions(hidden),
    answer: fmt(hidden),
    label: hideA ? `? ${x.op} ${fmt(x.b)} = ${fmt(x.c)}` : `${fmt(x.a)} ${x.op} ? = ${fmt(x.c)}`,
  };
}

const sign = (a: number, b: number) => (a > b ? '>' : a < b ? '<' : '=');

/** So sánh hai vế (số hoặc phép tính) */
export function qCompareRaw(left: string, lv: number, right: string, rv: number): MathQ {
  return {
    ask: T.compare,
    visual: { t: 'compare', a: left, b: right },
    say: [T.compare],
    options: ['>', '<', '='],
    answer: sign(lv, rv),
    label: `${left} … ${right}`,
  };
}

export const qCompareNums = (max: number, min = 0): MathQ => {
  const a = rnd(min, max);
  const b = Math.random() < 0.2 ? a : rnd(Math.max(min, a - 15), Math.min(max, a + 15));
  return qCompareRaw(fmt(a), a, fmt(b), b);
};

/** So sánh phép tính với một số */
export const qCompareCalc = (x: Calc): MathQ => {
  const n = Math.max(0, x.c + pick([-2, -1, 0, 0, 1, 2]));
  return Math.random() < 0.5 ? qCompareRaw(exprText(x), x.c, fmt(n), n) : qCompareRaw(fmt(n), n, exprText(x), x.c);
};

// ---------- Số ----------

/** Nghe số rồi chọn */
export function qListenNum(max: number, min = 0): MathQ {
  const n = rnd(min, max);
  // Số "lộn ngược" (25 ↔ 52) là phương án nhiễu hay gặp
  const rev = Number(String(n).split('').reverse().join(''));
  return {
    ask: T.listenNum,
    visual: { t: 'listen' },
    say: [T.listenNum, R(n)],
    options: numOptions(n, rev <= max ? [rev] : []),
    answer: fmt(n),
    label: 'Nghe số rồi chọn',
  };
}

const COUNT_PICS = ['🍎', '🐟', '⭐', '🌸', '🚗', '🐥', '🍌', '🎈', '🐞', '🍓'];

/** Đếm đồ vật */
export function qCount(max: number, min = 1): MathQ {
  const n = rnd(min, max);
  const pic = pick(COUNT_PICS);
  return {
    ask: T.count,
    visual: { t: 'count', pic, n },
    say: [T.count],
    options: numOptions(n, [], fmt, 1),
    answer: String(n),
    label: `Đếm ${pic}`,
  };
}

/** Đếm theo nhóm (phép nhân): `g` nhóm, mỗi nhóm `k` */
export function qGroups(tables: number[]): MathQ {
  const k = pick(tables);
  const g = rnd(2, 5);
  const pic = pick(COUNT_PICS);
  return {
    ask: T.countGroups,
    visual: { t: 'count', pic, n: k * g, groups: g },
    say: [T.countGroups],
    options: numOptions(k * g, [k + g, k * (g + 1)]),
    answer: String(k * g),
    label: `${g} nhóm ${pic}`,
  };
}

/** Dãy số cách đều có một ô trống */
export function qSeq(max: number, steps: number[] = [1]): MathQ {
  const step = pick(steps);
  const len = 5;
  const start = rnd(0, Math.max(0, Math.floor((max - step * (len - 1)) / step))) * step;
  const items = Array.from({ length: len }, (_, i) => start + i * step);
  const hide = rnd(1, len - 1);
  const ans = items[hide];
  return {
    ask: T.seq,
    visual: { t: 'seq', items: items.map((v, i) => (i === hide ? null : v)) },
    say: [T.seq],
    options: numOptions(ans, [ans + step, ans - step]),
    answer: fmt(ans),
    label: items.map((v, i) => (i === hide ? '?' : fmt(v))).join(', '),
  };
}

/** Giá trị theo vị trí: khối trăm, thanh chục, khối lẻ */
export function qBlocks(max: number): MathQ {
  const n = rnd(max > 100 ? 101 : 11, max);
  const h = Math.floor(n / 100);
  const t = Math.floor(n / 10) % 10;
  const o = n % 10;
  const swap = h ? h * 100 + o * 10 + t : o * 10 + t;
  return {
    ask: T.blocks,
    visual: { t: 'blocks', h, tens: t, ones: o },
    say: [T.blocks],
    options: numOptions(n, [swap, n + 10, n - 10]),
    answer: fmt(n),
    label: h ? `${h} trăm, ${t} chục, ${o} đơn vị` : `${t} chục, ${o} đơn vị`,
  };
}

/** Số La Mã */
export function qRoman(max = 20): MathQ {
  const n = rnd(1, max);
  return {
    ask: T.roman,
    visual: { t: 'big', text: roman(n) },
    say: [T.roman],
    options: numOptions(n, [n + 2, n - 2, n + 5, n - 5], fmt, 1),
    answer: String(n),
    label: `Số La Mã ${roman(n)}`,
  };
}

// ---------- Toán đố ----------

export function qWord(kind: ProblemKind, max: number, tables: number[] = [2, 5]): MathQ {
  const names = pick(NAMES);
  const thing = pick(THINGS);
  const p = PROBLEMS.find((x) => x.kind === kind)!;
  let n1: number;
  let n2: number;
  let ans: number;
  if (kind === 'add' || kind === 'more') {
    const x = pickAdd(max, 'any', 1);
    [n1, n2, ans] = [x.a, x.b, x.c];
  } else if (kind === 'sub' || kind === 'less') {
    const x = pickSub(max, 'any', 1);
    [n1, n2, ans] = [x.a, x.b, x.c];
  } else if (kind === 'mul') {
    const x = pickMul(tables);
    [n1, n2, ans] = [x.a, Math.max(2, x.b), x.a * Math.max(2, x.b)];
  } else {
    const k = pick(tables);
    const per = rnd(2, 10);
    [n1, n2, ans] = [k * per, k, per];
  }
  const parts = p.parts.map((s) => fillProblem(s, names, thing));
  const text = `${parts[0]} ${fmt(n1)} ${parts[1]} ${fmt(n2)} ${parts[2]}`;
  return {
    ask: '',
    visual: { t: 'text', text, pic: thing.pic },
    say: [parts[0], R(n1), parts[1], R(n2), parts[2]],
    options: numOptions(ans, kind === 'more' || kind === 'less' ? [n1 + n2, Math.abs(n1 - n2)] : [n1, n2]),
    answer: fmt(ans),
    label: text,
  };
}

export const qWordMix = (kinds: ProblemKind[], max: number, tables?: number[]) => () => qWord(pick(kinds), max, tables);

// ---------- Thời gian ----------

export const clockText = (h: number, m: number) => (m === 0 ? `${h} giờ` : `${h} giờ ${m} phút`);

/** Xem đồng hồ. minutes: các số phút có thể có */
export function qClock(minutes: number[] = [0]): MathQ {
  const h = rnd(1, 12);
  const m = pick(minutes);
  const nh = (x: number) => ((x + 11) % 12) + 1;
  const pool =
    minutes.length === 1
      ? [nh(h + 1), nh(h - 1), nh(h + 2), nh(h + 6)].map((x) => clockText(x, m))
      : [
          clockText(nh(h + 1), m),
          clockText(nh(h - 1), m),
          clockText(h, pick(minutes.filter((x) => x !== m))),
          // Nhầm kim giờ với kim phút
          clockText(nh(Math.round(m / 5) || 12), minutes.includes((h * 5) % 60) ? (h * 5) % 60 : m),
        ];
  return {
    ask: T.clock,
    visual: { t: 'clock', h, m },
    say: [T.clock],
    options: withOptions(clockText(h, m), shuffle(pool)),
    answer: clockText(h, m),
    label: 'Xem đồng hồ',
  };
}

/** Ngày trong tuần: hôm nay thứ…, ngày mai / hôm qua thứ mấy? */
export function qDays(): MathQ {
  const i = rnd(0, 6);
  const next = Math.random() < 0.6;
  const ans = DAYS[(i + (next ? 1 : 6)) % 7];
  const ask = next ? T.tomorrow : T.yesterday;
  return {
    ask: '',
    visual: { t: 'text', text: `${T.today} ${DAYS[i]}. ${ask}`, pic: '📅' },
    say: [T.today, DAYS[i], ask],
    options: withOptions(ans, shuffle(DAYS.filter((d) => d !== ans))),
    answer: ans,
    label: `${T.today} ${DAYS[i]}. ${ask}`,
  };
}

/** Số ngày trong tháng (bỏ tháng Hai) */
export function qMonth(): MathQ {
  const m = pick([0, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]);
  const ans = String(MONTH_DAYS[m]);
  return {
    ask: '',
    visual: { t: 'text', text: `${MONTHS[m]} ${T.monthDays}`, pic: '🗓️' },
    say: [MONTHS[m], T.monthDays],
    options: withOptions(ans, ['28', '29', '30', '31']),
    answer: ans,
    label: `${MONTHS[m]} ${T.monthDays}`,
  };
}

// ---------- Hình học ----------

const COLORS = ['#ff6b6b', '#4dabf7', '#51cf66', '#fcc419', '#cc5de8', '#ff922b'];

/** Nhận dạng hình */
export function qShape(pool: ShapeId[]): MathQ {
  const s = pick(pool);
  return {
    ask: T.shape,
    visual: { t: 'shape', shape: s, color: pick(COLORS) },
    say: [T.shape],
    options: withOptions(
      SHAPE_NAME[s],
      shuffle(pool.filter((x) => x !== s)).map((x) => SHAPE_NAME[x]),
    ),
    answer: SHAPE_NAME[s],
    label: 'Đây là hình gì?',
  };
}

/** Đếm số hình cùng loại trong nhiều hình */
export function qCountShapes(pool: ShapeId[]): MathQ {
  const target = pick(pool);
  const total = rnd(6, 9);
  const n = rnd(1, Math.min(5, total - 1));
  const others = pool.filter((x) => x !== target);
  const list = shuffle([
    ...Array.from({ length: n }, () => ({ shape: target, color: pick(COLORS) })),
    ...Array.from({ length: total - n }, () => ({ shape: pick(others), color: pick(COLORS) })),
  ]);
  return {
    ask: countShapeAsk(target),
    visual: { t: 'shapes', list },
    say: [countShapeAsk(target)],
    options: numOptions(n, [], fmt, 1),
    answer: String(n),
    label: countShapeAsk(target),
  };
}

/** Một phần mấy của hình */
export function qFraction(maxN = 9): MathQ {
  const n = rnd(2, maxN);
  const f = (k: number) => `1/${k}`;
  return {
    ask: T.fraction,
    visual: { t: 'fraction', n, kind: Math.random() < 0.5 ? 'circle' : 'bar' },
    say: [T.fraction],
    options: withOptions(f(n), shuffle([n - 1, n + 1, n + 2, n - 2].filter((k) => k >= 2 && k <= 10)).map(f)),
    answer: f(n),
    label: 'Đã tô màu một phần mấy?',
  };
}

/** Một phần mấy của một số: 1/3 của 12 */
export function qFractionOf(): MathQ {
  const n = rnd(2, 9);
  const k = rnd(2, 9);
  return {
    ask: T.fractionOf,
    visual: { t: 'expr', parts: [`1/${n}`, 'của', n * k, '=', null] },
    say: [T.oneOver, R(n), T.of, R(n * k), T.isHowMuch],
    options: numOptions(k, [n * k - n, n]),
    answer: String(k),
    label: `1/${n} của ${n * k} = ?`,
  };
}

// ---------- Đo lường ----------

const RULER_PICS = ['✏️', '🖍️', '🔑', '🥕', '🐛', '📎', '🦎'];

export function qRuler(): MathQ {
  const cm = rnd(2, 12);
  const pic = pick(RULER_PICS);
  return {
    ask: T.ruler,
    visual: { t: 'ruler', cm, pic },
    say: [T.ruler],
    options: numOptions(cm, [], (n) => `${n} cm`, 1),
    answer: `${cm} cm`,
    label: `Đo ${pic}`,
  };
}

export function qPolyline(): MathQ {
  const segs = Array.from({ length: rnd(2, 4) }, () => rnd(2, 9));
  const sum = segs.reduce((a, b) => a + b, 0);
  return {
    ask: T.polyline,
    visual: { t: 'polyline', segs, unit: 'cm' },
    say: [T.polyline],
    options: numOptions(sum, [sum - segs[0]], (n) => `${n} cm`, 1),
    answer: `${sum} cm`,
    label: `Đường gấp khúc ${segs.join(' + ')} cm`,
  };
}

/** Chu vi hoặc diện tích hình chữ nhật / hình vuông */
export function qRect(kind: 'perimeter' | 'area'): MathQ {
  const square = Math.random() < 0.3;
  const w = rnd(2, 9);
  const h = square ? w : rnd(2, 9);
  const per = 2 * (w + h);
  const area = w * h;
  const ans = kind === 'perimeter' ? per : area;
  const unit = kind === 'perimeter' ? 'cm' : 'cm²';
  return {
    ask: kind === 'perimeter' ? T.perimeter : T.area,
    visual: { t: 'rect', w, h, unit: 'cm' },
    say: [kind === 'perimeter' ? T.perimeter : T.area],
    options: numOptions(ans, [kind === 'perimeter' ? area : per, w + h], (n) => `${n} ${unit}`, 1),
    answer: `${ans} ${unit}`,
    label: `${kind === 'perimeter' ? 'Chu vi' : 'Diện tích'} hình ${w} cm × ${h} cm`,
  };
}

/** Đổi đơn vị đo theo lớp */
export function qConvert(grade: 2 | 3): MathQ {
  const [big, small, ratio] = pick(CONVERSIONS.filter((c) => c[3] <= grade));
  const k = rnd(1, 9);
  const ans = k * ratio;
  return {
    ask: T.convert,
    visual: { t: 'expr', parts: [`${k} ${big}`, '=', null, small] },
    say: [T.convert],
    options: numOptions(ans, [k * ratio * 10, Math.max(1, (k * ratio) / 10), k + ratio], fmt, 1),
    answer: fmt(ans),
    label: `${k} ${big} = ? ${small}`,
  };
}

export function qUnitPick(grade: 1 | 2 | 3): MathQ {
  const pool = UNIT_PICKS.filter((u) => grade === 3 || !['g', 'ml', 'mm'].includes(u.answer));
  const u = pick(pool);
  return {
    ask: T.unitPick,
    visual: { t: 'text', text: u.text, pic: u.pic },
    say: [T.unitPick, u.text],
    options: shuffle(u.options),
    answer: u.answer,
    label: u.text,
  };
}

/** Phép tính có đơn vị đo: 5 kg + 3 kg = ? */
export function qUnitCalc(unit: string, max: number): MathQ {
  const x = pickAddSub(max, 'any', 1);
  return {
    ask: T.calc,
    visual: { t: 'expr', parts: [`${x.a} ${unit}`, x.op, `${x.b} ${unit}`, '=', null] },
    say: [T.calc],
    options: numOptions(x.c, [], (n) => `${n} ${unit}`),
    answer: `${x.c} ${unit}`,
    label: `${x.a} ${unit} ${x.op} ${x.b} ${unit} = ?`,
  };
}

/** Đếm tiền: cộng các tờ tiền */
export function qMoney(notes: number[], count: [number, number] = [2, 3]): MathQ {
  const list = Array.from({ length: rnd(count[0], count[1]) }, () => pick(notes)).sort((a, b) => b - a);
  const sum = list.reduce((a, b) => a + b, 0);
  const step = Math.min(...notes);
  return {
    ask: T.money,
    visual: { t: 'money', notes: list },
    say: [T.money],
    options: numOptions(
      sum,
      [sum + step, sum - step, sum + list[0], sum - list[list.length - 1]],
      (n) => `${fmt(n)} đồng`,
      step,
    ),
    answer: `${fmt(sum)} đồng`,
    label: `Đếm tiền: ${list.map(fmt).join(' + ')}`,
  };
}
