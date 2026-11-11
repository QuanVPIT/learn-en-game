// Trang xem thử mọi kiểu hình minh hoạ Toán (chỉ dùng khi phát triển: thêm ?gallery vào địa chỉ)
import { MATH_TOPICS } from '.';
import { MathVisual } from './Visual';

export default function Gallery() {
  const samples = MATH_TOPICS.flatMap((t) =>
    Object.entries(t.gens).map(([id, g]) => ({ key: `${t.id}/${id}`, q: g!() })),
  );
  const seen = new Set<string>();
  const one = samples.filter((s) => {
    const k = s.q.visual.t + (s.q.visual.t === 'shape' ? s.q.visual.shape : '');
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
  return (
    <div className="relative z-[1] flex h-full flex-col items-center gap-6 overflow-y-auto p-4">
      {one.map((s) => (
        <div key={s.key} className="flex w-full flex-col items-center gap-1">
          <code className="text-xs">{s.key}</code>
          <b>{s.q.ask}</b>
          <MathVisual v={s.q.visual} onHear={() => {}} />
          <span>
            {s.q.options.join(' | ')} → <b>{s.q.answer}</b>
          </span>
        </div>
      ))}
    </div>
  );
}
