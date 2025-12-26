import React, { useState } from "react";
import { useMatch } from "../context/MatchContext";

const Cronometro: React.FC = () => {
  const { timeLeft, duration, setDuration, formatTime } = useMatch();
  const [categoria, setCategoria] = useState("Masculino Sênior -60kg");
  const [divisao, setDivisao] = useState("Especial");

  const editText = (setter: (s: string) => void, defaultText: string) => {
    const novo = prompt(`Enter new text for ${defaultText}:`, defaultText);
    if (novo !== null) setter(novo.trim() === "" ? defaultText : novo);
  };

  return (
    <div className="cronometro-central" id="cronometroCentral">
      <div className="categoria">
        <span
          className="categoria-texto"
          id="categoria"
          onClick={() => editText(setCategoria, "Masculino Sênior -60kg")}
        >
          {categoria}
        </span>
      </div>
      <div className="divisao">
        <span
          className="divisao-texto"
          id="divisao"
          onClick={() => editText(setDivisao, "Especial")}
        >
          {divisao}
        </span>
      </div>
      <div
        className={`tempo ${timeLeft <= 15 && timeLeft > 0 ? "warning" : ""} ${
          timeLeft === 0 ? "final" : ""
        }`}
        id="timer"
      >
        {formatTime(timeLeft)}
      </div>
    </div>
  );
};

export default Cronometro;
