// Mọi câu máy đọc trong môn Toán. Script tạo giọng đọc dùng danh sách này (xem mathPhrases()).
import { readNumber } from './numbers';
import { PROBLEMS, problemParts } from './problems';
import type { ShapeId } from './types';

export const T = {
  calc: 'Tính nhẩm nào!',
  plus: 'cộng',
  minus: 'trừ',
  times: 'nhân',
  div: 'chia',
  eqWhat: 'bằng mấy?',
  eq: 'bằng',
  what: 'mấy',
  missing: 'Số nào còn thiếu?',
  listenCalc: 'Nghe phép tính rồi chọn kết quả nhé!',
  listenNum: 'Nghe rồi chọn số đúng nhé!',
  count: 'Đếm xem có bao nhiêu?',
  countGroups: 'Có tất cả bao nhiêu?',
  compare: 'Chọn dấu lớn hơn, bé hơn hay bằng nhé!',
  seq: 'Số nào còn thiếu trong dãy số?',
  blocks: 'Đây là số nào?',
  clock: 'Đồng hồ chỉ mấy giờ?',
  shape: 'Đây là hình gì?',
  ruler: 'Đồ vật này dài bao nhiêu xăng-ti-mét?',
  polyline: 'Độ dài đường gấp khúc là bao nhiêu?',
  perimeter: 'Chu vi của hình là bao nhiêu?',
  area: 'Diện tích của hình là bao nhiêu?',
  money: 'Có tất cả bao nhiêu tiền?',
  fraction: 'Đã tô màu một phần mấy của hình?',
  fractionOf: 'Tính nhanh nào!',
  roman: 'Số La Mã này là số mấy?',
  convert: 'Đổi đơn vị đo nào!',
  unitPick: 'Chọn đơn vị đo phù hợp nhé!',
  today: 'Hôm nay là',
  tomorrow: 'Ngày mai là thứ mấy?',
  yesterday: 'Hôm qua là thứ mấy?',
  monthDays: 'có bao nhiêu ngày?',
  oneOver: 'một phần',
  of: 'của',
  isHowMuch: 'là bao nhiêu?',
} as const;

export const SHAPE_NAME: Record<ShapeId, string> = {
  circle: 'Hình tròn',
  square: 'Hình vuông',
  triangle: 'Hình tam giác',
  rect: 'Hình chữ nhật',
  quad: 'Hình tứ giác',
  cube: 'Khối lập phương',
  box: 'Khối hộp chữ nhật',
};

/** Câu hỏi đếm hình: "Có bao nhiêu hình tam giác?" */
export const countShapeAsk = (s: ShapeId) => `Có bao nhiêu ${SHAPE_NAME[s].toLowerCase()}?`;

export const DAYS = ['Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy', 'Chủ Nhật'];
export const MONTHS = [
  'Tháng Một',
  'Tháng Hai',
  'Tháng Ba',
  'Tháng Tư',
  'Tháng Năm',
  'Tháng Sáu',
  'Tháng Bảy',
  'Tháng Tám',
  'Tháng Chín',
  'Tháng Mười',
  'Tháng Mười Một',
  'Tháng Mười Hai',
];
export const MONTH_DAYS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

/** Chọn đơn vị đo phù hợp */
export const UNIT_PICKS: { text: string; pic: string; answer: string; options: string[] }[] = [
  { text: 'Quả dưa hấu nặng khoảng 3 …', pic: '🍉', answer: 'kg', options: ['kg', 'l', 'cm', 'm'] },
  { text: 'Bao gạo nặng khoảng 10 …', pic: '🌾', answer: 'kg', options: ['kg', 'l', 'cm', 'm'] },
  { text: 'Can nước chứa khoảng 5 …', pic: '🪣', answer: 'l', options: ['l', 'kg', 'cm', 'm'] },
  { text: 'Chai sữa chứa khoảng 1 …', pic: '🍼', answer: 'l', options: ['l', 'kg', 'cm', 'km'] },
  { text: 'Cái bút chì dài khoảng 15 …', pic: '✏️', answer: 'cm', options: ['cm', 'm', 'km', 'kg'] },
  { text: 'Cửa lớp học cao khoảng 2 …', pic: '🚪', answer: 'm', options: ['m', 'cm', 'km', 'l'] },
  {
    text: 'Quãng đường từ Hà Nội đến Hải Phòng dài khoảng 100 …',
    pic: '🛣️',
    answer: 'km',
    options: ['km', 'm', 'cm', 'kg'],
  },
  { text: 'Con mèo nặng khoảng 4 …', pic: '🐈', answer: 'kg', options: ['kg', 'g', 'l', 'm'] },
  { text: 'Quả trứng gà nặng khoảng 50 …', pic: '🥚', answer: 'g', options: ['g', 'kg', 'ml', 'cm'] },
  { text: 'Lọ thuốc nhỏ mắt chứa khoảng 10 …', pic: '💧', answer: 'ml', options: ['ml', 'l', 'g', 'mm'] },
  { text: 'Con kiến dài khoảng 5 …', pic: '🐜', answer: 'mm', options: ['mm', 'cm', 'm', 'g'] },
];

/** Đổi đơn vị: [đơn vị lớn, đơn vị nhỏ, tỉ lệ, lớp] */
export const CONVERSIONS: [string, string, number, 2 | 3][] = [
  ['dm', 'cm', 10, 2],
  ['m', 'dm', 10, 2],
  ['m', 'cm', 100, 2],
  ['km', 'm', 1000, 2],
  ['cm', 'mm', 10, 3],
  ['kg', 'g', 1000, 3],
  ['l', 'ml', 1000, 3],
];

/** Toàn bộ câu máy đọc môn Toán (để tạo sẵn file giọng đọc) */
export function mathPhrases(): string[] {
  const out = new Set<string>(Object.values(T));
  for (let n = 0; n <= 1000; n++) out.add(readNumber(n));
  Object.values(SHAPE_NAME).forEach((s) => out.add(s));
  (Object.keys(SHAPE_NAME) as ShapeId[]).forEach((s) => out.add(countShapeAsk(s)));
  DAYS.forEach((d) => out.add(d));
  MONTHS.forEach((m) => out.add(m));
  UNIT_PICKS.forEach((u) => out.add(u.text));
  for (const p of PROBLEMS) problemParts(p).forEach((s) => out.add(s));
  return [...out];
}
