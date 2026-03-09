
export function reviewVictory(size, board) {
    for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
            const cell = board[r][c]
            if (!cell.mine && !cell.revealed) {
                return false // aún hay celdas sin revelar
            }
        }
    }
    return true // todas las celdas sin minas reveladas
}