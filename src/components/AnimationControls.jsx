import '../styles/controls.css';

const SPEEDS = [
  { value: 'slow', label: '느리게', emoji: '🐢' },
  { value: 'normal', label: '보통', emoji: '😺' },
  { value: 'fast', label: '빠르게', emoji: '🚀' },
];

export default function AnimationControls({ isPlaying, toggle, speed, changeSpeed }) {
  return (
    <div className="controls">
      <button
        className={`btn-play ${isPlaying ? 'playing' : 'paused'}`}
        onClick={toggle}
        aria-label={isPlaying ? '애니메이션 정지' : '애니메이션 재생'}
      >
        {isPlaying ? '⏸ 정지' : '▶ 재생'}
      </button>

      <div className="speed-buttons" role="group" aria-label="속도 선택">
        {SPEEDS.map(({ value, label, emoji }) => (
          <button
            key={value}
            className={`btn-speed ${speed === value ? 'active' : ''}`}
            onClick={() => changeSpeed(value)}
            aria-pressed={speed === value}
          >
            {emoji} {label}
          </button>
        ))}
      </div>
    </div>
  );
}
