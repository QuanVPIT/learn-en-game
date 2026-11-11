// Đọc số bằng tiếng Việt và các hàm số học nhỏ.

const D = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín'];

function under100(n: number): string {
  if (n < 10) return D[n];
  const t = Math.floor(n / 10);
  const u = n % 10;
  const head = t === 1 ? 'mười' : `${D[t]} mươi`;
  if (u === 0) return head;
  if (u === 5) return `${head} lăm`;
  if (t > 1 && u === 1) return `${head} mốt`;
  if (t > 1 && u === 4) return `${head} tư`;
  return `${head} ${D[u]}`;
}

function under1000(n: number): string {
  if (n < 100) return under100(n);
  const h = Math.floor(n / 100);
  const r = n % 100;
  if (r === 0) return `${D[h]} trăm`;
  return r < 10 ? `${D[h]} trăm linh ${D[r]}` : `${D[h]} trăm ${under100(r)}`;
}

/** Đọc số (0 → 999 999): 25 → "hai mươi lăm", 105 → "một trăm linh năm", 2005 → "hai nghìn không trăm linh năm" */
export function readNumber(n: number): string {
  if (n < 1000) return under1000(n);
  const th = Math.floor(n / 1000);
  const r = n % 1000;
  const head = `${readNumber(th)} nghìn`;
  if (r === 0) return head;
  if (r < 10) return `${head} không trăm linh ${D[r]}`;
  if (r < 100) return `${head} không trăm ${under100(r)}`;
  return `${head} ${under1000(r)}`;
}

/** Viết số có dấu chấm ngăn hàng nghìn: 12500 → "12.500" */
export const fmt = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');

export const rnd = (a: number, b: number) => a + Math.floor(Math.random() * (b - a + 1));

const ROMAN: [number, string][] = [
  [10, 'X'],
  [9, 'IX'],
  [5, 'V'],
  [4, 'IV'],
  [1, 'I'],
];

/** Số La Mã (1 → 39) */
export function roman(n: number): string {
  let out = '';
  for (const [v, s] of ROMAN)
    while (n >= v) {
      out += s;
      n -= v;
    }
  return out;
}
