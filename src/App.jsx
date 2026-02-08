import WelcomeScreen from "../components/WelcomeScreen";
import GameScreen from "../components/GameScreen";
import { useGame } from "../context/GameContext";

export default function App() {
  const { screen } = useGame();

  return (
    <div className="app">
      {screen === "welcome" ? <WelcomeScreen /> : <GameScreen />}
    </div>
  );
}
