// Toán đố có lời văn. Nhân vật là Nic và Ny cho vui.
// Mỗi đề ghép từ các đoạn chữ cố định và các con số (để tạo sẵn giọng đọc từng đoạn).

export type ProblemKind = 'add' | 'sub' | 'more' | 'less' | 'mul' | 'div';

export interface Problem {
  kind: ProblemKind;
  /** Đề bài, {A} {B} là tên bé, {o} là đồ vật, {c} là đồ đựng (hộp, đĩa…); số được chèn vào giữa các phần */
  parts: [string, string, string];
}

export interface Thing {
  o: string;
  c: string;
  pic: string;
}

export const THINGS: Thing[] = [
  { o: 'cái kẹo', c: 'hộp', pic: '🍬' },
  { o: 'quả táo', c: 'đĩa', pic: '🍎' },
  { o: 'viên bi', c: 'túi', pic: '🔵' },
  { o: 'bông hoa', c: 'lọ', pic: '🌸' },
  { o: 'quyển truyện', c: 'chồng', pic: '📚' },
  { o: 'con cá', c: 'bể', pic: '🐟' },
];

export const NAMES: [string, string][] = [
  ['Nic', 'Ny'],
  ['Ny', 'Nic'],
];

export const PROBLEMS: Problem[] = [
  { kind: 'add', parts: ['{A} có', '{o}, {B} cho {A} thêm', '{o}. Hỏi {A} có tất cả bao nhiêu {o}?'] },
  { kind: 'sub', parts: ['{A} có', '{o}, {A} cho {B}', '{o}. Hỏi {A} còn lại bao nhiêu {o}?'] },
  { kind: 'more', parts: ['{A} có', '{o}, {B} có nhiều hơn {A}', '{o}. Hỏi {B} có bao nhiêu {o}?'] },
  { kind: 'less', parts: ['{A} có', '{o}, {B} có ít hơn {A}', '{o}. Hỏi {B} có bao nhiêu {o}?'] },
  { kind: 'mul', parts: ['Mỗi {c} có', '{o}. Hỏi', '{c} như thế có tất cả bao nhiêu {o}?'] },
  { kind: 'div', parts: ['Có', '{o} chia đều vào', '{c}. Hỏi mỗi {c} có bao nhiêu {o}?'] },
];

export const fillProblem = (s: string, [A, B]: [string, string], t: Thing) =>
  s.replaceAll('{A}', A).replaceAll('{B}', B).replaceAll('{o}', t.o).replaceAll('{c}', t.c);

/** Mọi đoạn chữ có thể có của một đề (để tạo giọng đọc) */
export function problemParts(p: Problem): string[] {
  const out: string[] = [];
  for (const names of NAMES) for (const t of THINGS) for (const s of p.parts) out.push(fillProblem(s, names, t));
  return out;
}
