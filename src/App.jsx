import './styles/global.css';
import DancingCat from './components/DancingCat';
import AnimationControls from './components/AnimationControls';
import { useAnimation } from './hooks/useAnimation';

export default function App() {
  const { isPlaying, toggle, speed, changeSpeed, speedMultiplier } = useAnimation();

  return (
    <main className="app">
      <header className="app-header">
        <h1 className="app-title">댄싱 고양이 🐱</h1>
        <p className="app-subtitle">신나게 춤추는 고양이를 만나보세요!</p>
      </header>

      <div className="stage-container">
        <DancingCat isPlaying={isPlaying} speedMultiplier={speedMultiplier} />
        <AnimationControls
          isPlaying={isPlaying}
          toggle={toggle}
          speed={speed}
          changeSpeed={changeSpeed}
        />
      </div>
    </main>
  );
}
