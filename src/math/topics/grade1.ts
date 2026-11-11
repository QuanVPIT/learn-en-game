// Toán lớp 1 — theo mạch chủ đề sách Kết nối tri thức với cuộc sống
import {
  pickAdd,
  pickAddSub,
  qBlocks,
  qClock,
  qCompareCalc,
  qCompareNums,
  qCount,
  qCountShapes,
  qDays,
  qListenCalc,
  qListenNum,
  qMissing,
  qQuick,
  qRuler,
  qSeq,
  qShape,
  qWordMix,
} from '../gen';
import type { MathTopic } from '../types';

const t = (x: Omit<MathTopic, 'subject' | 'grade'>): MathTopic => ({ subject: 'math', grade: 1, ...x });

export const MATH_GRADE1: MathTopic[] = [
  t({
    id: 'm1-num10',
    icon: '🔢',
    title: 'Các số từ 0 đến 10',
    vi: 'Đếm, đọc, so sánh số',
    color: '#ff8fab',
    gens: {
      mCount: () => qCount(10),
      mListen: () => qListenNum(10),
      mCompare: () => qCompareNums(10),
      mMissing: () => qSeq(10),
    },
  }),
  t({
    id: 'm1-shapes',
    icon: '🔺',
    title: 'Hình phẳng & hình khối',
    vi: 'Tròn, vuông, tam giác, chữ nhật, khối',
    color: '#ffc75f',
    gens: {
      mShape: () => qShape(['circle', 'square', 'triangle', 'rect', 'cube', 'box']),
      mCount: () => qCountShapes(['circle', 'square', 'triangle', 'rect']),
    },
  }),
  t({
    id: 'm1-add10',
    icon: '➕',
    title: 'Cộng, trừ trong phạm vi 10',
    vi: 'Phép cộng, phép trừ',
    color: '#7bdff2',
    gens: {
      mQuick: () => qQuick(pickAddSub(10, 'any', 0)),
      mListen: () => qListenCalc(pickAddSub(10, 'any', 0)),
      mMissing: () => qMissing(pickAddSub(10, 'any', 1)),
      mCompare: () => qCompareCalc(pickAddSub(10, 'any', 0)),
      mWord: qWordMix(['add', 'sub'], 10),
    },
  }),
  t({
    id: 'm1-num100',
    icon: '💯',
    title: 'Các số đến 100',
    vi: 'Chục và đơn vị, so sánh',
    color: '#b8f2a6',
    gens: {
      mListen: () => qListenNum(100, 11),
      mCount: () => qBlocks(99),
      mCompare: () => qCompareNums(100, 10),
      mMissing: () => qSeq(100, [1, 2, 5, 10]),
    },
  }),
  t({
    id: 'm1-length',
    icon: '📏',
    title: 'Độ dài và đo độ dài',
    vi: 'Đo bằng xăng-ti-mét',
    color: '#b8a1ff',
    gens: {
      mMeasure: qRuler,
    },
  }),
  t({
    id: 'm1-add100',
    icon: '🧮',
    title: 'Cộng, trừ trong phạm vi 100',
    vi: 'Không nhớ',
    color: '#ffb4a2',
    gens: {
      mQuick: () => qQuick(Math.random() < 0.5 ? pickAdd(99, 'no', 1) : pickAddSub(99, 'no', 1)),
      mListen: () => qListenCalc(pickAddSub(99, 'no', 10)),
      mMissing: () => qMissing(pickAddSub(99, 'no', 1)),
      mCompare: () => qCompareCalc(pickAddSub(99, 'no', 1)),
      mWord: qWordMix(['add', 'sub', 'more', 'less'], 99),
    },
  }),
  t({
    id: 'm1-time',
    icon: '🕐',
    title: 'Xem giờ, ngày trong tuần',
    vi: 'Giờ đúng, các ngày trong tuần',
    color: '#a0e7e5',
    gens: {
      mClock: () => qClock([0]),
      mWord: qDays,
    },
  }),
];
