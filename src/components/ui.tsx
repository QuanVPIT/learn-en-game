// Các nút và khung dùng chung. Màu theo môn: --theme / --theme-dark (App đặt).
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cx } from '../lib/cx';

type Btn = ButtonHTMLAttributes<HTMLButtonElement>;

/** Nút to, nổi 3D, có vệt sáng chạy ngang */
export function BigButton({ small, alt, className, ...rest }: Btn & { small?: boolean; alt?: boolean }) {
  return (
    <button
      {...rest}
      className={cx(
        'shine rounded-full border-4 border-white/70 font-extrabold text-white transition active:translate-y-1.5',
        small ? 'px-6 py-2 text-[clamp(18px,4.5vw,24px)]' : 'px-10 py-3 text-[clamp(24px,6vw,36px)]',
        alt
          ? 'bg-gradient-to-b from-violet to-violet-dark shadow-[0_7px_0_#3d2fa0] active:shadow-[0_2px_0_#3d2fa0]'
          : 'bg-gradient-to-b from-[var(--theme)] to-[var(--theme-dark)] shadow-[0_7px_0_color-mix(in_srgb,var(--theme-dark)_80%,#000)] active:shadow-[0_2px_0_var(--theme-dark)]',
        className,
      )}
    />
  );
}

export function Pill({ className, ...rest }: Btn) {
  return (
    <button
      {...rest}
      className={cx(
        'rounded-full border-2 border-white bg-white/90 px-4 py-1.5 text-[clamp(16px,4vw,22px)] font-bold shadow-[0_4px_0_#0002] backdrop-blur active:translate-y-1',
        className,
      )}
    />
  );
}

export function RoundButton({ className, ...rest }: Btn) {
  return (
    <button
      {...rest}
      className={cx('size-16 rounded-full bg-white text-3xl shadow-[0_5px_0_#0002] active:translate-y-1', className)}
    />
  );
}

/** Khung trắng bo tròn, viền trắng, đổ bóng nổi */
export function Panel({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cx(
        'w-full rounded-[28px] border-4 border-white bg-white/85 p-4 shadow-[0_6px_0_#0001,0_14px_30px_#5b3fb51f] backdrop-blur',
        className,
      )}
    >
      {children}
    </div>
  );
}

export function Screen({ children, scroll, className }: { children: ReactNode; scroll?: boolean; className?: string }) {
  return (
    <div
      className={cx(
        'relative z-[1] flex h-full flex-col items-center gap-3 p-4',
        scroll && 'overflow-y-auto pb-10',
        className,
      )}
    >
      {children}
    </div>
  );
}

export function TopBar({ onBack, children }: { onBack: () => void; children?: ReactNode }) {
  return (
    <div className="z-[5] flex w-full flex-none items-center gap-3 pr-16">
      <button
        onClick={onBack}
        aria-label="Quay lại"
        className="flex size-[52px] flex-none items-center justify-center rounded-full border-4 border-white bg-gradient-to-b from-white to-violet-50 text-2xl font-black text-violet shadow-[0_4px_0_#0002] active:translate-y-1"
      >
        ←
      </button>
      {children}
    </div>
  );
}

export function Title({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <h2
      className={cx(
        'm-0 text-[clamp(22px,5.5vw,36px)] leading-tight font-extrabold text-[var(--theme-dark)] [paint-order:stroke_fill] [-webkit-text-stroke:5px_#fff]',
        className,
      )}
    >
      {children}
    </h2>
  );
}

export function Stars({ count, total = 3, className }: { count: number; total?: number; className?: string }) {
  return (
    <span className={cx('inline-flex gap-0.5', className)}>
      {Array.from({ length: total }, (_, k) => (
        <span key={k} className={k < count ? 'drop-shadow-[0_2px_0_#c98a00]' : 'opacity-35 grayscale'}>
          ⭐
        </span>
      ))}
    </span>
  );
}

/** Nhãn nhỏ nền trắng (sao, chuỗi ngày…) */
export function Chip({
  children,
  onClick,
  className,
}: {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
}) {
  const cls = cx(
    'rounded-full border-2 border-white bg-white/85 px-3.5 py-1 text-base font-extrabold whitespace-nowrap shadow-[0_3px_0_#0002] backdrop-blur',
    onClick && 'active:translate-y-0.5',
    className,
  );
  return onClick ? (
    <button onClick={onClick} className={cls}>
      {children}
    </button>
  ) : (
    <span className={cls}>{children}</span>
  );
}
