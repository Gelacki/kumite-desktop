import React from "react";
import { MatchProvider } from "./context/MatchContext";
import Atleta from "./components/Atleta";
import Cronometro from "./components/Cronometro";
import Controles from "./components/Controles";
import "./style.css";

export default function App() {
  return (
    <MatchProvider>
      <div className="placar-root">
        <div className="placar">
          <Atleta lado="ao" />
          <Atleta lado="aka" />
        </div>
        <Cronometro />
        <Controles />
      </div>
    </MatchProvider>
  );
}
