import { createContext, useContext, useState } from "react";

const GameContext = createContext(null);

function getRandomIndex(max) {
  return Math.floor(Math.random() * max);
}

export function GameProvider({ children }) {
  const HOLE_COUNT = 6;

  const [screen, setScreen] = useState("welcome"); // "welcome" or "play"
  const [score, setScore] = useState(0);
  const [moleIndex, setMoleIndex] = useState(() => getRandomIndex(HOLE_COUNT));

  // Derived array (not stored in state, so no mutation concerns)
  const holes = Array.from({ length: HOLE_COUNT }, (_, i) => i);

  function startGame() {
    setScore(0);
    setMoleIndex(getRandomIndex(HOLE_COUNT));
    setScreen("play");
  }

  function whackMole() {
    // score goes up by 1
    setScore((prev) => prev + 1);

    // mole moves to a random hole (allowed to be same hole)
    setMoleIndex(getRandomIndex(HOLE_COUNT));
  }

  function restartGame() {
    // back to welcome screen
    setScreen("welcome");
  }

  const value = {
    screen,
    score,
    holes,
    moleIndex,
    startGame,
    whackMole,
    restartGame,
  };

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
}

export function useGame() {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error("useGame must be used inside a GameProvider");
  return ctx;
}
