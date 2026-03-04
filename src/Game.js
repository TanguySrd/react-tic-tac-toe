import { useState } from "react";
import Board from "./Board";
import { calculateWinner } from "./utils";

export default function Game() {
  const [history, setHistory] = useState([Array(9).fill(null)]);
  const [moveLocations, setMoveLocations] = useState([null]);
  const [currentMove, setCurrentMove] = useState(0);
  const [ascendingSort, setAscendingSort] = useState(true);

  const xIsNext = currentMove % 2 === 0;
  const currentSquares = history[currentMove];
  const winnerInfo = calculateWinner(currentSquares);

  function handlePlay(nextSquares, clickedIndex) {
    const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];
    setHistory(nextHistory);
    setCurrentMove(nextHistory.length - 1);
    setMoveLocations((prev) => [
      ...prev.slice(0, currentMove + 1),
      clickedIndex,
    ]);
  }

  const moves = history.map((_, move) => {
    const location = moveLocations[move];
    const row = Math.floor(location / 3) + 1;
    const col = (location % 3) + 1;

    const player = move % 2 === 1 ? "X" : "O";
    const locationStr = move > 0 ? `${player}(${row}, ${col})` : "";
    const description =
      move > 0 ? `Go to move #${move} ${locationStr}` : "Go to game start";
    return (
      <li key={move}>
        {move === currentMove ? (
          <span>
            You are at move #{move} {locationStr}
          </span>
        ) : (
          <button onClick={() => setCurrentMove(move)}>{description}</button>
        )}
      </li>
    );
  });

  return (
    <div className="game">
      <div className="game-board">
        <Board
          xIsNext={xIsNext}
          squares={currentSquares}
          winnerInfo={winnerInfo}
          onPlay={handlePlay}
        />
      </div>
      <div className="game-info">
        <button onClick={() => setAscendingSort((a) => !a)}>Switch sort</button>
        <ol>{ascendingSort ? moves : [...moves].reverse()}</ol>
      </div>
    </div>
  );
}
