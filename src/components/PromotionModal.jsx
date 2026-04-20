import './PromotionModal.css'

const PIECES = [
  { type: 'q', label: '♕', labelB: '♛', name: 'Queen' },
  { type: 'r', label: '♖', labelB: '♜', name: 'Rook' },
  { type: 'b', label: '♗', labelB: '♝', name: 'Bishop' },
  { type: 'n', label: '♘', labelB: '♞', name: 'Knight' },
]

function PromotionModal({ color, onSelect }) {
  return (
    <div className="promotion-overlay">
      <div className="promotion-modal">
        <p>Promote pawn to:</p>
        <div className="promotion-choices">
          {PIECES.map(p => (
            <button key={p.type} onClick={() => onSelect(p.type)} title={p.name}>
              <span className={color === 'w' ? 'white' : 'black'}>
                {color === 'w' ? p.label : p.labelB}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default PromotionModal
