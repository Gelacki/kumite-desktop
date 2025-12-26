import React, { useState } from "react";
import { useMatch } from "../context/MatchContext";

const Atleta: React.FC<{ lado: "aka" | "ao" }> = ({ lado }) => {
  const {
    pontos,
    addPonto,
    togglePenalty,
    toggleSenshu,
    penaltiesActive,
    activeSenshu,
    winner,
  } = useMatch();
  const [nome, setNome] = useState(lado === "aka" ? "AKA" : "AO");

  const editName = () => {
    const novo = prompt(`Nome do Atleta ${lado.toUpperCase()}:`, nome);
    if (novo !== null)
      setNome(novo.trim() === "" ? (lado === "aka" ? "AKA" : "AO") : novo);
  };

  const isSenshuActive = activeSenshu === lado;

  const isWinner = winner === lado;

  return (
    <div className={`${lado} ${isWinner ? "blink" : ""}`} id={lado}>
      <span
        className="atleta-nome"
        id={`nome${lado === "aka" ? "Aka" : "Ao"}`}
        onClick={editName}
      >
        {nome}
      </span>
      <div className="pontos-container">
        {lado === "ao" && (
          <button
            className={`senshu-btn ${isSenshuActive ? "active" : ""}`}
            id="aoSenshu"
            onClick={() => toggleSenshu("ao")}
          >
            SENSHU
          </button>
        )}
        <div className="pontos" id={`pontos${lado === "aka" ? "Aka" : "Ao"}`}>
          {pontos[lado]}
        </div>
        {lado === "aka" && (
          <button
            className={`senshu-btn ${isSenshuActive ? "active" : ""}`}
            id="akaSenshu"
            onClick={() => toggleSenshu("aka")}
          >
            SENSHU
          </button>
        )}
      </div>

      <div className="penalidades">
        <div
          className={`pen-btn ${penaltiesActive(lado, "C1") ? "active" : ""}`}
          id={`${lado}C1`}
          onClick={() => togglePenalty(lado, "C1")}
        >
          C1
        </div>
        <div
          className={`pen-btn ${penaltiesActive(lado, "C2") ? "active" : ""}`}
          id={`${lado}C2`}
          onClick={() => togglePenalty(lado, "C2")}
        >
          C2
        </div>
        <div
          className={`pen-btn ${penaltiesActive(lado, "C3") ? "active" : ""}`}
          id={`${lado}C3`}
          onClick={() => togglePenalty(lado, "C3")}
        >
          C3
        </div>
        <div
          className={`pen-btn ${penaltiesActive(lado, "HC") ? "active" : ""}`}
          id={`${lado}HC`}
          onClick={() => togglePenalty(lado, "HC")}
        >
          HC
        </div>
        <div
          className={`pen-btn H ${penaltiesActive(lado, "H") ? "active" : ""}`}
          id={`${lado}H`}
          onClick={() => togglePenalty(lado, "H")}
        >
          H
        </div>
      </div>

      <div className="botoes">
        <button
          data-action="add-ponto"
          data-atleta={lado}
          data-valor="1"
          onClick={() => addPonto(lado, 1)}
        >
          Yuko
        </button>
        <button
          data-action="add-ponto"
          data-atleta={lado}
          data-valor="2"
          onClick={() => addPonto(lado, 2)}
        >
          Wazari
        </button>
        <button
          data-action="add-ponto"
          data-atleta={lado}
          data-valor="3"
          onClick={() => addPonto(lado, 3)}
        >
          Ippon
        </button>
        <button
          data-action="add-ponto"
          data-atleta={lado}
          data-valor="-1"
          onClick={() => addPonto(lado, -1)}
        >
          -1
        </button>
      </div>
    </div>
  );
};

export default Atleta;
