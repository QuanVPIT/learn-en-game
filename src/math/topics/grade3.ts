// Toán lớp 3 — theo mạch chủ đề sách Kết nối tri thức với cuộc sống
import {
  pickAddSub,
  pickDivBig,
  pickMul,
  pickMulBig,
  pickMulDiv,
  qClock,
  qCompareCalc,
  qCompareNums,
  qConvert,
  qFraction,
  qFractionOf,
  qGroups,
  qListenCalc,
  qListenNum,
  qMissing,
  qMoney,
  qMonth,
  qQuick,
  qRect,
  qRoman,
  qSeq,
  qUnitPick,
  qWordMix,
} from '../gen';
import type { MathTopic } from '../types';

const t = (x: Omit<MathTopic, 'subject' | 'grade'>): MathTopic => ({ subject: 'math', grade: 3, ...x });

const tables = (list: number[], id: string, icon: string, color: string): MathTopic =>
  t({
    id,
    icon,
    title: `Bảng nhân, chia ${list.join(', ')}`,
    vi: 'Học thuộc bảng',
    color,
    gens: {
      mCount: () => qGroups(list),
      mQuick: () => qQuick(pickMulDiv(list)),
      mListen: () => qListenCalc(pickMul(list)),
      mMissing: () => qMissing(pickMulDiv(list)),
      mWord: qWordMix(['mul', 'div'], 90, list),
    },
  });

export const MATH_GRADE3: MathTopic[] = [
  tables([3, 4], 'm3-tab34', '✖️', '#ff8fab'),
  tables([6, 7], 'm3-tab67', '🎯', '#ffb4a2'),
  tables([8, 9], 'm3-tab89', '🧠', '#ff9f43'),
  t({
    id: 'm3-fraction',
    icon: '🍕',
    title: 'Một phần mấy',
    vi: '1/2, 1/3, … 1/9',
    color: '#ffc75f',
    gens: {
      mShape: () => qFraction(9),
      mQuick: qFractionOf,
    },
  }),
  t({
    id: 'm3-muldiv100',
    icon: '🧮',
    title: 'Nhân, chia trong phạm vi 100',
    vi: 'Số có hai chữ số với số có một chữ số',
    color: '#7bdff2',
    gens: {
      mQuick: () => qQuick(Math.random() < 0.5 ? pickMulBig(99) : pickDivBig(99)),
      mMissing: () => qMissing(pickMulBig(99)),
      mCompare: () => qCompareCalc(pickMulBig(99)),
    },
  }),
  t({
    id: 'm3-units',
    icon: '🌡️',
    title: 'Mi-li-mét, gam, mi-li-lít',
    vi: 'Một số đơn vị đo',
    color: '#a0e7e5',
    gens: {
      mMeasure: () => (Math.random() < 0.6 ? qConvert(3) : qUnitPick(3)),
    },
  }),
  t({
    id: 'm3-muldiv1000',
    icon: '🚀',
    title: 'Nhân, chia trong phạm vi 1000',
    vi: 'Số có ba chữ số với số có một chữ số',
    color: '#b8a1ff',
    gens: {
      mQuick: () => qQuick(Math.random() < 0.5 ? pickMulBig(999) : pickDivBig(999)),
      mMissing: () => qMissing(pickDivBig(999)),
      mWord: qWordMix(['mul', 'div'], 999, [3, 4, 5, 6, 7, 8, 9]),
    },
  }),
  t({
    id: 'm3-num10000',
    icon: '🏔️',
    title: 'Các số đến 10 000',
    vi: 'Đọc, so sánh số, số La Mã',
    color: '#b8f2a6',
    gens: {
      mListen: () => qListenNum(10000, 1000),
      mCompare: () => qCompareNums(10000, 1000),
      mMissing: () => qSeq(10000, [1, 10, 100, 1000]),
      mShape: () => qRoman(20),
    },
  }),
  t({
    id: 'm3-area',
    icon: '📐',
    title: 'Chu vi và diện tích',
    vi: 'Hình chữ nhật, hình vuông',
    color: '#ffd166',
    gens: {
      mMeasure: () => qRect(Math.random() < 0.5 ? 'perimeter' : 'area'),
    },
  }),
  t({
    id: 'm3-add10000',
    icon: '🏗️',
    title: 'Cộng, trừ trong phạm vi 10 000',
    vi: 'Số có bốn chữ số',
    color: '#c3b6ff',
    gens: {
      mQuick: () => qQuick(pickAddSub(10000, 'any', 100)),
      mMissing: () => qMissing(pickAddSub(10000, 'no', 100)),
      mCompare: () => qCompareCalc(pickAddSub(10000, 'any', 100)),
      mWord: qWordMix(['add', 'sub', 'more', 'less'], 10000),
    },
  }),
  t({
    id: 'm3-time',
    icon: '🕰️',
    title: 'Xem đồng hồ, tháng – năm',
    vi: 'Đến từng 5 phút',
    color: '#8ce99a',
    gens: {
      mClock: () => qClock([0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55]),
      mWord: qMonth,
    },
  }),
  t({
    id: 'm3-money',
    icon: '💰',
    title: 'Tiền Việt Nam',
    vi: 'Đến 100 000 đồng',
    color: '#ff9f43',
    gens: {
      mMeasure: () => qMoney([1000, 2000, 5000, 10000, 20000, 50000]),
    },
  }),
];
