import { useState } from 'react'
import { findCorrectWordPuzzleAnswer, sortWordTiles } from '../game/inventory'
import type { WordPuzzleDefinition, WordTile } from '../game/types'
import './PaintingPuzzleModal.css'
import { playSound } from '../game/sound'

interface PaintingPuzzleModalProps {
  puzzle: WordPuzzleDefinition
  inventory: WordTile[]
  keyOwned: boolean
  isCleared: boolean
  rewardLabel?: string
  onClose: () => void
  onSolve: (tileIds: string[], answerId: string) => void
  soundEnabled: boolean
}

const TILES_PER_PAGE = 12

export function PaintingPuzzleModal({ puzzle, inventory, keyOwned, isCleared, rewardLabel, onClose, onSolve, soundEnabled }: PaintingPuzzleModalProps) {
  const [slots, setSlots] = useState<Array<string | null>>(() => Array(puzzle.answers[0].words.length).fill(null))
  const [selectedTileId, setSelectedTileId] = useState<string | null>(null)
  const [currentPage, setCurrentPage] = useState(0)
  const [feedback, setFeedback] = useState<'incorrect' | null>(null)

  const sortedInventory = sortWordTiles(inventory)
  const pageCount = Math.max(1, Math.ceil(sortedInventory.length / TILES_PER_PAGE))
  const pageIndex = Math.min(currentPage, pageCount - 1)
  const visibleTiles = sortedInventory.slice(
    pageIndex * TILES_PER_PAGE,
    (pageIndex + 1) * TILES_PER_PAGE,
  )
  const tilesById = new Map(inventory.map((tile) => [tile.id, tile]))
  const placedTileIds = new Set(slots.filter((tileId): tileId is string => tileId !== null))

  function selectTile(tileId: string) {
    if (isCleared || placedTileIds.has(tileId)) return
    playSound('tile-select', soundEnabled)
    setSelectedTileId((current) => current === tileId ? null : tileId)
    setFeedback(null)
  }

  function clickSlot(index: number) {
    if (isCleared) return

    const placedTileId = slots[index]
    if (placedTileId) {
      playSound('tile-place', soundEnabled)
      setSlots((current) => current.map((tileId, slotIndex) => slotIndex === index ? null : tileId))
      if (selectedTileId === placedTileId) setSelectedTileId(null)
      setFeedback(null)
      return
    }

    if (!selectedTileId || placedTileIds.has(selectedTileId)) return
    playSound('tile-place', soundEnabled)
    const nextSlots = slots.map((tileId, slotIndex) => slotIndex === index ? selectedTileId : tileId)
    setSlots(nextSlots)
    setSelectedTileId(null)
    if (nextSlots.every((tileId) => tileId !== null)) {
      const tileIds = nextSlots as string[]
      const answerId = findCorrectWordPuzzleAnswer(puzzle, inventory, tileIds)
      if (answerId) {
        setFeedback(null)
        onSolve(tileIds, answerId)
      } else {
        setFeedback('incorrect')
      }
    } else {
      setFeedback(null)
    }
  }

  return (
    <section className="painting-puzzle" role="dialog" aria-modal="true" aria-label={`${puzzle.title} puzzle`}>
      <div className="painting-puzzle__panel">
        <header className={`painting-puzzle__header${keyOwned ? ' painting-puzzle__header--key-owned' : ''}`}>
          <h2>{puzzle.title}</h2>
          <button className="painting-puzzle__close" type="button" onClick={onClose}>CLOSE</button>
        </header>

        <div className="painting-puzzle__columns">
          <section className="painting-puzzle__art-column" aria-label={`${puzzle.title} answer`}>
            {puzzle.imagePath
              ? <img className="painting-puzzle__art" src={puzzle.imagePath} alt={puzzle.title} />
              : <div className="painting-puzzle__art-placeholder" aria-hidden="true">?</div>}
            <div className="painting-puzzle__plaque" aria-label="Answer slots">
              <div className="painting-puzzle__slots">
                {puzzle.answers[0].words.map((_, index) => {
                  const tileId = slots[index]
                  const word = isCleared
                    ? puzzle.answers[0].words[index]
                    : tileId ? tilesById.get(tileId)?.word : null

                  return (
                    <button
                      className={`painting-puzzle__slot${word ? ' painting-puzzle__slot--filled' : ''}`}
                      key={`${puzzle.id}-slot-${index}`}
                      type="button"
                      aria-label={word ? `Slot ${index + 1}: ${word}. Click to return tile` : `Empty slot ${index + 1}`}
                      onClick={() => clickSlot(index)}
                      disabled={isCleared}
                    >
                      {word && <span className="painting-puzzle__slot-word" data-length={word.length}>{word}</span>}
                    </button>
                  )
                })}
              </div>
            </div>
          </section>

          <section className="painting-puzzle__inventory" aria-label="Word tile inventory">
            <div className="painting-puzzle__inventory-heading">
              <span>WORD TILES</span>
              <span>{inventory.length} TILES</span>
            </div>
            <div className="painting-puzzle__tile-grid">
              {Array.from({ length: TILES_PER_PAGE }, (_, index) => {
                const tile = visibleTiles[index]
                if (!tile) return <span className="painting-puzzle__tile-placeholder" key={`empty-${pageIndex}-${index}`} />

                const isPlaced = placedTileIds.has(tile.id)
                const isSelected = selectedTileId === tile.id
                return (
                  <button
                    className={`painting-puzzle__tile${isPlaced ? ' painting-puzzle__tile--used' : ''}${isSelected ? ' painting-puzzle__tile--selected' : ''}`}
                    key={tile.id}
                    type="button"
                    aria-pressed={isSelected}
                    aria-label={`${tile.word}${isPlaced ? ', placed in a slot' : ''}`}
                    disabled={isPlaced || isCleared}
                    onClick={() => selectTile(tile.id)}
                  >
                    {tile.word}
                    {isPlaced && <span className="painting-puzzle__tile-mark" aria-hidden="true">IN USE</span>}
                  </button>
                )
              })}
            </div>

            <div className="painting-puzzle__page-controls">
              <button type="button" onClick={() => setCurrentPage((page) => Math.max(0, page - 1))} disabled={pageIndex === 0}>
                PREV
              </button>
              <span aria-live="polite">PAGE {pageIndex + 1} / {pageCount}</span>
              <button type="button" onClick={() => setCurrentPage((page) => Math.min(pageCount - 1, page + 1))} disabled={pageIndex >= pageCount - 1}>
                NEXT
              </button>
            </div>

            <p className="painting-puzzle__feedback" aria-live="polite">
              {isCleared
                ? rewardLabel ? `Solved. Reward: ${rewardLabel}.` : 'Solved.'
                : feedback === 'incorrect'
                  ? 'That is not the proverb. Your tiles are still in place.'
                  : 'Select a tile, then select a slot.'}
            </p>
            <div className="painting-puzzle__actions">
              <button
                type="button"
                onClick={() => {
                  playSound('tile-place', soundEnabled)
                  setSlots(Array(puzzle.answers[0].words.length).fill(null))
                  setSelectedTileId(null)
                  setFeedback(null)
                }}
                disabled={isCleared}
              >RESET</button>
            </div>
          </section>
        </div>
      </div>
    </section>
  )
}
