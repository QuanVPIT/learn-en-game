// Toán lớp 2 — theo mạch chủ đề sách Kết nối tri thức với cuộc sống
import {
  pickAddSub,
  pickMul,
  pickMulDiv,
  qBlocks,
  qClock,
  qCompareCalc,
  qCompareNums,
  qConvert,
  qCountShapes,
  qGroups,
  qListenCalc,
  qListenNum,
  qMissing,
  qMoney,
  qMonth,
  qPolyline,
  qQuick,
  qSeq,
  qShape,
  qUnitCalc,
  qUnitPick,
  qWordMix,
} from '../gen';
import { pick } from '../../lib/random';
import type { MathTopic } from '../types';

const t = (x: Omit<MathTopic, 'subject' | 'grade'>): MathTopic => ({ subject: 'math', grade: 2, ...x });

export const MATH_GRADE2: MathTopic[] = [
  t({
    id: 'm2-add20',
    icon: '➕',
    title: 'Cộng, trừ trong phạm vi 20',
    vi: 'Qua 10 (có nhớ)',
    color: '#7bdff2',
    gens: {
      mQuick: () => qQuick(pickAddSub(20, 'yes', 2)),
      mListen: () => qListenCalc(pickAddSub(20, 'yes', 2)),
      mMissing: () => qMissing(pickAddSub(20, 'yes', 2)),
      mCompare: () => qCompareCalc(pickAddSub(20, 'any', 2)),
      mWord: qWordMix(['add', 'sub', 'more', 'less'], 20),
    },
  }),
  t({
    id: 'm2-mass',
    icon: '⚖️',
    title: 'Ki-lô-gam và lít',
    vi: 'Khối lượng, dung tích',
    color: '#ffc75f',
    gens: {
      mMeasure: () => (Math.random() < 0.5 ? qUnitCalc(pick(['kg', 'l']), 20) : qUnitPick(2)),
    },
  }),
  t({
    id: 'm2-add100',
    icon: '🧮',
    title: 'Cộng, trừ có nhớ trong phạm vi 100',
    vi: 'Đặt tính rồi tính',
    color: '#ffb4a2',
    gens: {
      mQuick: () => qQuick(pickAddSub(100, 'yes', 5)),
      mMissing: () => qMissing(pickAddSub(100, 'yes', 5)),
      mCompare: () => qCompareCalc(pickAddSub(100, 'any', 5)),
      mWord: qWordMix(['add', 'sub', 'more', 'less'], 100),
    },
  }),
  t({
    id: 'm2-shapes',
    icon: '🔷',
    title: 'Hình phẳng, đường gấp khúc',
    vi: 'Tứ giác, độ dài đường gấp khúc',
    color: '#b8a1ff',
    gens: {
      mShape: () => qShape(['circle', 'square', 'triangle', 'rect', 'quad']),
      mCount: () => qCountShapes(['triangle', 'quad', 'circle']),
      mMeasure: qPolyline,
    },
  }),
  t({
    id: 'm2-time',
    icon: '🕑',
    title: 'Giờ, phút, ngày, tháng',
    vi: 'Xem đồng hồ, xem lịch',
    color: '#a0e7e5',
    gens: {
      mClock: () => qClock([0, 15, 30]),
      mWord: qMonth,
    },
  }),
  t({
    id: 'm2-mul25',
    icon: '✖️',
    title: 'Phép nhân, phép chia',
    vi: 'Bảng nhân, bảng chia 2 và 5',
    color: '#ff8fab',
    gens: {
      mCount: () => qGroups([2, 5]),
      mQuick: () => qQuick(pickMulDiv([2, 5])),
      mListen: () => qListenCalc(pickMul([2, 5])),
      mMissing: () => qMissing(pickMulDiv([2, 5])),
      mWord: qWordMix(['mul', 'div'], 50, [2, 5]),
    },
  }),
  t({
    id: 'm2-num1000',
    icon: '🏰',
    title: 'Các số trong phạm vi 1000',
    vi: 'Trăm, chục, đơn vị',
    color: '#b8f2a6',
    gens: {
      mListen: () => qListenNum(1000, 100),
      mCount: () => qBlocks(999),
      mCompare: () => qCompareNums(1000, 100),
      mMissing: () => qSeq(1000, [1, 10, 100]),
    },
  }),
  t({
    id: 'm2-length',
    icon: '📐',
    title: 'Đề-xi-mét, mét, ki-lô-mét',
    vi: 'Đơn vị đo độ dài',
    color: '#ffd166',
    gens: {
      mMeasure: () => (Math.random() < 0.6 ? qConvert(2) : qUnitPick(2)),
    },
  }),
  t({
    id: 'm2-add1000',
    icon: '🚀',
    title: 'Cộng, trừ trong phạm vi 1000',
    vi: 'Số có ba chữ số',
    color: '#c3b6ff',
    gens: {
      mQuick: () => qQuick(pickAddSub(1000, 'any', 10)),
      mMissing: () => qMissing(pickAddSub(1000, 'no', 10)),
      mCompare: () => qCompareCalc(pickAddSub(1000, 'any', 10)),
      mWord: qWordMix(['add', 'sub', 'more', 'less'], 1000),
    },
  }),
  t({
    id: 'm2-money',
    icon: '💵',
    title: 'Tiền Việt Nam',
    vi: '100, 200, 500, 1000 đồng',
    color: '#8ce99a',
    gens: {
      mMeasure: () => qMoney([100, 200, 500, 1000]),
    },
  }),
];
