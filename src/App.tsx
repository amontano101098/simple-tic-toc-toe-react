import { useState, useEffect } from "react";
import "./App.css";

type Player = "X" | "O" | null;

type WinnerResult = {
  player: "X" | "O";
  line: number[];
} | null;

function App() {
  const [board, setBoard] = useState<Player[]>(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);
  const [isDraw, setIsDraw] = useState(false);

  const result = calculateWinner(board);

  function handleClick(index: number) {
    if (board[index] || result || isDraw) return;

    const newBoard = [...board];
    newBoard[index] = isXNext ? "X" : "O";

    setBoard(newBoard);
    setIsXNext(!isXNext);
  }

  function resetGame() {
    setBoard(Array(9).fill(null));
    setIsXNext(true);
    setIsDraw(false);
  }

  /* 🔹 Detect DRAW */
  useEffect(() => {
    if (!result && board.every(cell => cell !== null)) {
      setIsDraw(true);

      const timer = setTimeout(() => {
        resetGame();
      }, 2000);

      return () => clearTimeout(timer);
    }
  }, [board, result]);

  /* 🔹 Auto reset on WIN */
  useEffect(() => {
    if (result) {
      const timer = setTimeout(() => {
        resetGame();
      }, 2000);

      return () => clearTimeout(timer);
    }
  }, [result]);

  return (
    <div className="container">
      <h1>Tic Tac Toe</h1>

      <h2>
        {result
          ? `Winner: ${result.player}`
          : isDraw
          ? "It's a Draw!"
          : `Next Player: ${isXNext ? "X" : "O"}`}
      </h2>

      <div className="board-wrapper">
        {result && (
          <div className={`win-line line-${getLineClass(result.line)}`} />
        )}

        <div className="board">
          {board.map((cell, index) => (
            <button
              key={index}
              className={`cell ${
                result?.line.includes(index) ? "winner-cell" : ""
              }`}
              onClick={() => handleClick(index)}
            >
              {cell}
            </button>
          ))}
        </div>
      </div>

      <button className="reset" onClick={resetGame}>
        Reset Game
      </button>
    </div>
  );
}

/* 🔹 WINNER LOGIC */
function calculateWinner(board: Player[]): WinnerResult {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  for (let line of lines) {
    const [a, b, c] = line;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { player: board[a], line };
    }
  }

  return null;
}

/* 🔹 MAP LINE → CSS CLASS */
function getLineClass(line: number[]) {
  const map: Record<string, string> = {
    "0,1,2": "row-1",
    "3,4,5": "row-2",
    "6,7,8": "row-3",
    "0,3,6": "col-1",
    "1,4,7": "col-2",
    "2,5,8": "col-3",
    "0,4,8": "diag-1",
    "2,4,6": "diag-2",
  };

  return map[line.join(",")];
}

export default App;
