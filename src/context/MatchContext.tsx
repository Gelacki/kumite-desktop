import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

type Lado = "aka" | "ao";

interface MatchContextType {
  pontos: { aka: number; ao: number };
  addPonto: (atleta: Lado, valor: number) => void;
  togglePenalty: (atleta: Lado, tipo: string) => void;
  toggleSenshu: (lado: Lado) => void;
  penaltiesActive: (atleta: Lado, tipo: string) => boolean;
  startTimer: () => void;
  pauseTimer: () => void;
  resetAll: () => void;
  timeLeft: number;
  duration: number;
  setDuration: (s: number) => void;
  formatTime: (s: number) => string;
  activeSenshu: Lado | null;
  matchEnded: boolean;
  winner: Lado | null;
}

const MatchContext = createContext<MatchContextType | undefined>(undefined);

export const useMatch = () => {
  const ctx = useContext(MatchContext);
  if (!ctx) throw new Error("useMatch must be used within MatchProvider");
  return ctx;
};

export const MatchProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [duration, setDuration] = useState<number>(180);
  const [timeLeft, setTimeLeft] = useState<number>(duration);
  const [pontos, setPontos] = useState<{ aka: number; ao: number }>({
    aka: 0,
    ao: 0,
  });
  const [activeSenshu, setActiveSenshu] = useState<Lado | null>(null);
  const [matchEnded, setMatchEnded] = useState<boolean>(false);
  const [winner, setWinner] = useState<Lado | null>(null);
  const [penalties, setPenalties] = useState<Record<string, Set<string>>>({
    aka: new Set(),
    ao: new Set(),
  });

  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    setTimeLeft(duration);
  }, [duration]);

  useEffect(() => {
    // keyboard shortcuts
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (
        tag === "INPUT" ||
        tag === "TEXTAREA" ||
        (e.target as HTMLElement)?.isContentEditable
      )
        return;
      const key = (e.key || "").toLowerCase();

      if (e.code === "Space" || key === " ") {
        e.preventDefault();
        if (timerRef.current) pauseTimer();
        else startTimer();
        return;
      }

      // Pontos AO
      if (key === "1") {
        addPonto("ao", 1);
        return;
      }
      if (key === "2") {
        addPonto("ao", 2);
        return;
      }
      if (key === "3") {
        addPonto("ao", 3);
        return;
      }

      // Pontos AKA
      if (key === "7") {
        addPonto("aka", 1);
        return;
      }
      if (key === "8") {
        addPonto("aka", 2);
        return;
      }
      if (key === "9") {
        addPonto("aka", 3);
        return;
      }

      // Faltas AO
      if (key === "q") {
        togglePenalty("ao", "C1");
        return;
      }
      if (key === "w") {
        togglePenalty("ao", "C2");
        return;
      }
      if (key === "e") {
        togglePenalty("ao", "C3");
        return;
      }
      if (key === "r") {
        togglePenalty("ao", "HC");
        return;
      }
      if (key === "t") {
        togglePenalty("ao", "H");
        return;
      }

      // Faltas AKA
      if (key === "u") {
        togglePenalty("aka", "C1");
        return;
      }
      if (key === "i") {
        togglePenalty("aka", "C2");
        return;
      }
      if (key === "o") {
        togglePenalty("aka", "C3");
        return;
      }
      if (key === "p") {
        togglePenalty("aka", "HC");
        return;
      }
      if (key === "l") {
        togglePenalty("aka", "H");
        return;
      }
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [pontos, penalties, activeSenshu, matchEnded, timeLeft]);

  const startTimer = () => {
    if (timerRef.current || matchEnded) return;
    timerRef.current = window.setInterval(() => {
      setTimeLeft((prev) => Math.max(0, prev - 1));
    }, 1000) as unknown as number;
  };

  const pauseTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  const resetAll = () => {
    pauseTimer();
    setPontos({ aka: 0, ao: 0 });
    setPenalties({ aka: new Set(), ao: new Set() });
    setActiveSenshu(null);
    setMatchEnded(false);
    setTimeLeft(duration);
  };

  const addPonto = (atleta: Lado, valor: number) => {
    if (matchEnded) return;
    setPontos((prev) => {
      const novo = { ...prev };
      novo[atleta] = Math.max(0, novo[atleta] + valor);
      // give senshu if first point
      const totalPoints = prev.aka + prev.ao;
      if (totalPoints === 0 && valor > 0 && activeSenshu === null) {
        setActiveSenshu(atleta);
      }
      return novo;
    });
  };

  const togglePenalty = (atleta: Lado, tipo: string) => {
    if (matchEnded && tipo !== "H") return; // Hansoku can be toggled even after match ended
    setPenalties((prev) => {
      const copy = { ...prev };
      const set = new Set(copy[atleta]);
      if (set.has(tipo)) set.delete(tipo);
      else set.add(tipo);
      copy[atleta] = set;
      return copy;
    });
  };

  const penaltiesActive = (atleta: Lado, tipo: string) => {
    return penalties[atleta]?.has(tipo) ?? false;
  };

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
  };

  useEffect(() => {
    // Re-evaluate winner whenever relevant state changes
    setWinner(null);
    setMatchEnded(false);

    const akaHansoku = penalties["aka"]?.has("H");
    const aoHansoku = penalties["ao"]?.has("H");

    if (akaHansoku) {
      pauseTimer();
      setMatchEnded(true);
      setWinner("ao");
      return;
    }
    if (aoHansoku) {
      pauseTimer();
      setMatchEnded(true);
      setWinner("aka");
      return;
    }

    const diff = Math.abs(pontos.aka - pontos.ao);
    if (diff >= 8) {
      const vencedor: Lado = pontos.aka > pontos.ao ? "aka" : "ao";
      pauseTimer();
      setMatchEnded(true);
      setWinner(vencedor);
      return;
    }

    if (timeLeft === 0) {
      pauseTimer();
      setMatchEnded(true);

      let vencedor: Lado | null = null;
      if (pontos.aka > pontos.ao) vencedor = "aka";
      else if (pontos.ao > pontos.aka) vencedor = "ao";
      else {
        if (activeSenshu === "aka") vencedor = "aka";
        else if (activeSenshu === "ao") vencedor = "ao";
        else {
          const getPenaltyCount = (atleta: Lado) => {
            const list = ["C1", "C2", "C3", "HC", "H"];
            let count = 0;
            list.forEach((p) => {
              if (penalties[atleta]?.has(p)) count++;
            });
            return count;
          };
          const akaPen = getPenaltyCount("aka");
          const aoPen = getPenaltyCount("ao");
          if (akaPen < aoPen) vencedor = "aka";
          else if (aoPen < akaPen) vencedor = "ao";
          else vencedor = null;
        }
      }
      if (vencedor) setWinner(vencedor);
      return;
    }

    // No winner yet
  }, [pontos, penalties, timeLeft, activeSenshu]);

  return (
    <MatchContext.Provider
      value={{
        pontos,
        addPonto,
        togglePenalty,
        toggleSenshu: (lado) =>
          setActiveSenshu((prev) => (prev === lado ? null : lado)),
        penaltiesActive,
        startTimer,
        pauseTimer,
        resetAll,
        timeLeft,
        duration,
        setDuration,
        formatTime,
        activeSenshu,
        matchEnded,
        winner,
      }}
    >
      {children}
    </MatchContext.Provider>
  );
};
