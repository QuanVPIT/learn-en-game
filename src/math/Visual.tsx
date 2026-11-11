// Vẽ hình minh hoạ cho câu hỏi Toán (SVG + CSS, không cần ảnh)
import type { ReactNode } from 'react';
import { cx } from '../lib/cx';
import { fmt } from './numbers';
import type { ShapeId, Visual } from './types';

const CARD =
  'flex flex-col items-center justify-center gap-2 rounded-[32px] border-4 border-white bg-white/90 px-5 py-3 shadow-[0_8px_0_#0001,0_14px_30px_#5b3fb522]';

/** `filled`: đáp án hiện vào ô trống sau khi bé trả lời đúng */
export function MathVisual({ v, onHear, filled }: { v: Visual; onHear: () => void; filled?: string }) {
  switch (v.t) {
    case 'expr':
      return (
        <div className={cx(CARD, 'flex-row flex-wrap')}>
          {v.parts.map((p, i) => (
            <Token key={i} p={p} filled={filled} />
          ))}
        </div>
      );
    case 'listen':
      return (
        <button
          onClick={onHear}
          className="flex animate-breathe flex-col items-center rounded-[36px] border-4 border-white bg-gradient-to-b from-sky-300 to-sky-500 px-12 py-3 text-[clamp(64px,16vw,104px)] leading-tight text-white shadow-[0_8px_0_#2b8fc7]"
        >
          🔊<small className="text-lg font-extrabold">Bấm để nghe lại</small>
        </button>
      );
    case 'big':
      return (
        <div className={CARD}>
          <span className="font-serif text-[clamp(64px,18vw,120px)] leading-none font-black tracking-wider text-violet">
            {v.text}
          </span>
        </div>
      );
    case 'count':
      return <CountView v={v} />;
    case 'blocks':
      return <Blocks h={v.h} tens={v.tens} ones={v.ones} />;
    case 'compare':
      return (
        <div className={cx(CARD, 'flex-row gap-3')}>
          <Chip>{v.a}</Chip>
          <span className="flex size-[clamp(52px,12vw,76px)] animate-blink items-center justify-center rounded-full border-4 border-dashed border-violet/50 text-[clamp(28px,7vw,44px)] font-black text-violet/60">
            ?
          </span>
          <Chip>{v.b}</Chip>
        </div>
      );
    case 'seq':
      return (
        <div className={cx(CARD, 'flex-row flex-wrap gap-1.5')}>
          {v.items.map((n, i) => (
            <span key={i} className="flex items-center gap-1.5">
              {n === null ? <Hole filled={filled} /> : <Chip small>{fmt(n)}</Chip>}
              {i < v.items.length - 1 && <span className="text-xl font-black text-violet/50">›</span>}
            </span>
          ))}
        </div>
      );
    case 'clock':
      return (
        <div className={CARD}>
          <Clock h={v.h} m={v.m} />
        </div>
      );
    case 'shape':
      return (
        <div className={CARD}>
          <Shape s={v.shape} color={v.color} size={150} />
        </div>
      );
    case 'shapes':
      return (
        <div className={cx(CARD, 'grid grid-cols-5 gap-2')}>
          {v.list.map((s, i) => (
            <Shape key={i} s={s.shape} color={s.color} size={52} />
          ))}
        </div>
      );
    case 'fraction':
      return (
        <div className={CARD}>
          <Fraction n={v.n} kind={v.kind} />
        </div>
      );
    case 'ruler':
      return (
        <div className={CARD}>
          <Ruler cm={v.cm} pic={v.pic} />
        </div>
      );
    case 'rect':
      return (
        <div className={CARD}>
          <RectView w={v.w} h={v.h} unit={v.unit} />
        </div>
      );
    case 'polyline':
      return (
        <div className={CARD}>
          <Polyline segs={v.segs} unit={v.unit} />
        </div>
      );
    case 'money':
      return (
        <div className={cx(CARD, 'flex-row flex-wrap gap-2')}>
          {v.notes.map((n, i) => (
            <Note key={i} value={n} />
          ))}
        </div>
      );
    case 'text':
      return (
        <div className={cx(CARD, 'max-w-2xl flex-row gap-3 text-left')}>
          {v.pic && <span className="text-[clamp(44px,11vw,72px)] leading-none">{v.pic}</span>}
          <p className="m-0 text-[clamp(19px,4.6vw,28px)] leading-snug font-bold">{v.text}</p>
        </div>
      );
  }
}

const OPS = ['+', '-', '×', ':', '=', '>', '<'];

function Token({ p, filled }: { p: string | number | null; filled?: string }) {
  if (p === null) return <Hole filled={filled} />;
  const s = String(p);
  if (OPS.includes(s))
    return <span className="px-1 text-[clamp(32px,8vw,56px)] font-black text-brand">{s === '-' ? '−' : s}</span>;
  if (s === 'của') return <span className="text-[clamp(22px,5vw,32px)] font-bold">của</span>;
  return <Chip>{s}</Chip>;
}

function Chip({ children, small }: { children: ReactNode; small?: boolean }) {
  return (
    <span
      className={cx(
        'rounded-2xl bg-gradient-to-b from-white to-violet-50 px-3 font-black whitespace-nowrap text-ink shadow-[inset_0_-4px_0_#0000000f]',
        small ? 'py-1 text-[clamp(22px,5vw,32px)]' : 'py-1.5 text-[clamp(30px,8vw,54px)]',
      )}
    >
      {children}
    </span>
  );
}

const Hole = ({ filled }: { filled?: string }) =>
  filled ? (
    <span className="flex h-[clamp(52px,12vw,76px)] min-w-[clamp(52px,12vw,76px)] animate-pop items-center justify-center rounded-2xl border-4 border-good bg-good-soft px-2 text-[clamp(28px,7vw,44px)] font-black text-green-700">
      {filled}
    </span>
  ) : (
    <span className="flex h-[clamp(52px,12vw,76px)] min-w-[clamp(52px,12vw,76px)] animate-blink items-center justify-center rounded-2xl border-4 border-dashed border-brand/60 bg-brand/5 px-2 text-[clamp(28px,7vw,44px)] font-black text-brand/70">
      ?
    </span>
  );

function CountView({ v }: { v: Extract<Visual, { t: 'count' }> }) {
  const size = v.n > 12 ? 'text-[clamp(26px,6.5vw,40px)]' : 'text-[clamp(34px,8vw,52px)]';
  if (v.groups) {
    const per = v.n / v.groups;
    return (
      <div className={cx(CARD, 'flex-row flex-wrap gap-2')}>
        {Array.from({ length: v.groups }, (_, g) => (
          <div
            key={g}
            className="flex max-w-[150px] flex-wrap justify-center rounded-2xl border-4 border-dashed border-sky-300 bg-sky-50 p-1.5"
          >
            {Array.from({ length: per }, (_, i) => (
              <span key={i} className={cx(size, 'leading-tight')}>
                {v.pic}
              </span>
            ))}
          </div>
        ))}
      </div>
    );
  }
  return (
    <div className={cx(CARD, 'grid gap-1', v.n > 10 ? 'grid-cols-5 sm:grid-cols-10' : 'grid-cols-5')}>
      {Array.from({ length: v.n }, (_, i) => (
        <span key={i} className={cx(size, 'leading-tight')} style={{ animation: `pop .35s ${i * 0.04}s both` }}>
          {v.pic}
        </span>
      ))}
    </div>
  );
}

/** Khối trăm (bảng 10×10), thanh chục, khối lẻ */
function Blocks({ h, tens, ones }: { h: number; tens: number; ones: number }) {
  const cell = 'size-[7px] rounded-[1px]';
  return (
    <div className={cx(CARD, 'flex-row flex-wrap items-end gap-3')}>
      {Array.from({ length: h }, (_, i) => (
        <div key={`h${i}`} className="grid grid-cols-10 gap-px rounded bg-orange-600 p-px">
          {Array.from({ length: 100 }, (_, k) => (
            <span key={k} className={cx(cell, 'bg-orange-300')} />
          ))}
        </div>
      ))}
      {tens > 0 && (
        <div className="flex gap-1">
          {Array.from({ length: tens }, (_, i) => (
            <div key={`t${i}`} className="grid grid-rows-10 gap-px rounded bg-sky-700 p-px">
              {Array.from({ length: 10 }, (_, k) => (
                <span key={k} className={cx(cell, 'bg-sky-300')} />
              ))}
            </div>
          ))}
        </div>
      )}
      {ones > 0 && (
        <div className="flex max-w-[60px] flex-wrap gap-1">
          {Array.from({ length: ones }, (_, i) => (
            <span key={i} className="size-[9px] rounded-[2px] bg-green-400 outline outline-green-700" />
          ))}
        </div>
      )}
    </div>
  );
}

export function Clock({ h, m, size = 190 }: { h: number; m: number; size?: number }) {
  const hourAngle = ((h % 12) + m / 60) * 30;
  const minAngle = m * 6;
  return (
    <svg viewBox="0 0 200 200" width={size} height={size} role="img" aria-label="Đồng hồ">
      <circle cx="100" cy="100" r="94" fill="#fff" stroke="#7b6cf6" strokeWidth="9" />
      <circle cx="100" cy="100" r="84" fill="#f7f4ff" />
      {Array.from({ length: 60 }, (_, i) => {
        const a = (i * 6 * Math.PI) / 180;
        const r1 = i % 5 ? 80 : 74;
        return (
          <line
            key={i}
            x1={100 + Math.sin(a) * r1}
            y1={100 - Math.cos(a) * r1}
            x2={100 + Math.sin(a) * 84}
            y2={100 - Math.cos(a) * 84}
            stroke="#b5aef0"
            strokeWidth={i % 5 ? 1.5 : 3}
          />
        );
      })}
      {Array.from({ length: 12 }, (_, i) => {
        const n = i + 1;
        const a = (n * 30 * Math.PI) / 180;
        return (
          <text
            key={n}
            x={100 + Math.sin(a) * 60}
            y={100 - Math.cos(a) * 60 + 8}
            textAnchor="middle"
            fontSize="22"
            fontWeight="800"
            fill="#33264a"
          >
            {n}
          </text>
        );
      })}
      <line
        x1="100"
        y1="100"
        x2="100"
        y2="52"
        stroke="#e0457b"
        strokeWidth="9"
        strokeLinecap="round"
        transform={`rotate(${hourAngle} 100 100)`}
      />
      <line
        x1="100"
        y1="100"
        x2="100"
        y2="30"
        stroke="#4dabf7"
        strokeWidth="6"
        strokeLinecap="round"
        transform={`rotate(${minAngle} 100 100)`}
      />
      <circle cx="100" cy="100" r="8" fill="#33264a" />
    </svg>
  );
}

export function Shape({ s, color, size }: { s: ShapeId; color: string; size: number }) {
  const stroke = '#33264a';
  const common = { fill: color, stroke, strokeWidth: 4, strokeLinejoin: 'round' as const };
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} aria-hidden="true">
      {s === 'circle' && <circle cx="50" cy="50" r="42" {...common} />}
      {s === 'square' && <rect x="10" y="10" width="80" height="80" rx="3" {...common} />}
      {s === 'rect' && <rect x="4" y="24" width="92" height="52" rx="3" {...common} />}
      {s === 'triangle' && <polygon points="50,8 94,90 6,90" {...common} />}
      {s === 'quad' && <polygon points="18,14 88,26 78,88 8,70" {...common} />}
      {s === 'cube' && (
        <g {...common}>
          <polygon points="20,35 60,35 60,85 20,85" />
          <polygon points="20,35 40,15 80,15 60,35" style={{ filter: 'brightness(1.25)' }} />
          <polygon points="60,35 80,15 80,65 60,85" style={{ filter: 'brightness(0.8)' }} />
        </g>
      )}
      {s === 'box' && (
        <g {...common}>
          <polygon points="6,45 66,45 66,85 6,85" />
          <polygon points="6,45 26,25 86,25 66,45" style={{ filter: 'brightness(1.25)' }} />
          <polygon points="66,45 86,25 86,65 66,85" style={{ filter: 'brightness(0.8)' }} />
        </g>
      )}
    </svg>
  );
}

function Fraction({ n, kind }: { n: number; kind: 'circle' | 'bar' }) {
  if (kind === 'bar')
    return (
      <div className="flex h-16 w-[min(78vw,360px)] overflow-hidden rounded-xl border-4 border-ink">
        {Array.from({ length: n }, (_, i) => (
          <span key={i} className={cx('flex-1 border-ink', i > 0 && 'border-l-4', i === 0 ? 'bg-brand' : 'bg-white')} />
        ))}
      </div>
    );
  const parts = Array.from({ length: n }, (_, i) => {
    const a0 = (i / n) * 2 * Math.PI - Math.PI / 2;
    const a1 = ((i + 1) / n) * 2 * Math.PI - Math.PI / 2;
    const p = (a: number) => `${50 + 44 * Math.cos(a)},${50 + 44 * Math.sin(a)}`;
    return `M50,50 L${p(a0)} A44,44 0 0 1 ${p(a1)} Z`;
  });
  return (
    <svg viewBox="0 0 100 100" width={170} height={170} aria-hidden="true">
      {parts.map((d, i) => (
        <path
          key={i}
          d={d}
          fill={i === 0 ? '#ff5d8f' : '#fff'}
          stroke="#33264a"
          strokeWidth="3"
          strokeLinejoin="round"
        />
      ))}
    </svg>
  );
}

function Ruler({ cm, pic }: { cm: number; pic: string }) {
  const u = 24; // px mỗi cm
  const w = 14 * u + 20;
  return (
    <svg viewBox={`0 0 ${w} 110`} width="100%" style={{ maxWidth: w }} aria-hidden="true">
      <rect x="10" y="14" width={cm * u} height="26" rx="13" fill="#ffd166" stroke="#33264a" strokeWidth="3" />
      <text x={10 + (cm * u) / 2} y="36" textAnchor="middle" fontSize="20">
        {pic}
      </text>
      <rect x="4" y="50" width={w - 8} height="52" rx="6" fill="#e9f7ff" stroke="#4dabf7" strokeWidth="3" />
      {Array.from({ length: 14 * 2 + 1 }, (_, i) => (
        <line
          key={i}
          x1={10 + (i * u) / 2}
          y1="50"
          x2={10 + (i * u) / 2}
          y2={i % 2 ? 62 : 72}
          stroke="#33264a"
          strokeWidth="2"
        />
      ))}
      {Array.from({ length: 14 }, (_, i) => (
        <text key={i} x={10 + i * u} y="92" textAnchor="middle" fontSize="15" fontWeight="800" fill="#33264a">
          {i}
        </text>
      ))}
    </svg>
  );
}

function RectView({ w, h, unit }: { w: number; h: number; unit: string }) {
  const s = 22;
  const W = w * s;
  const H = h * s;
  return (
    <svg
      viewBox={`-60 -40 ${W + 120} ${H + 70}`}
      width="100%"
      style={{ maxWidth: W + 120, maxHeight: 260 }}
      aria-hidden="true"
    >
      <rect width={W} height={H} rx="4" fill="#b8f2a6" stroke="#33264a" strokeWidth="4" />
      <text x={W / 2} y="-12" textAnchor="middle" fontSize="22" fontWeight="800" fill="#e0457b">
        {w} {unit}
      </text>
      <text x={W + 10} y={H / 2 + 8} fontSize="22" fontWeight="800" fill="#e0457b">
        {h} {unit}
      </text>
    </svg>
  );
}

function Polyline({ segs, unit }: { segs: number[]; unit: string }) {
  const step = 80;
  const pts = segs.map((_, i) => [20 + (i + 1) * step, i % 2 ? 110 : 30]);
  const all = [[20, 110], ...pts];
  const W = 40 + segs.length * step;
  return (
    <svg viewBox={`0 0 ${W} 140`} width="100%" style={{ maxWidth: W * 1.3 }} aria-hidden="true">
      <polyline
        points={all.map((p) => p.join(',')).join(' ')}
        fill="none"
        stroke="#7b6cf6"
        strokeWidth="6"
        strokeLinejoin="round"
      />
      {all.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="7" fill="#e0457b" />
      ))}
      {segs.map((n, i) => {
        const [x1, y1] = all[i];
        const [x2, y2] = all[i + 1];
        return (
          <text key={i} x={(x1 + x2) / 2 + 8} y={(y1 + y2) / 2 + 22} fontSize="20" fontWeight="800" fill="#33264a">
            {n} {unit}
          </text>
        );
      })}
    </svg>
  );
}

const NOTE_COLOR: Record<number, string> = {
  100: '#c9a27a',
  200: '#b08968',
  500: '#7ec8a5',
  1000: '#a3b18a',
  2000: '#d4a373',
  5000: '#6c9bd2',
  10000: '#e9a6c2',
  20000: '#7aa5d8',
  50000: '#d98aa7',
};

function Note({ value }: { value: number }) {
  return (
    <div
      className="flex h-[70px] w-[132px] flex-col items-center justify-center rounded-lg border-4 border-white/80 text-white shadow-[0_4px_0_#0002]"
      style={{ background: `linear-gradient(135deg, ${NOTE_COLOR[value] ?? '#8ce99a'}, #00000033)` }}
    >
      <span className="text-[22px] leading-none font-black [text-shadow:1px_1px_0_#0004]">{fmt(value)}</span>
      <span className="text-xs font-bold">đồng</span>
    </div>
  );
}
