// Biểu tượng môn học: ảnh 3D (public/img) nếu có, không thì emoji
import { useState } from 'react';
import type { Subject } from '../data/subjects';

const IMG = `${import.meta.env.BASE_URL}img/`;

export function SubjectIcon({ s, size }: { s: Subject; size: number }) {
  const [ok, setOk] = useState(true);
  return ok ? (
    <img
      src={`${IMG}${s.img}.webp`}
      alt={s.name}
      width={size}
      height={size}
      draggable={false}
      onError={() => setOk(false)}
      className="object-contain drop-shadow-[0_8px_10px_#0003]"
      style={{ width: size, height: size }}
    />
  ) : (
    <span className="leading-none drop-shadow-[0_6px_0_#0002]" style={{ fontSize: size * 0.75 }}>
      {s.icon}
    </span>
  );
}
