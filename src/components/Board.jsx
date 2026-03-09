import { useBoard } from "../hooks/useBoard"
import Cell from "./Cell"
import "./Board.css"

export default function Board({ size, mines, onShowMessage}) {
  const { board, revealCell, flagCell } = useBoard(size, mines)

  return (
    <div
      style={{
        gridTemplateColumns: `repeat(${size}, 35px)`,
      }}
      id="board"
    >
      {board.map((row, rowIndex) =>
        row.map((cell, columnIndex) => (
          <Cell
            key={`${rowIndex}-${columnIndex}`}
            cell={cell}
            onReveal={() => revealCell(rowIndex, columnIndex, onShowMessage)}
            onFlag={(e) => {
              e.preventDefault();
              flagCell(rowIndex, columnIndex);
            }}
          />
        ))
      )}
    </div>
  )
}

