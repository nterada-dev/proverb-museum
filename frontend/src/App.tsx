import { useState } from 'react'
import { GameViewport } from './components/GameViewport'
import { GalleryPlaceholder } from './screens/GalleryPlaceholder'
import { TitleScreen } from './screens/TitleScreen'
import { createInitialSave, readSave, writeSave } from './game/save'
import { readSoundSetting, writeSoundSetting } from './game/settings'
import { completePaintingPuzzle, createInitialGameRunState } from './game/inventory'
import { paintingPuzzles } from './game/puzzles'
import type { GalleryLocation } from './game/gallery'
import type { GameRunState, GameSave, PaintingId, PuzzleReward } from './game/types'
import { PaintingPuzzleModal } from './screens/PaintingPuzzleModal'
import { RewardModal } from './screens/RewardModal'
import './App.css'

type Screen = 'title' | 'gallery'

function App() {
  const [screen, setScreen] = useState<Screen>('title')
  const [save, setSave] = useState<GameSave | null>(() => readSave())
  const [soundEnabled, setSoundEnabled] = useState(() => readSoundSetting())
  const [galleryLocation, setGalleryLocation] = useState<GalleryLocation>('painting-1')
  const [gameRunState, setGameRunState] = useState<GameRunState | null>(null)
  const [activePuzzleId, setActivePuzzleId] = useState<PaintingId | null>(null)
  const [acquiredReward, setAcquiredReward] = useState<PuzzleReward | null>(null)
  const activePuzzle = activePuzzleId ? paintingPuzzles[activePuzzleId] : null

  function startNewGame() {
    if (save && !window.confirm('新しいゲームを開始し、既存のセーブデータを上書きしますか？')) return
    const initialSave = createInitialSave()
    writeSave(initialSave)
    setSave(readSave())
    setGameRunState(createInitialGameRunState())
    setActivePuzzleId(null)
    setAcquiredReward(null)
    setGalleryLocation('painting-1')
    setScreen('gallery')
  }

  function continueGame() {
    const loadedSave = readSave()
    if (!loadedSave) {
      setSave(null)
      return
    }
    setSave(loadedSave)
    setGameRunState((current) => current ?? createInitialGameRunState())
    setActivePuzzleId(null)
    setAcquiredReward(null)
    setGalleryLocation('painting-1')
    setScreen('gallery')
  }

  function toggleSound() {
    setSoundEnabled((current) => {
      const next = !current
      writeSoundSetting(next)
      return next
    })
  }

  return (
    <main className="page-shell">
      <header className="page-header" aria-label="Proverb Museum game">
        <span className="page-header__mark" aria-hidden="true">✦</span>
        <span>A browser escape room</span>
      </header>
      <div className="game-region">
        <GameViewport>
          {screen === 'title' ? (
            <TitleScreen
              canContinue={save !== null}
              soundEnabled={soundEnabled}
              onToggleSound={toggleSound}
              onNewGame={startNewGame}
              onContinue={continueGame}
            />
          ) : (
            <GalleryPlaceholder
              location={galleryLocation}
              onMove={setGalleryLocation}
              onReturnToTitle={() => setScreen('title')}
              onOpenPuzzle={setActivePuzzleId}
              solvedProverb={galleryLocation !== 'locked-door' && gameRunState?.clearedPaintings.includes(galleryLocation)
                ? paintingPuzzles[galleryLocation].answerWords.join(' ')
                : ''}
            />
          )}
          {screen === 'gallery' && activePuzzle && gameRunState && (
            <PaintingPuzzleModal
              puzzle={activePuzzle}
              inventory={gameRunState.inventory}
              keyOwned={gameRunState.keyOwned}
              isCleared={gameRunState.clearedPaintings.includes(activePuzzle.id)}
              onClose={() => setActivePuzzleId(null)}
              onSolve={(tileIds) => {
                const nextState = completePaintingPuzzle(gameRunState, activePuzzle, tileIds)
                if (nextState === gameRunState) return
                setGameRunState(nextState)
                setActivePuzzleId(null)
                setAcquiredReward(activePuzzle.reward)
              }}
            />
          )}
          {screen === 'gallery' && acquiredReward && (
            <RewardModal reward={acquiredReward} onClose={() => setAcquiredReward(null)} />
          )}
          {screen === 'gallery' && gameRunState?.keyOwned && (
            <div className="key-indicator" role="status" aria-label="Key acquired">
              <svg className="key-indicator__icon" viewBox="0 0 32 32" aria-hidden="true">
                <circle cx="10" cy="10" r="6" />
                <path d="M14.3 14.3 27 27m-5-5 3-3m-7 1 3-3" />
              </svg>
              <span>KEY</span>
            </div>
          )}
        </GameViewport>
      </div>
      <footer className="page-footer">© 2026 Proverb Museum</footer>
    </main>
  )
}

export default App
