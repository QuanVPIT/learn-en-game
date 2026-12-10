// Lớp 1 – Ôn tập Học kì 1, lấy đúng theo đề cương "Nội dung ôn tập Tiếng Anh lớp 1" (Unit 1–8):
// từ trọng tâm + mẫu câu cần nhớ của từng unit, và phần Nói (Part 3: trả lời câu hỏi của cô giáo).
import { topic, type RawWord } from './make';
import type { Word } from './types';

const SECTION = 'Ôn tập Học kì 1';

interface Unit {
  id: string;
  no: number;
  letter: string;
  title: string;
  vi: string;
  icon: string;
  color: string;
  /** Mẫu câu cần nhớ của unit, thay từ trọng tâm vào */
  sentence: (w: Word) => string;
  words: RawWord[];
}

const UNITS: Unit[] = [
  {
    id: 'hk1-u1',
    no: 1,
    letter: 'Bb',
    title: 'In the school playground',
    vi: 'Sân chơi ở trường',
    icon: '⚽',
    color: '#7bdff2',
    // Mẫu câu Unit 1 là lời chào: "Hi, I'm Bill." – "Bye, Bill." (không thay từ vào được)
    sentence: () => 'Bye, Bill.',
    words: [
      ['ball', 'quả bóng', '⚽'],
      ['bike', 'xe đạp', '🚲'],
      ['book', 'quyển sách', '📕'],
    ],
  },
  {
    id: 'hk1-u2',
    no: 2,
    letter: 'Cc',
    title: 'In the dining room',
    vi: 'Phòng ăn',
    icon: '🎂',
    color: '#ffc75f',
    sentence: (w) => `I have a ${w.en}.`,
    words: [
      ['cake', 'bánh ngọt', '🎂'],
      ['car', 'ô tô', '🚗'],
      ['cat', 'con mèo', '🐱'],
      ['cup', 'cái cốc', '🥤'],
    ],
  },
  {
    id: 'hk1-u3',
    no: 3,
    letter: 'Aa',
    title: 'At the street market',
    vi: 'Ở chợ phiên',
    icon: '🎒',
    color: '#b8f2a6',
    sentence: (w) => `This is my ${w.en}.`,
    words: [
      ['apple', 'quả táo', '🍎'],
      ['bag', 'cái cặp', '🎒'],
      ['can', 'cái lon', '🥫'],
      ['hat', 'cái mũ', '👒'],
    ],
  },
  {
    id: 'hk1-u4',
    no: 4,
    letter: 'Dd',
    title: 'In the bedroom',
    vi: 'Phòng ngủ',
    icon: '🐶',
    color: '#ffb4a2',
    sentence: (w) => `This is a ${w.en}.`,
    words: [
      ['desk', 'cái bàn học', '🗄️'],
      ['dog', 'con chó', '🐶'],
      ['door', 'cái cửa', '🚪'],
      ['duck', 'con vịt', '🦆'],
    ],
  },
  {
    id: 'hk1-u5',
    no: 5,
    letter: 'Ii',
    title: 'At the fish and chip shop',
    vi: 'Cửa hàng cá và khoai tây chiên',
    icon: '🍟',
    color: '#b8a1ff',
    sentence: (w) => `I like ${w.en}.`,
    words: [
      ['chicken', 'thịt gà', '🍗', 'chicken'],
      ['chips', 'khoai tây chiên', '🍟', 'chips'],
      ['fish', 'cá', '🐟', 'fish'],
      ['milk', 'sữa', '🥛', 'milk'],
    ],
  },
  {
    id: 'hk1-u6',
    no: 6,
    letter: 'Ee',
    title: 'In the classroom',
    vi: 'Trong lớp học',
    icon: '✏️',
    color: '#ff8fab',
    sentence: (w) => (w.en === 'red' ? "It's a red pen." : `It's a red ${w.en}.`),
    words: [
      ['bell', 'cái chuông', '🔔'],
      ['pen', 'bút mực', '🖊️'],
      ['pencil', 'bút chì', '✏️'],
      ['red', 'màu đỏ', '🔴', 'red'],
    ],
  },
  {
    id: 'hk1-u7',
    no: 7,
    letter: 'Gg',
    title: 'In the garden',
    vi: 'Trong khu vườn',
    icon: '🌷',
    color: '#a0e7e5',
    sentence: (w) => `There's a ${w.en}.`,
    words: [
      ['garden', 'khu vườn', '🌷'],
      ['gate', 'cái cổng', '🚧'],
      ['girl', 'bạn gái', '👧'],
      ['goat', 'con dê', '🐐'],
    ],
  },
  {
    id: 'hk1-u8',
    no: 8,
    letter: 'Hh',
    title: 'In the park',
    vi: 'Trong công viên',
    icon: '🐴',
    color: '#ffc6ff',
    sentence: (w) => (w.en === 'horse' ? 'Touch your hair.' : `Touch your ${w.en}.`),
    words: [
      ['hair', 'tóc', '💇', 'hair'],
      ['hand', 'bàn tay', '✋', 'hand'],
      ['head', 'cái đầu', '🙆', 'head'],
      ['horse', 'con ngựa', '🐴'],
    ],
  },
];

const unitTopics = UNITS.map((u) =>
  topic({
    id: u.id,
    grade: 1,
    icon: u.icon,
    title: u.title,
    vi: `Unit ${u.no} · Âm ${u.letter} — ${u.vi}`,
    color: u.color,
    sentence: u.sentence,
    // Unit 1: chào hỏi "Hi, I'm Bill." – "Bye, Bill."
    ask: u.no === 1 ? "Hi, I'm Bill." : undefined,
    words: u.words,
    section: SECTION,
  }),
);

/** Part 3 – Answer the personal questions (câu hỏi đúng theo đề cương, kèm câu trả lời ngắn mẫu) */
const ASK: Record<string, string> = {
  'Yes, I do.': 'Do you like chicken?',
  'My name is Nic.': "What's your name?",
  "I'm fine, thank you.": 'How are you?',
  "I'm six.": 'How old are you?',
};

export const GRADE1_HK1 = [
  ...unitTopics,
  topic({
    id: 'hk1-talk',
    grade: 1,
    icon: '💬',
    title: 'Answer the questions',
    vi: 'Nói: trả lời câu hỏi của cô giáo',
    color: '#ffd166',
    sentence: (w) => w.en,
    ask: (w) => ASK[w.en],
    words: [
      ['Yes, I do.', 'Bạn có thích thịt gà không? – Có.', '🍗', 'Yes, I do.'],
      ['My name is Nic.', 'Bạn tên là gì? – Mình tên là Nic.', '📛', 'My name is Nic.'],
      ["I'm fine, thank you.", 'Bạn có khỏe không? – Mình khỏe, cảm ơn.', '😊', "I'm fine, thank you."],
      ["I'm six.", 'Bạn bao nhiêu tuổi? – Mình sáu tuổi.', '🎂', "I'm six."],
    ],
    section: SECTION,
    acts: ['learn', 'qna', 'speakSentence'],
    qnaSelf: true,
  }),
];
