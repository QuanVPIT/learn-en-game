// Các môn học. Thêm môn mới: khai báo ở đây rồi thêm dữ liệu chủ đề + trò chơi của môn đó.
import { TOPICS } from './index';
import { MATH_TOPICS, mathActivitiesFor, type MathTopic } from '../math';
import { activitiesFor } from './lessons';
import type { Activity, Grade, SubjectId, Topic } from './types';

export interface Subject {
  id: SubjectId;
  name: string;
  /** Tên "thế giới" của môn */
  world: string;
  icon: string;
  /** Ảnh biểu tượng (public/img), có emoji dự phòng */
  img: string;
  grades: Grade[];
  /** Màu chủ đạo và màu đổ bóng */
  color: string;
  dark: string;
  /** Ba màu nền chuyển sắc */
  bg: [string, string, string];
}

export const SUBJECTS: Subject[] = [
  {
    id: 'en',
    name: 'Tiếng Anh',
    world: 'Đảo Chữ Cái',
    icon: '📖',
    img: 'icon-english',
    grades: [1, 2, 3, 4, 5],
    color: '#a35bff',
    dark: '#7432d6',
    bg: ['#c9b6ff', '#ffc4e1', '#9ee9ff'],
  },
  {
    id: 'math',
    name: 'Toán',
    world: 'Thành Phố Số',
    icon: '🧮',
    img: 'icon-math',
    grades: [1, 2, 3],
    color: '#ff8a1f',
    dark: '#d9650a',
    bg: ['#ffe08a', '#ffb98a', '#8ff0d6'],
  },
];

export const subjectOf = (id: SubjectId) => SUBJECTS.find((s) => s.id === id) ?? SUBJECTS[0];

/** Chủ đề của mọi môn */
export type AnyTopic = Topic | MathTopic;
export const isMath = (t: AnyTopic): t is MathTopic => 'gens' in t;
export const topicSubject = (t: AnyTopic): SubjectId => (isMath(t) ? 'math' : 'en');

export const topicsOf = (s: SubjectId): AnyTopic[] => (s === 'math' ? MATH_TOPICS : TOPICS);
export const findTopic = (id: string): AnyTopic | undefined =>
  TOPICS.find((t) => t.id === id) ?? MATH_TOPICS.find((t) => t.id === id);

/** Trò chơi của một chủ đề (môn nào cũng dùng được) */
export const activitiesOf = (t: AnyTopic): Activity[] => (isMath(t) ? mathActivitiesFor(t) : activitiesFor(t));

/** Số sao tối đa của một chủ đề (3 sao mỗi trò, trừ trò "Học từ") */
export const maxStars = (t: AnyTopic) => activitiesOf(t).filter((a) => a.id !== 'learn').length * 3;
