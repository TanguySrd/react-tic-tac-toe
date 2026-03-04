export default function Square({ value, isHighlighted, onSquareClick }) {
  return (
    <button
      className={`square ${isHighlighted ? "highlighted" : ""}`}
      onClick={onSquareClick}
    >
      {value}
    </button>
  );
}
