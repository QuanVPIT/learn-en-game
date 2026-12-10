import { useEffect, useState } from 'react';
import type { Grade } from '../data';
import { maxStars, topicsOf, type AnyTopic, type Subject } from '../data/subjects';
import { sfx } from '../lib/sfx';
import { storage } from '../lib/storage';
import { cx } from '../lib/cx';
import { usePlayer } from '../app/player';
import { sumStars, type PlayerProgress } from '../app/progress';
import { reviewCount } from '../app/quiz';
import { Chip, Screen, Title, TopBar } from '../components/ui';

// Đường zigzag trên bản đồ: lệch trái / giữa / phải
const OFFSETS = [0, 14, 28, 14];

/** Bản đồ chủ đề theo lớp của một môn; lối vào Sổ ôn tập */
export function Topics({
  subject,
  progress,
  onPick,
  onBack,
  onReview,
}: {
  subject: Subject;
  progress: PlayerProgress;
  onPick: (t: AnyTopic) => void;
  onBack: () => void;
  onReview: () => void;
}) {
  const player = usePlayer();
  const key = `grade.${subject.id}`;
  const [grade, setGrade] = useState<Grade>(() => {
    const g = storage.get<Grade>(key, subject.grades[Math.min(1, subject.grades.length - 1)]);
    return subject.grades.includes(g) ? g : subject.grades[0];
  });
  useEffect(() => storage.set(key, grade), [grade]);
  const review = reviewCount(progress, subject.id);
  const topics = topicsOf(subject.id).filter((t) => t.grade === grade);
  const subjectStars = topicsOf(subject.id).reduce((n, t) => n + sumStars(progress.stars[t.id]), 0);

  return (
    <Screen scroll>
      <TopBar onBack={onBack}>
        <Title>
          {subject.icon} {subject.world}
        </Title>
      </TopBar>

      <div className="flex flex-wrap justify-center gap-2">
        <Chip>
          {player.face} {player.short}
        </Chip>
        <Chip>⭐ {subjectStars} sao</Chip>
        <Chip>🔥 {progress.streak.count} ngày</Chip>
        <Chip onClick={review ? onReview : undefined} className={review ? 'bg-amber-200!' : 'opacity-60'}>
          📒 Sổ ôn tập{review ? ` (${review})` : ''}
        </Chip>
      </div>

      {/* Thanh chọn lớp: các nút chia đều, luôn hiện đủ */}
      <div
        className="grid w-full max-w-xl gap-1 rounded-full border-4 border-white bg-white/60 p-1 shadow-[0_4px_0_#0001]"
        style={{ gridTemplateColumns: `repeat(${subject.grades.length}, minmax(0, 1fr))` }}
      >
        {subject.grades.map((g) => (
          <button
            key={g}
            onClick={() => {
              sfx.pop();
              setGrade(g);
            }}
            className={cx(
              'rounded-full px-1 py-2 text-[clamp(15px,4vw,20px)] leading-tight font-extrabold whitespace-nowrap transition',
              grade === g
                ? 'bg-gradient-to-b from-[var(--theme)] to-[var(--theme-dark)] text-white shadow-[0_4px_0_var(--theme-dark)]'
                : 'active:bg-white',
            )}
          >
            Lớp {g}
          </button>
        ))}
      </div>

      {/* Bản đồ: các chủ đề nối nhau theo đường zigzag */}
      <div className="flex w-full max-w-xl flex-col pb-4">
        {topics.map((t, i) => {
          const stars = sumStars(progress.stars[t.id]);
          const max = maxStars(t);
          const done = stars >= max && max > 0;
          const off = OFFSETS[i % OFFSETS.length];
          const nextOff = OFFSETS[(i + 1) % OFFSETS.length];
          const section = 'section' in t ? t.section : undefined;
          const prev = topics[i - 1];
          const prevSection = prev && 'section' in prev ? prev.section : undefined;
          const heading = section !== prevSection ? (section ?? (i > 0 ? 'Ôn thêm' : undefined)) : undefined;
          return (
            <div key={t.id} className="flex flex-col">
              {heading && (
                <div className="mt-2 mb-3 self-center rounded-full border-4 border-white bg-gradient-to-b from-[var(--theme)] to-[var(--theme-dark)] px-5 py-1.5 text-lg font-extrabold text-white shadow-[0_4px_0_var(--theme-dark)]">
                  {section ? '📘 ' : '✨ '}
                  {heading}
                </div>
              )}
              <button
                onClick={() => onPick(t)}
                className="flex animate-rise items-center gap-3 text-left active:scale-[0.97]"
                style={{ marginLeft: `${off}%`, animationDelay: `${i * 0.05}s` }}
              >
                <span
                  className="relative flex size-[76px] flex-none items-center justify-center rounded-full border-[5px] border-white text-[40px]"
                  style={{
                    background: `radial-gradient(circle at 35% 30%, #fff8, transparent 45%), ${t.color}`,
                    boxShadow: `0 6px 0 color-mix(in srgb, ${t.color} 60%, #000), 0 10px 20px #0002`,
                  }}
                >
                  {t.icon}
                  <span className="absolute -top-1 -left-1 flex size-7 items-center justify-center rounded-full border-2 border-white bg-[var(--theme-dark)] text-sm font-black text-white">
                    {i + 1}
                  </span>
                  {done && <span className="absolute -right-2 -bottom-1 text-2xl">👑</span>}
                </span>
                <span className="flex min-w-0 flex-1 flex-col rounded-3xl border-4 border-white bg-white/85 px-3 py-1.5 shadow-[0_4px_0_#0001] backdrop-blur">
                  <span className="text-[17px] leading-tight font-extrabold">{t.title}</span>
                  <span className="truncate text-sm opacity-70">{t.vi}</span>
                  <span className="mt-0.5 flex items-center gap-2 text-sm font-bold">
                    ⭐ {stars}/{max}
                    <span className="h-2 flex-1 overflow-hidden rounded-full bg-black/10">
                      <span
                        className="block h-full rounded-full bg-gradient-to-r from-sun to-[var(--theme)]"
                        style={{ width: `${max ? (stars / max) * 100 : 0}%` }}
                      />
                    </span>
                  </span>
                </span>
              </button>
              {i < topics.length - 1 && (
                <span
                  className="my-1 h-6 border-l-[5px] border-dotted border-white/90"
                  style={{ marginLeft: `calc(${(off + nextOff) / 2}% + 36px)` }}
                />
              )}
            </div>
          );
        })}
      </div>
    </Screen>
  );
}
