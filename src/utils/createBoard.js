
export function createBoard(size, mines) {
    let board = []

    for (let r = 0; r < size; r++) {
        let row = []
        for (let c = 0; c < size; c++) {
            row.push({
                mine: false,
                revealed: false,
                flagged: false,
                number: 0,
            })
        }
        board.push(row)
    }
    board = placeMines(mines, size, board)

    // Calcular números para cada celda que no es mina
    for (let row = 0; row < size; row++) {
        for (let column = 0; column < size; column++) {
            if (!board[row][column].mine) {
                board = countMinesAround(row, column, board, size)
            }
        }
    }
    return board
}

function placeMines(amount, size, board) {
    let minesPlaced = 0

    while (minesPlaced < amount) {
        const row = Math.floor(Math.random() * size)
        const column = Math.floor(Math.random() * size)

        // Solo coloca si no hay mina ya
        if (!board[row][column].mine) {
            board[row][column].mine = true
            minesPlaced++
        }
    }
    return board
}

function countMinesAround(row, column, board, size) {   
  let counter = 0 // 

  for (let i = -1; i <= 1; i++) {
    for (let j = -1; j <= 1; j++) {
      
      
      if (i === 0 && j === 0) continue

      // Coordenadas vecinas
      const nr = row + i
      const nc = column + j

      // Comprobar que están dentro del tablero
      if (nr >= 0 && nr < size && nc >= 0 && nc < size) {
        if (board[nr][nc].mine) counter++
      }
    }
  }
  // Guardar el resultado en la celda actual
  board[row][column].number = counter
  return board
}