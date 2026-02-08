import { useGame } from "../context/GameContext";
import Hole from "./Hole";

export default function GameScreen() {
  const { score, holes, moleIndex, whackMole, restartGame } = useGame();

  return (
    <section className="card">
      <header className="row">
        <h2>Score: {score}</h2>
        <button className="btn" onClick={restartGame}>
          Restart
        </button>
      </header>

      <div className="holes">
        {holes.map((holeId) => (
          <Hole
            key={holeId}
            hasMole={holeId === moleIndex}
            onWhack={whackMole}
          />
        ))}
      </div>
    </section>
  );
}
