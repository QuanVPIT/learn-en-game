// Màn chơi một câu Toán: đọc đề, hiện hình, chọn 1 đáp án (chỉ 1 lần)
import { useEffect } from 'react';
import { speakAll } from '../lib/voice';
import { ChoiceCard } from '../games/ChoiceCard';
import { choiceState } from '../games/choiceState';
import { useOnce } from '../games/useOnce';
import { cx } from '../lib/cx';
import { MathVisual } from './Visual';
import type { MathQ } from './types';

// eslint-disable-next-line react-refresh/only-export-components
export const sayMath = (q: MathQ) => speakAll(q.say.map((text) => ({ text, lang: 'vi' as const })));

export function MathGame({
  q,
  onAnswer,
  onReady,
}: {
  q: MathQ;
  onAnswer: (correct: boolean, say?: string | null) => void;
  onReady: () => void;
}) {
  const [picked, choose] = useOnce<string>();
  const correct = picked === q.answer;

  useEffect(() => {
    void sayMath(q).then(onReady);
  }, []);

  const compare = q.options.length === 3 && q.options.includes('>');

  return (
    <>
      {q.ask && q.visual.t !== 'listen' && (
        <div className="rounded-full bg-white/80 px-5 py-1 text-center text-[clamp(17px,4.2vw,24px)] font-extrabold text-violet-dark shadow-[0_3px_0_#0001]">
          {q.ask}
        </div>
      )}
      <div className="flex min-h-0 w-full flex-1 items-center justify-center">
        <MathVisual v={q.visual} onHear={() => void sayMath(q)} filled={correct ? q.answer : undefined} />
      </div>
      <div className={cx('grid w-full max-w-3xl flex-none gap-3', compare ? 'grid-cols-3' : 'grid-cols-2')}>
        {q.options.map((o) => (
          <ChoiceCard
            key={o}
            text
            state={choiceState(o, picked, correct)}
            onClick={() => choose(o, () => onAnswer(o === q.answer, null))}
          >
            <span
              className={cx(
                'w-full text-center font-black',
                compare
                  ? 'text-[clamp(40px,10vw,64px)]'
                  : o.length > 9
                    ? 'text-[clamp(18px,4.4vw,26px)]'
                    : 'text-[clamp(26px,6.5vw,40px)]',
              )}
            >
              {o}
            </span>
          </ChoiceCard>
        ))}
      </div>
    </>
  );
}
