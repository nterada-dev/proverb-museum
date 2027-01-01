import { useState } from 'react'
import type { CSSProperties } from 'react'
import { innerRoomBackgroundPaths } from '../game/assets'
import { PaintingPuzzleModal } from './PaintingPuzzleModal'
import type { WordPuzzleDefinition, WordTile } from '../game/types'
import './InnerRoomScreen.css'

interface InnerRoomScreenProps {
  inventory: WordTile[]
  keyOwned: boolean
  puzzle: WordPuzzleDefinition
  onBack: () => void
  onReturnToTitle: () => void
  onOpenHowTo: () => void
  onSolve: (tileIds: string[], answerId: string) => void
  soundEnabled: boolean
}

export function InnerRoomScreen({ inventory, keyOwned, puzzle, onBack, onReturnToTitle, onOpenHowTo, onSolve, soundEnabled }: InnerRoomScreenProps) {
  const [puzzleOpen, setPuzzleOpen] = useState(false)
  return (
    <section className="inner-room" style={{ '--room-background': `url("${innerRoomBackgroundPaths.closed}")` } as CSSProperties} aria-label="Inner room">
      <button className="inner-room__back" type="button" onClick={onBack} disabled={puzzleOpen} aria-label="Return to gallery door">
        <span className="direction-arrow direction-arrow--down" aria-hidden="true" />
      </button>
      <button className="gallery__title-button" type="button" onClick={onReturnToTitle}>TITLE</button>
      <button className="game-help-button" type="button" onClick={onOpenHowTo}>遊び方</button>
      <button className="inner-room__door" type="button" onClick={() => setPuzzleOpen(true)} aria-label="Open final proverb puzzle" />
      {puzzleOpen && <PaintingPuzzleModal puzzle={puzzle} inventory={inventory} keyOwned={keyOwned} isCleared={false} soundEnabled={soundEnabled} onClose={() => setPuzzleOpen(false)} onSolve={onSolve} />}
    </section>
  )
}
