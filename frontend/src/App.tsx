import { useState } from 'react'
import { GameViewport } from './components/GameViewport'
import { GalleryPlaceholder } from './screens/GalleryPlaceholder'
import { TitleScreen } from './screens/TitleScreen'
import { createInitialSave, readSave, writeSave } from './game/save'
import type { GameSave } from './game/types'
import './App.css'

type Screen = 'title' | 'gallery'

function App() {
  const [screen, setScreen] = useState<Screen>('title')
  const [save, setSave] = useState<GameSave | null>(() => readSave())

  function startNewGame() {
    if (save && !window.confirm('Start a new game and replace the existing save?')) return
    const initialSave = createInitialSave()
    writeSave(initialSave)
    setSave(readSave())
    setScreen('gallery')
  }

  function continueGame() {
    const loadedSave = readSave()
    if (!loadedSave) {
      setSave(null)
      return
    }
    setSave(loadedSave)
    setScreen('gallery')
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
            <TitleScreen canContinue={save !== null} onNewGame={startNewGame} onContinue={continueGame} />
          ) : (
            <GalleryPlaceholder onReturnToTitle={() => setScreen('title')} />
          )}
        </GameViewport>
      </div>
      <footer className="page-footer">© 2026 Proverb Museum</footer>
    </main>
  )
}

export default App
