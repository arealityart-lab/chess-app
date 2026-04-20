import './GameInfo.css'

function GameInfo({ game, onReset }) {
  const history = game.history()
  const turn = game.turn() === 'w' ? 'White' : 'Black'

  let status
  if (game.isCheckmate()) {
    const winner = game.turn() === 'w' ? 'Black' : 'White'
    status = `Checkmate — ${winner} wins!`
  } else if (game.isDraw()) {
    if (game.isStalemate()) status = 'Stalemate — Draw'
    else if (game.isThreefoldRepetition()) status = 'Threefold repetition — Draw'
    else if (game.isInsufficientMaterial()) status = 'Insufficient material — Draw'
    else status = 'Draw'
  } else if (game.inCheck()) {
    status = `${turn} is in check`
  } else {
    status = `${turn} to move`
  }

  const moves = []
  for (let i = 0; i < history.length; i += 2) {
    moves.push({
      number: Math.floor(i / 2) + 1,
      white: history[i],
      black: history[i + 1] || '',
    })
  }

  return (
    <div className="game-info">
      <div className="status">{status}</div>
      <div className="move-history">
        {moves.length === 0 && <p className="no-moves">No moves yet</p>}
        {moves.map(m => (
          <div key={m.number} className="move-row">
            <span className="move-number">{m.number}.</span>
            <span className="move">{m.white}</span>
            <span className="move">{m.black}</span>
          </div>
        ))}
      </div>
      <button className="reset-btn" onClick={onReset}>New Game</button>
    </div>
  )
}

export default GameInfo
