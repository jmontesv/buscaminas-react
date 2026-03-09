
export function showAllMines(size, board) {
    for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
            if (board[r][c].mine) {
                board[r][c].revealed = true
            }
        }
    }
    return board
}