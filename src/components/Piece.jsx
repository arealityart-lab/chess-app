import './Piece.css'

const PIECE_UNICODE = {
  wk: '♔', wq: '♕', wr: '♖', wb: '♗', wn: '♘', wp: '♙',
  bk: '♚', bq: '♛', br: '♜', bb: '♝', bn: '♞', bp: '♟',
}

function Piece({ piece }) {
  const key = piece.color + piece.type
  return (
    <span className={`piece ${piece.color === 'w' ? 'white' : 'black'}`}>
      {PIECE_UNICODE[key]}
    </span>
  )
}

export default Piece
