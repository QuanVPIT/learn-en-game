import { useEffect } from 'react';
import { usePlayer } from '../app/player';
import { sumStars, totalStars, type PlayerProgress } from '../app/progress';
import { SUBJECTS, topicsOf, type Subject } from '../data/subjects';
import { PROMPTS } from '../data/phrases';
import { speak } from '../lib/voice';
import { Mascot } from '../components/Mascot';
import { SubjectIcon } from '../components/SubjectIcon';
import { Chip, Screen, Title, TopBar } from '../components/ui';

/** Chọn môn học; lối vào Huy hiệu, Báo cáo bố mẹ */
export function Subjects({
  progress,
  onPick,
  onBack,
  onBadges,
  onReport,
}: {
  progress: PlayerProgress;
  onPick: (s: Subject) => void;
  onBack: () => void;
  onBadges: () => void;
  onReport: () => void;
}) {
  const player = usePlayer();
  useEffect(() => {
    void speak(PROMPTS.chooseSubject(player), 'vi', { queue: true });
  }, []);
  const starsOf = (s: Subject) => topicsOf(s.id).reduce((n, t) => n + sumStars(progress.stars[t.id]), 0);

  return (
    <Screen scroll>
      <TopBar onBack={onBack}>
        <Title>Chọn môn nào {player.short}!</Title>
      </TopBar>

      <div className="flex flex-wrap justify-center gap-2">
        <Chip onClick={onBack}>
          {player.face} {player.name} · <u>đổi bé</u>
        </Chip>
        <Chip>🌟 {totalStars(progress)} sao</Chip>
        <Chip>🔥 {progress.streak.count} ngày</Chip>
        <Chip onClick={onBadges}>🏅 Huy hiệu ({progress.badges.length})</Chip>
        <Chip onClick={onReport}>📊 Bố mẹ</Chip>
      </div>

      <div className="flex items-end gap-2">
        <Mascot size={86} />
        <div className="relative mb-6 rounded-3xl rounded-bl-md border-4 border-white bg-white px-4 py-2 text-[clamp(16px,4vw,22px)] font-bold shadow-[0_4px_0_#0001]">
          Hôm nay mình học gì nhỉ? 🤔
        </div>
      </div>

      <div className="grid w-full max-w-3xl gap-4 sm:grid-cols-2">
        {SUBJECTS.map((s, i) => (
          <button
            key={s.id}
            onClick={() => onPick(s)}
            className="shine group flex animate-rise items-center gap-3 rounded-[36px] border-[5px] border-white p-4 text-left text-white transition active:translate-y-1.5 sm:flex-col sm:text-center"
            style={{
              background: `linear-gradient(150deg, ${s.color}, ${s.dark})`,
              boxShadow: `0 10px 0 ${s.dark}, 0 20px 34px #0002`,
              animationDelay: `${i * 0.12}s`,
            }}
          >
            <span className="flex size-[clamp(96px,24vw,150px)] flex-none items-center justify-center rounded-[32px] border-4 border-white/70 bg-white shadow-[inset_0_-6px_0_#0000000f] transition group-active:scale-95">
              <SubjectIcon s={s} size={120} />
            </span>
            <span className="flex min-w-0 flex-col">
              <span className="text-sm font-bold opacity-90">🌍 {s.world}</span>
              <span className="text-[clamp(30px,8vw,46px)] leading-none font-black [text-shadow:0_3px_0_#0003]">
                {s.name}
              </span>
              <span className="mt-1 text-base font-bold opacity-95">
                Lớp {s.grades[0]}–{s.grades[s.grades.length - 1]} · ⭐ {starsOf(s)} sao
              </span>
            </span>
          </button>
        ))}
        <div className="flex items-center justify-center gap-2 rounded-[28px] border-4 border-dashed border-white/80 bg-white/30 p-3 text-lg font-bold text-ink/60 sm:col-span-2">
          🔬 Khoa học · 🎨 Mĩ thuật … sắp ra mắt!
        </div>
      </div>
    </Screen>
  );
}
