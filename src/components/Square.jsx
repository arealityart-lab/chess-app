import Piece from './Piece'
import './Square.css'

function Square({ square, piece, isLight, isSelected, isLegal, isLastMove, isCheck, onClick }) {
  const classes = [
    'square',
    isLight ? 'light' : 'dark',
    isSelected ? 'selected' : '',
    isLastMove ? 'last-move' : '',
    isCheck ? 'in-check' : '',
  ].filter(Boolean).join(' ')

  return (
    <div className={classes} onClick={onClick}>
      {piece && <Piece piece={piece} />}
      {isLegal && <div className={`legal-dot ${piece ? 'capture' : ''}`} />}
    </div>
  )
}

export default Square
