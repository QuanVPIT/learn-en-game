// Tạo bộ câu hỏi cho một lượt chơi (mọi môn)
import { TOPICS, type Activity, type Lang, type SubjectId, type Topic, type Word } from '../data';
import { activitiesFor, blankOf, canSpell, dialog, fillBlank, sentenceUsable } from '../data/lessons';
import { levelOf, type LevelId } from '../data/levels';
import { findTopic, isMath, type AnyTopic } from '../data/subjects';
import type { QuestionType } from '../games/types';
import { MATH_TIME, type MathActId, type MathQ, type MathTopic } from '../math';
import { pick, shuffle } from '../lib/random';
import type { PlayerProgress } from './progress';

export const QUESTIONS = 8;

/** Một câu tiếng Anh: hỏi về một từ theo một kiểu chơi */
export interface EnItem {
  kind: 'en';
  topic: Topic;
  word: Word;
  type: QuestionType;
}

/** Một câu Toán (đã tạo sẵn đề) */
export interface MathItem {
  kind: 'math';
  topic: MathTopic;
  q: MathQ;
  type: MathActId;
}

export type QItem = EnItem | MathItem;

/** Khoá lưu trong Sổ ôn tập: từ tiếng Anh, hoặc cả đề Toán (dạng JSON) */
export const itemKey = (i: QItem) => (i.kind === 'en' ? i.word.en : JSON.stringify(i.q));

// ---------- Tiếng Anh ----------

/** Các kiểu câu có thể dùng với một chủ đề (dùng cho Thử thách / Sổ ôn tập) */
function mixedTypes(topic: Topic, word: Word, withBuild: boolean): QuestionType[] {
  const allowed = new Set(activitiesFor(topic).map((a) => a.id));
  const okSentence = sentenceUsable(topic, word);
  const types: QuestionType[] = ['listen', 'read'];
  if (okSentence) types.push('readSentence');
  if (withBuild && blankOf(topic, word)) types.push('sentence');
  if (withBuild && canSpell(word)) types.push('spell');
  if (allowed.has('fill') && fillBlank(topic, word)) types.push('fill');
  if (allowed.has('qna')) types.push('qna');
  return types;
}

function weakKeys(topicId: string, progress?: PlayerProgress) {
  return Object.values(progress?.review ?? {})
    .filter((r) => r.topicId === topicId)
    .map((r) => r.en);
}

function buildEnQueue(topic: Topic, activity: Activity, progress?: PlayerProgress): EnItem[] {
  const weak = new Set(weakKeys(topic.id, progress));
  let words = [
    ...shuffle(topic.words.filter((w) => weak.has(w.en))),
    ...shuffle(topic.words.filter((w) => !weak.has(w.en))),
  ];
  if (activity.id === 'spell' && words.some(canSpell)) words = words.filter(canSpell);
  if (activity.id === 'fill') words = words.filter((w) => fillBlank(topic, w));
  if (activity.id === 'sentence' || activity.id === 'speakSentence') {
    const ok = words.filter((w) => blankOf(topic, w));
    if (ok.length) words = ok;
  }
  while (words.length < QUESTIONS) words = words.concat(shuffle(words));

  return shuffle(words.slice(0, QUESTIONS)).map((word, k) => {
    let type = activity.id as QuestionType | 'challenge';
    if (type === 'read') type = k % 2 && sentenceUsable(topic, word) ? 'readSentence' : 'read';
    if (type === 'challenge') type = pick(mixedTypes(topic, word, true));
    if (type === 'spell' && !canSpell(word)) type = 'sentence';
    return { kind: 'en', topic, word, type: type as QuestionType };
  });
}

// ---------- Toán ----------

/** Đọc lại đề Toán đã lưu (trộn lại thứ tự đáp án) */
function parseMath(key: string): MathQ | null {
  try {
    const q = JSON.parse(key) as MathQ;
    return q && Array.isArray(q.options) && q.answer ? { ...q, options: shuffle(q.options) } : null;
  } catch {
    return null;
  }
}

/** Loại trò của một đề đã lưu: đoán theo cách hiển thị */
function guessType(topic: MathTopic, q: MathQ): MathActId {
  const ids = Object.keys(topic.gens) as MathActId[];
  if (q.visual.t === 'listen' && ids.includes('mListen')) return 'mListen';
  if (q.visual.t === 'clock' && ids.includes('mClock')) return 'mClock';
  if (q.visual.t === 'text' && ids.includes('mWord')) return 'mWord';
  return ids[0];
}

function buildMathQueue(topic: MathTopic, activity: Activity, progress?: PlayerProgress): MathItem[] {
  const ids = Object.keys(topic.gens) as MathActId[];
  const items: MathItem[] = [];
  const seen = new Set<string>();
  // Ưu tiên tối đa 3 câu bé hay sai (đúng trò đang chơi)
  for (const key of shuffle(weakKeys(topic.id, progress))) {
    const q = parseMath(key);
    if (!q || items.length >= 3) continue;
    const type = guessType(topic, q);
    if (activity.id !== 'challenge' && type !== activity.id) continue;
    seen.add(q.label);
    items.push({ kind: 'math', topic, q, type });
  }
  while (items.length < QUESTIONS) {
    const type = activity.id === 'challenge' ? pick(ids) : (activity.id as MathActId);
    const gen = topic.gens[type] ?? topic.gens[ids[0]]!;
    // Tránh lặp đề trong cùng lượt (thử vài lần)
    let q = gen();
    for (let k = 0; k < 6 && seen.has(q.label); k++) q = gen();
    seen.add(q.label);
    items.push({ kind: 'math', topic, q, type });
  }
  return shuffle(items);
}

// ---------- Chung ----------

/** 8 câu cho một trò; ưu tiên các câu bé hay sai (trong sổ ôn tập) */
export function buildQueue(topic: AnyTopic, activity: Activity, progress?: PlayerProgress): QItem[] {
  return isMath(topic) ? buildMathQueue(topic, activity, progress) : buildEnQueue(topic, activity, progress);
}

/** Sổ ôn tập của một môn: các câu bé hay sai nhất */
export function buildReviewQueue(progress: PlayerProgress, subject: SubjectId = 'en'): QItem[] {
  return Object.values(progress.review)
    .sort((a, b) => b.wrong - a.wrong)
    .map((r): QItem | null => {
      const topic = findTopic(r.topicId);
      if (!topic) return null;
      if (isMath(topic)) {
        if (subject !== 'math') return null;
        const q = parseMath(r.en);
        return q ? { kind: 'math', topic, q, type: guessType(topic, q) } : null;
      }
      if (subject !== 'en') return null;
      const word = topic.words.find((w) => w.en === r.en);
      return word ? { kind: 'en', topic, word, type: pick(mixedTypes(topic, word, false)) } : null;
    })
    .filter((x): x is QItem => !!x)
    .slice(0, QUESTIONS);
}

/** Số câu trong sổ ôn tập của một môn */
export const reviewCount = (progress: PlayerProgress, subject: SubjectId) =>
  Object.values(progress.review).filter((r) => {
    const t = findTopic(r.topicId);
    return t && (isMath(t) ? 'math' : 'en') === subject;
  }).length;

const BUILD_TYPES: string[] = ['spell', 'sentence', 'speak', 'speakSentence'];

/** Số giây cho một câu: tiếng Anh ghép / xếp / nói gấp 3; Toán theo từng trò */
export function secondsFor(type: QuestionType | MathActId, level: LevelId) {
  const base = levelOf(level).seconds;
  if (type in MATH_TIME) return base * MATH_TIME[type as MathActId];
  return base * (BUILD_TYPES.includes(type) ? 3 : 1);
}

/** Tóm tắt câu hỏi (không lộ đáp án) để báo câu sai ở màn kết quả */
export function promptOf(item: QItem): {
  pic?: string;
  text: string;
  audio?: { text: string; lang: Lang };
  say?: string[];
} {
  if (item.kind === 'math') return { text: item.q.label, say: item.q.say };
  const { topic, word } = item;
  const sentence = topic.sentence(word);
  switch (item.type) {
    case 'listen':
      return { text: 'Nghe từ rồi chọn hình', audio: { text: word.en, lang: 'en' } };
    case 'read':
      return { text: `Đọc từ: “${word.en}”` };
    case 'readSentence':
      return { text: `Đọc câu: “${sentence}”` };
    case 'spell':
      return { pic: word.pic, text: `Ghép chữ: ${word.vi}`, audio: { text: word.en, lang: 'en' } };
    case 'sentence':
      return { pic: word.pic, text: 'Nghe câu rồi xếp từ', audio: { text: sentence, lang: 'en' } };
    case 'fill': {
      const b = fillBlank(topic, word)!;
      return { pic: word.pic, text: `${b.before}____${b.after}` };
    }
    case 'qna': {
      const q2 = dialog(topic, word).q ?? sentence;
      return { pic: word.pic, text: q2, audio: { text: q2, lang: 'en' } };
    }
    case 'speak':
      return { pic: word.pic, text: `Nói từ: “${word.en}”` };
    case 'speakSentence':
      return { pic: word.pic, text: `Nói câu: “${sentence}”` };
  }
}

export { TOPICS };
