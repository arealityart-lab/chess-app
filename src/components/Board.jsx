import Square from './Square'
import PromotionModal from './PromotionModal'
import './Board.css'

const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h']
const RANKS = ['8', '7', '6', '5', '4', '3', '2', '1']

function Board({ game, selectedSquare, legalMoves, lastMove, onSquareClick, promotionPending, onPromotion }) {
  const squares = []

  for (const rank of RANKS) {
    for (const file of FILES) {
      const square = file + rank
      const piece = game.get(square)
      const isLight = (FILES.indexOf(file) + RANKS.indexOf(rank)) % 2 === 0
      const isSelected = square === selectedSquare
      const isLegal = legalMoves.includes(square)
      const isLastMove = lastMove && (square === lastMove.from || square === lastMove.to)
      const isCheck = game.inCheck() && piece?.type === 'k' && piece?.color === game.turn()

      squares.push(
        <Square
          key={square}
          square={square}
          piece={piece}
          isLight={isLight}
          isSelected={isSelected}
          isLegal={isLegal}
          isLastMove={isLastMove}
          isCheck={isCheck}
          onClick={() => onSquareClick(square)}
        />
      )
    }
  }

  return (
    <div className="board-wrapper">
      <div className="board">
        <div className="rank-labels">
          {RANKS.map(r => <span key={r}>{r}</span>)}
        </div>
        <div className="squares">
          {squares}
        </div>
        <div className="file-labels">
          {FILES.map(f => <span key={f}>{f}</span>)}
        </div>
      </div>
      {promotionPending && (
        <PromotionModal
          color={game.turn()}
          onSelect={onPromotion}
        />
      )}
    </div>
  )
}

export default Board
