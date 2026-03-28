import catSvg from '../assets/images/cat.svg';
import '../styles/animations.css';

export default function DancingCat({ isPlaying, speedMultiplier }) {
  const duration = `${0.8 * speedMultiplier}s`;
  const bounceDuration = `${0.4 * speedMultiplier}s`;
  const armDuration = `${0.6 * speedMultiplier}s`;

  const style = isPlaying
    ? {
        '--dance-duration': duration,
        '--bounce-duration': bounceDuration,
        '--arm-duration': armDuration,
        animationPlayState: 'running',
      }
    : { animationPlayState: 'paused' };

  return (
    <div className="cat-stage">
      <div className="cat-shadow" style={{ animationPlayState: isPlaying ? 'running' : 'paused', '--bounce-duration': bounceDuration }} />
      <div className="cat-wrapper" style={style}>
        <img
          src={catSvg}
          alt="춤추는 고양이"
          className="cat-image"
          draggable={false}
        />
        <div className="music-notes" aria-hidden="true">
          <span className="note note-1">♪</span>
          <span className="note note-2">♫</span>
          <span className="note note-3">♩</span>
          <span className="note note-4">♬</span>
        </div>
      </div>
    </div>
  );
}
