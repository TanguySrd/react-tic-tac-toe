import Square from "./Square";

export default function Board({ xIsNext, squares, winnerInfo, onPlay }) {
  function handleClick(i) {
    if (squares[i] || winnerInfo) return;
    const nextSquares = squares.slice();
    nextSquares[i] = xIsNext ? "X" : "O";
    onPlay(nextSquares, i);
  }

  const status = winnerInfo
    ? `${winnerInfo.winner} won!`
    : `Next player: ${xIsNext ? "X" : "O"}`;

  const winningLine = winnerInfo?.winningLine ?? [];

  return (
    <>
      <div className="status">{status}</div>
      {[...Array(3)].map((_, row) => (
        <div className="board-row" key={row}>
          {[...Array(3)].map((_, col) => {
            const index = row * 3 + col;
            return (
              <Square
                key={index}
                value={squares[index]}
                isHighlighted={winningLine.includes(index)}
                onSquareClick={() => handleClick(index)}
              />
            );
          })}
        </div>
      ))}
    </>
  );
}
