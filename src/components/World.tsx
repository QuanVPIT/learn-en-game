// Nền "thế giới" chuyển động: dải màu theo môn, ảnh nền (nếu có), mây trôi và kí hiệu bay lơ lửng
import { useState } from 'react';

const IMG = `${import.meta.env.BASE_URL}img/`;

const GLYPHS: Record<string, string[]> = {
  en: ['A', 'B', 'C', 'a', 'b', '★', 'Z', 'x'],
  math: ['1', '2', '3', '+', '−', '×', '=', '7'],
  home: ['★', 'A', '1', '♥', '+', 'B', '✿', '2'],
};
const GLYPH_COLORS = ['#ff5d8f', '#7b6cf6', '#ffb703', '#3fc1c9', '#ff8a1f', '#52c41a'];

export function World({ id, image }: { id: 'en' | 'math' | 'home'; image?: string }) {
  const [imgOk, setImgOk] = useState(true);
  return (
    <div className="pointer-events-none fixed inset-0 -z-0 overflow-hidden" aria-hidden="true">
      <div
        className="absolute inset-0 transition-[background] duration-700"
        style={{
          background:
            'radial-gradient(circle at 18% 12%, #fff9 0, transparent 35%), radial-gradient(circle at 85% 80%, #fff6 0, transparent 30%), linear-gradient(160deg, var(--bg1) 0%, var(--bg2) 55%, var(--bg3) 100%)',
        }}
      />
      {image && imgOk && (
        <img
          src={`${IMG}${image}.webp`}
          onError={() => setImgOk(false)}
          alt=""
          className="absolute inset-0 size-full object-cover opacity-45 [mask-image:linear-gradient(to_bottom,#000_0%,#000a_45%,#000_100%)]"
        />
      )}
      {/* Mây trôi */}
      {[12, 34, 62].map((top, i) => (
        <span
          key={top}
          className="absolute animate-drift text-[clamp(60px,14vw,120px)] opacity-80"
          style={{ top: `${top}%`, animationDelay: `${-i * 13}s`, animationDuration: `${38 + i * 9}s` }}
        >
          ☁️
        </span>
      ))}
      {/* Kí hiệu bay lơ lửng */}
      {GLYPHS[id].map((g, i) => (
        <span
          key={i}
          className="absolute animate-float font-black opacity-35"
          style={{
            left: `${(i * 13 + 4) % 92}%`,
            top: `${(i * 29 + 8) % 86}%`,
            fontSize: `${28 + ((i * 17) % 30)}px`,
            color: GLYPH_COLORS[i % GLYPH_COLORS.length],
            animationDelay: `${-i * 0.9}s`,
            animationDuration: `${5 + (i % 4)}s`,
          }}
        >
          {g}
        </span>
      ))}
    </div>
  );
}
