
export function revealCells(row, column, board, size) {
  // Crear copia profunda del tablero
  const newBoard = board.map(fila =>
    fila.map(celda => ({ ...celda }))
  );

  const reveal = (r, c) => {
    // Límites
    if (r < 0 || r >= size || c < 0 || c >= size) return;

    const cell = newBoard[r][c];

    // Ya revelada o con bandera no hacer nada
    if (cell.revealed || cell.flagged) return;

    cell.revealed = true;

    // Si es un 0, expandir vecinos
    if (cell.number === 0) {
      for (let i = -1; i <= 1; i++) {
        for (let j = -1; j <= 1; j++) {
          if (i === 0 && j === 0) continue;
          reveal(r + i, c + j);
        }
      }
    }
  };

  reveal(row, column);

  return newBoard;
}
