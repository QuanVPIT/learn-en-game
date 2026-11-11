// Môn Toán: chủ đề lớp 1–3 và các trò chơi
import type { Activity } from '../data/types';
import { MATH_GRADE1 } from './topics/grade1';
import { MATH_GRADE2 } from './topics/grade2';
import { MATH_GRADE3 } from './topics/grade3';
import type { MathActId, MathTopic } from './types';

export * from './types';

export const MATH_TOPICS: MathTopic[] = [...MATH_GRADE1, ...MATH_GRADE2, ...MATH_GRADE3];

export const MATH_ACTIVITIES: Activity[] = [
  { id: 'mCount', icon: '👀', title: 'Đếm hình', skill: 'Quan sát', color: '#ffd166' },
  { id: 'mListen', icon: '🎧', title: 'Nghe chọn số', skill: 'Nghe', color: '#7bdff2' },
  { id: 'mQuick', icon: '⚡', title: 'Tính nhanh', skill: 'Tính nhẩm', color: '#ffb4a2' },
  { id: 'mMissing', icon: '🧩', title: 'Điền số thiếu', skill: 'Suy luận', color: '#b8a1ff' },
  { id: 'mCompare', icon: '⚖️', title: 'So sánh', skill: '> < =', color: '#b8f2a6' },
  { id: 'mWord', icon: '📖', title: 'Toán đố', skill: 'Đọc hiểu', color: '#ffc6ff' },
  { id: 'mClock', icon: '🕐', title: 'Xem đồng hồ', skill: 'Thời gian', color: '#a0e7e5' },
  { id: 'mShape', icon: '🔷', title: 'Hình học', skill: 'Nhận biết', color: '#ffc75f' },
  { id: 'mMeasure', icon: '📏', title: 'Đo lường', skill: 'Đơn vị', color: '#8ce99a' },
  { id: 'challenge', icon: '🏆', title: 'Thử thách', skill: 'Tổng hợp', color: '#ff9f43' },
];

/** Trò chơi có trong một chủ đề (Thử thách khi có từ 2 trò trở lên) */
export function mathActivitiesFor(t: MathTopic) {
  const own = MATH_ACTIVITIES.filter((a) => a.id !== 'challenge' && t.gens[a.id as MathActId]);
  return own.length > 1 ? [...own, MATH_ACTIVITIES.find((a) => a.id === 'challenge')!] : own;
}

/** Số giây gấp mấy lần mức cơ bản (câu tính toán / đọc đề cần lâu hơn) */
export const MATH_TIME: Record<MathActId, number> = {
  mCount: 1,
  mListen: 1,
  mCompare: 1,
  mShape: 1,
  mQuick: 2,
  mMissing: 2,
  mClock: 2,
  mMeasure: 2,
  mWord: 3,
};
export { mathPhrases } from './phrases';
