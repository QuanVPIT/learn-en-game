// Mọi câu máy nói (ngoài từ vựng). Script tạo giọng AI cũng đọc danh sách này.
import { TOPICS } from './index';
import { PLAYERS } from './players';
import { dialog } from './lessons';
import { BADGES } from './badges';
import type { Lang, Player, SubjectId } from './types';
import { MATH_TOPICS, mathPhrases } from '../math';

/** {n} = tên đầy đủ, {s} = tên ngắn */
export const fillName = (t: string, p: Player) => t.replaceAll('{n}', p.name).replaceAll('{s}', p.short);

export const PRAISES_COMMON = [
  'Ối giời ơi! {n} thông minh hơn cả cô giáo luôn!',
  'Vèo vèo! {n} làm nhanh như tên lửa!',
  'Chuẩn không cần chỉnh! {n} number one!',
  'Ha ha! {n} đúng rồi! Cả nhà vỗ tay bép bép!',
  'Đỉnh của chóp! {n} giỏi quá trời quá đất!',
  'Chú chuột nhắt đang nhảy múa ăn mừng cho {n} đấy!',
  'Úi chà chà! {n} giỏi thế này thì con mèo nhà bên cũng phải học theo!',
  'Tèn ten! {n} lại đúng nữa rồi, máy tính sắp hết lời khen luôn!',
];

/** Lời khen riêng theo môn */
export const PRAISES_SUBJECT: Record<SubjectId, string[]> = {
  en: ['Bố ơi mẹ ơi, {n} sắp thành giáo viên tiếng Anh rồi!'],
  math: [
    'Bố ơi mẹ ơi, {n} sắp thành nhà toán học rồi!',
    'Máy tính bỏ túi cũng phải chào thua {n}!',
    'Tính nhanh như chớp! {n} là thần đồng toán học!',
    'Một cộng một bằng hai, {n} giỏi nhất không ai bằng!',
  ],
};

export const PRAISES_OWN: Record<string, string[]> = {
  nic: [
    'Nic Sún Răng giỏi quá, cười một cái lộ cả răng sún luôn!',
    'Răng sún mà nói tiếng Anh chuẩn như người Mỹ! Nic Sún Răng ơi!',
    'Thưởng Nic Sún Răng một cái kẹo! À quên, sún răng rồi, thưởng cái ôm nhé!',
    'Nic Sún Răng siêu như siêu nhân, chỉ thiếu mỗi cái răng cửa thôi!',
    'Giỏi thế này thì bà tiên răng phải mang quà cho Nic Sún Răng rồi!',
    'Úi chà! Gió lùa qua răng sún cũng không cản được Nic Sún Răng!',
    'Răng mới mọc ra cũng phải ngoi lên khen Nic Sún Răng đấy!',
  ],
  ny: [
    'Ny Đen Đen giỏi quá! Đen đen mà sáng chói như ngôi sao luôn!',
    'Ai bảo đen đủi? Ny Đen Đen may mắn và giỏi nhất nhà!',
    'Sô cô la đen cũng không ngọt bằng Ny Đen Đen!',
    'Cả nhà phải đeo kính râm vì Ny Đen Đen tỏa sáng quá!',
    'Ny Đen Đen đúng rồi! Đen nhưng mà giỏi, giỏi ơi là giỏi!',
    'Hạt nhãn đen láy cũng phải ghen tị với Ny Đen Đen thông minh!',
    'Ny Đen Đen ơi, giỏi thế này thì mặt trời cũng phải xin chữ ký!',
  ],
};

export const PRAISES_EN = [
  'Great job, {s}!',
  'Super star, {s}!',
  'Wow! Awesome, {s}!',
  'Excellent, {s}!',
  'Well done, {s}!',
  'You are amazing, {s}!',
  'Fantastic, {s}!',
  'Nice work, {s}!',
];

/** Chê ngộ nghĩnh khi chọn sai */
export const TEASE_COMMON = [
  'Ối dồi ôi! {n} chọn trật lất rồi!',
  'Sai be bét rồi {n} ơi! Hì hì!',
  'Ui da, câu này mà {n} cũng trượt à? Lêu lêu!',
  'Ôi không! Con mèo nhà bên còn chọn đúng hơn {n} đấy!',
  'Trật rồi nha {n}! Lần sau mở to mắt ra nhé!',
  'Ối giời, {n} đi rửa mặt cho tỉnh rồi làm tiếp nào!',
  'Sai mất rồi! {n} lơ mơ như chú gà buổi sáng!',
];

export const TEASE_OWN: Record<string, string[]> = {
  nic: [
    'Ối, câu trả lời bay qua chỗ răng sún mất rồi! Nic Sún Răng sai rồi!',
    'Răng sún nên Nic Sún Răng cắn nhầm đáp án rồi kìa!',
  ],
  ny: ['Đen thôi đỏ quên đi! Ny Đen Đen sai rồi, hì hì!', 'Ny Đen Đen ơi, tắt đèn hay sao mà chọn nhầm thế!'],
};

/** Chê khi hết giờ */
export const TIMEOUT_TEASE = [
  'Hết giờ! {n} ngủ gật hả?',
  'Tích tắc tích tắc! {n} chậm như rùa bò rồi!',
  'Ối, đồng hồ chạy mất rồi! {n} nhanh tay lên nào!',
];

export const DONE: Record<1 | 2 | 3, string[]> = {
  3: ['Tuyệt cú mèo! Ba sao luôn! {n} giỏi nhất quả đất!', 'Ba ngôi sao lấp lánh! {n} đỉnh quá đi thôi!'],
  2: ['Hai ngôi sao! {n} giỏi lắm, chơi lại để lấy ba sao nào!', 'Hay lắm {n}! Thêm chút nữa là ba sao rồi!'],
  1: ['Một ngôi sao! {n} đã cố gắng rồi, mình luyện thêm nha!', 'Được một sao rồi! Chơi lại nào {n} ơi!'],
};

/** Lời khen ba sao riêng theo môn */
export const DONE_SUBJECT: Record<SubjectId, string> = {
  en: 'Ba ngôi sao! {n} là vua tiếng Anh luôn!',
  math: 'Ba ngôi sao! {n} là vua toán học luôn!',
};

export const DONE_OWN: Record<string, string> = {
  nic: 'Răng sún cũng phải cúi chào Nic Sún Răng!',
  ny: 'Ny Đen Đen sáng chói nhất hôm nay!',
};

/** Các câu dẫn dắt */
export const PROMPTS = {
  welcome: 'Xin chào các bé! Chào mừng đến với Bé Giỏi Mọi Môn! Bé nào đang chơi đây nhỉ?',
  hello: (p: Player) => `Xin chào ${p.name}!`,
  chooseSubject: (p: Player) => `${p.name} muốn học môn gì hôm nay?`,
  helloMath: (p: Player) => `Cùng vào Thành Phố Số học toán nào ${p.short} ơi!`,
  helloEn: (p: Player) => `Hello ${p.short}! Let's learn English!`,
  chooseTopic: (p: Player) => `${p.name} muốn học chủ đề nào?`,
  review: (p: Player) => `${p.name} ôn lại những câu hay sai nào!`,
  retry: (p: Player) => `${p.name} làm lại những câu sai nào!`,
  badge: (p: Player, name: string) => `Chúc mừng ${p.name}! Huy hiệu mới: ${name}!`,
};

/** Toàn bộ câu cần giọng đọc (để tạo file mp3) */
export function allPhrases(): { lang: Lang; text: string }[] {
  const out: { lang: Lang; text: string }[] = [];
  const add = (lang: Lang, text: string) => out.push({ lang, text });

  add('vi', PROMPTS.welcome);
  for (const p of PLAYERS) {
    add('vi', PROMPTS.hello(p));
    add('vi', PROMPTS.chooseSubject(p));
    add('vi', PROMPTS.helloMath(p));
    Object.values(PRAISES_SUBJECT)
      .flat()
      .forEach((t) => add('vi', fillName(t, p)));
    Object.values(DONE_SUBJECT).forEach((t) => add('vi', fillName(t, p)));
    add('en', PROMPTS.helloEn(p));
    add('vi', PROMPTS.chooseTopic(p));
    add('vi', PROMPTS.review(p));
    add('vi', PROMPTS.retry(p));
    BADGES.forEach((b) => add('vi', PROMPTS.badge(p, b.name)));
    [
      ...PRAISES_COMMON,
      ...(PRAISES_OWN[p.id] ?? []),
      ...TEASE_COMMON,
      ...(TEASE_OWN[p.id] ?? []),
      ...TIMEOUT_TEASE,
    ].forEach((t) => add('vi', fillName(t, p)));
    PRAISES_EN.forEach((t) => add('en', fillName(t, p)));
    Object.values(DONE)
      .flat()
      .forEach((t) => add('vi', fillName(t, p)));
    if (DONE_OWN[p.id]) add('vi', DONE_OWN[p.id]);
  }

  for (const t of TOPICS) {
    add('en', t.title);
    for (const w of t.words) {
      add('en', w.en);
      add('vi', w.vi);
      const d = dialog(t, w);
      if (d.q) add('en', d.q);
      add('en', d.a);
    }
  }

  for (const t of MATH_TOPICS) add('vi', t.title);
  mathPhrases().forEach((t) => add('vi', t));

  // Bỏ trùng
  const seen = new Set<string>();
  return out.filter(({ lang, text }) => {
    const k = lang + '|' + text;
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
}
