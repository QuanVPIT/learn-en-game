import { useEffect } from 'react';
import { PLAYERS, type Player } from '../data';
import { PROMPTS } from '../data/phrases';
import { speak } from '../lib/voice';
import { Mascot } from '../components/Mascot';
import { Screen } from '../components/ui';

const LETTER_COLORS = ['#ff5d8f', '#ff8a1f', '#ffb703', '#52c41a', '#3fc1c9', '#7b6cf6', '#c25bff'];

/** Tiêu đề cầu vồng, từng chữ cái nảy lên */
function Rainbow({ text, offset = 0 }: { text: string; offset?: number }) {
  return (
    <span className="rainbow-title block">
      {[...text].map((ch, i) =>
        ch === ' ' ? (
          <span key={i}>&nbsp;</span>
        ) : (
          <span
            key={i}
            style={{
              color: LETTER_COLORS[(i + offset) % LETTER_COLORS.length],
              animationDelay: `${(i + offset) * 0.09}s`,
            }}
          >
            {ch}
          </span>
        ),
      )}
    </span>
  );
}

/** Màn chào: chọn bé đang chơi */
export function Welcome({ onPick }: { onPick: (p: Player) => void }) {
  useEffect(() => {
    void speak(PROMPTS.welcome, 'vi');
  }, []);

  return (
    <Screen className="justify-center overflow-y-auto text-center">
      <Mascot size={170} className="animate-rise" />
      <h1 className="m-0 text-[clamp(44px,12vw,92px)] leading-[0.95] font-extrabold">
        <Rainbow text="Bé Giỏi" />
        <Rainbow text="Mọi Môn" offset={3} />
      </h1>
      <p className="m-0 rounded-full bg-white/80 px-5 py-1 text-[clamp(16px,4vw,22px)] font-bold shadow-[0_3px_0_#0001]">
        📖 Tiếng Anh · 🧮 Toán · Bé nào đang chơi?
      </p>
      <div className="mt-2 flex flex-wrap justify-center gap-5">
        {PLAYERS.map((p, i) => (
          <button
            key={p.id}
            onClick={() => onPick(p)}
            className="shine flex w-[clamp(150px,40vw,230px)] animate-rise flex-col items-center gap-1 rounded-[36px] border-[5px] border-white px-3 py-4 text-white transition active:translate-y-1.5"
            style={{
              background: `linear-gradient(160deg, ${p.color}, ${p.shadow})`,
              boxShadow: `0 9px 0 ${p.shadow}, 0 18px 30px #0002`,
              animationDelay: `${0.15 + i * 0.12}s`,
            }}
          >
            <span className="flex size-[clamp(88px,22vw,124px)] animate-bob items-center justify-center rounded-full bg-white/90 text-[clamp(60px,15vw,88px)] leading-none shadow-[inset_0_-6px_0_#0001]">
              {p.face}
            </span>
            <span className="text-[clamp(18px,4.6vw,28px)] font-extrabold whitespace-nowrap [text-shadow:2px_2px_0_#0003]">
              {p.name}
            </span>
            <span className="rounded-full bg-white/30 px-3 text-sm font-bold whitespace-nowrap">Chạm để chơi ▶</span>
          </button>
        ))}
      </div>
    </Screen>
  );
}
