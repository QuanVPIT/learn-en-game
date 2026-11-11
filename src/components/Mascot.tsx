// Linh vật Cú Bông. Dùng ảnh (public/img/mascot-*.webp) nếu có, không thì dùng emoji.
import { useState } from 'react';
import { cx } from '../lib/cx';

export type Mood = 'idle' | 'happy' | 'oops' | 'cheer';

const IMG = `${import.meta.env.BASE_URL}img/`;
const FILE: Record<Mood, string> = {
  idle: 'mascot',
  happy: 'mascot-happy',
  oops: 'mascot-oops',
  cheer: 'mascot-cheer',
};
const EMOJI: Record<Mood, string> = { idle: '🦉', happy: '🦉', oops: '🦉', cheer: '🦉' };
const BADGE: Record<Mood, string> = { idle: '', happy: '✨', oops: '❓', cheer: '🏆' };

export function Mascot({ mood = 'idle', size = 120, className }: { mood?: Mood; size?: number; className?: string }) {
  const [broken, setBroken] = useState<Record<string, boolean>>({});
  const file = FILE[mood];
  return (
    <div
      className={cx('relative flex-none', mood === 'oops' ? 'animate-wiggle' : 'animate-bob', className)}
      style={{ width: size, height: size }}
    >
      {broken[file] ? (
        <span className="flex size-full items-center justify-center leading-none" style={{ fontSize: size * 0.8 }}>
          {EMOJI[mood]}
          {BADGE[mood] && (
            <span className="absolute -top-1 -right-1" style={{ fontSize: size * 0.3 }}>
              {BADGE[mood]}
            </span>
          )}
        </span>
      ) : (
        <img
          src={`${IMG}${file}.webp`}
          alt="Cú Bông"
          draggable={false}
          onError={() => setBroken((b) => ({ ...b, [file]: true }))}
          className="size-full object-contain drop-shadow-[0_8px_10px_#0003]"
        />
      )}
    </div>
  );
}
