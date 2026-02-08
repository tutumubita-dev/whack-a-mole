import { useGame } from "../context/GameContext";

export default function WelcomeScreen() {
  const { startGame } = useGame();

  return (
    <section className="card">
      <h1>Whack-a-Mole</h1>
      <p>Instructions:</p>
      <ol>
        <li>Click Play to start.</li>
        <li>Click the mole to score points.</li>
        <li>The mole moves after every whack.</li>
        <li>Press Restart to go back.</li>
      </ol>

      <button className="btn" onClick={startGame}>
        Play
      </button>
    </section>
  );
}
