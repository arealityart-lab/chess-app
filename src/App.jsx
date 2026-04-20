import { useState, useCallback } from 'react'
import { Chess } from 'chess.js'
import Board from './components/Board'
import GameInfo from './components/GameInfo'
import './App.css'

function App() {
  const [game, setGame] = useState(new Chess())
  const [selectedSquare, setSelectedSquare] = useState(null)
  const [legalMoves, setLegalMoves] = useState([])
  const [lastMove, setLastMove] = useState(null)
  const [promotionPending, setPromotionPending] = useState(null)

  const makeMove = useCallback((from, to, promotion = 'q') => {
    const gameCopy = new Chess(game.fen())
    const move = gameCopy.move({ from, to, promotion })
    if (!move) return false
    setGame(gameCopy)
    setLastMove({ from, to })
    setSelectedSquare(null)
    setLegalMoves([])
    return true
  }, [game])

  const handleSquareClick = useCallback((square) => {
    if (game.isGameOver()) return

    const piece = game.get(square)

    if (selectedSquare) {
      if (legalMoves.includes(square)) {
        const moves = game.moves({ square: selectedSquare, verbose: true })
        const move = moves.find(m => m.to === square)
        if (move?.flags.includes('p')) {
          setPromotionPending({ from: selectedSquare, to: square })
        } else {
          makeMove(selectedSquare, square)
        }
      } else if (piece && piece.color === game.turn()) {
        setSelectedSquare(square)
        const moves = game.moves({ square, verbose: true })
        setLegalMoves(moves.map(m => m.to))
      } else {
        setSelectedSquare(null)
        setLegalMoves([])
      }
    } else {
      if (piece && piece.color === game.turn()) {
        setSelectedSquare(square)
        const moves = game.moves({ square, verbose: true })
        setLegalMoves(moves.map(m => m.to))
      }
    }
  }, [game, selectedSquare, legalMoves, makeMove])

  const handlePromotion = useCallback((piece) => {
    if (!promotionPending) return
    makeMove(promotionPending.from, promotionPending.to, piece)
    setPromotionPending(null)
  }, [promotionPending, makeMove])

  const resetGame = useCallback(() => {
    setGame(new Chess())
    setSelectedSquare(null)
    setLegalMoves([])
    setLastMove(null)
    setPromotionPending(null)
  }, [])

  return (
    <div className="app">
      <h1>Chess</h1>
      <div className="game-container">
        <Board
          game={game}
          selectedSquare={selectedSquare}
          legalMoves={legalMoves}
          lastMove={lastMove}
          onSquareClick={handleSquareClick}
          promotionPending={promotionPending}
          onPromotion={handlePromotion}
        />
        <GameInfo game={game} onReset={resetGame} />
      </div>
    </div>
  )
}

export default App
