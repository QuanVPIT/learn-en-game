import type { Activity } from '../data';
import { LEVELS, type LevelId } from '../data/levels';
import { activitiesOf, isMath, type AnyTopic } from '../data/subjects';
import { cx } from '../lib/cx';
import { sfx } from '../lib/sfx';
import type { TopicStars } from '../app/progress';
import { Screen, Stars, Title, TopBar } from '../components/ui';

/** Chọn trò chơi trong một chủ đề */
export function Activities({
  topic,
  stars,
  level,
  onLevel,
  onPick,
  onBack,
}: {
  topic: AnyTopic;
  stars: TopicStars;
  level: LevelId;
  onLevel: (l: LevelId) => void;
  onPick: (a: Activity) => void;
  onBack: () => void;
}) {
  return (
    <Screen scroll>
      <TopBar onBack={onBack}>
        <Title>
          {topic.icon} {topic.title}
        </Title>
      </TopBar>
      <p className="m-0 rounded-full bg-white/80 px-4 py-1 text-center text-[clamp(15px,3.8vw,20px)] font-bold shadow-[0_3px_0_#0001]">
        {topic.vi} · {isMath(topic) ? 'Chọn trò chơi nào!' : 'Học từ trước rồi chơi nhé!'}
      </p>
      {/* Độ khó: thời gian cho mỗi câu */}
      <div className="flex flex-col items-center gap-1">
        <span className="text-sm font-extrabold opacity-75">Độ khó (thời gian mỗi câu)</span>
        <div className="grid grid-cols-3 gap-1 rounded-full border-4 border-white bg-white/60 p-1 shadow-[0_4px_0_#0001]">
          {LEVELS.map((l) => (
            <button
              key={l.id}
              onClick={() => {
                sfx.pop();
                onLevel(l.id);
              }}
              className={cx(
                'flex flex-col items-center rounded-full px-4 py-1 leading-tight font-extrabold transition',
                level === l.id
                  ? 'bg-gradient-to-b from-[var(--theme)] to-[var(--theme-dark)] text-white shadow-[0_4px_0_var(--theme-dark)]'
                  : '',
              )}
            >
              <span className="text-lg whitespace-nowrap">
                {l.icon} {l.label}
              </span>
              <small className="text-xs font-semibold opacity-80">{l.seconds} giây</small>
            </button>
          ))}
        </div>
      </div>
      <div className="grid w-full max-w-4xl grid-cols-[repeat(auto-fill,minmax(150px,1fr))] gap-3.5">
        {activitiesOf(topic).map((a, i) => (
          <button
            key={a.id}
            onClick={() => onPick(a)}
            className="shine flex animate-rise flex-col items-center gap-0.5 rounded-[30px] border-[5px] border-white px-1.5 py-3 transition active:translate-y-1"
            style={{
              background: `radial-gradient(circle at 30% 20%, #fff9, transparent 50%), ${a.color}`,
              boxShadow: `0 7px 0 color-mix(in srgb, ${a.color} 55%, #000), 0 12px 22px #0002`,
              animationDelay: `${i * 0.05}s`,
            }}
          >
            <span className="text-[54px] leading-tight drop-shadow-[0_4px_0_#0002]">{a.icon}</span>
            <span className="text-xl leading-tight font-extrabold">{a.title}</span>
            <span className="rounded-full bg-white/60 px-2.5 text-sm font-bold">{a.skill}</span>
            {a.id !== 'learn' && <Stars count={stars[a.id] ?? 0} />}
          </button>
        ))}
      </div>
    </Screen>
  );
}
