import React from "react";
import { useMatch } from "../context/MatchContext";

const Controles: React.FC = () => {
  const { startTimer, pauseTimer, resetAll, setDuration } = useMatch();

  const definirTempo = () => {
    const newMin = prompt("Enter minutes:", "3");
    const newSec = prompt("Enter seconds:", "00");
    const min = parseInt(newMin || "0", 10);
    const sec = parseInt(newSec || "0", 10);
    if (!isNaN(min) && !isNaN(sec) && min >= 0 && sec >= 0 && sec < 60) {
      setDuration(min * 60 + sec);
    } else {
      alert(
        "Invalid time entered. Please enter valid numbers for minutes (>=0) and seconds (0-59)."
      );
    }
  };

  const toggleFull = () => {
    if (!document.fullscreenElement)
      document.documentElement
        .requestFullscreen()
        .catch((err) => alert(`Error: ${err.message}`));
    else document.exitFullscreen();
  };

  return (
    <div className="controle">
      <button data-action="definir-tempo" onClick={definirTempo}>
        Tempo
      </button>
      <button data-action="start-timer" onClick={startTimer}>
        Inicio
      </button>
      <button data-action="pause-timer" onClick={pauseTimer}>
        Pausa
      </button>
      <button data-action="reset-all" onClick={resetAll}>
        Reset
      </button>
      <button data-action="toggle-fullscreen" onClick={toggleFull}>
        Tela Cheia
      </button>
    </div>
  );
};

export default Controles;
