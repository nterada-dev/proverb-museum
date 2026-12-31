import { useState } from 'react'
import { GameViewport } from './components/GameViewport'
import { GalleryPlaceholder } from './screens/GalleryPlaceholder'
import { TitleScreen } from './screens/TitleScreen'
import { createInitialSave, readSave, writeSave } from './game/save'
import { readSoundSetting, writeSoundSetting } from './game/settings'
import type { GalleryLocation } from './game/gallery'
import type { GameSave } from './game/types'
import './App.css'

type Screen = 'title' | 'gallery'

function App() {
  const [screen, setScreen] = useState<Screen>('title')
  const [save, setSave] = useState<GameSave | null>(() => readSave())
  const [soundEnabled, setSoundEnabled] = useState(() => readSoundSetting())
  const [galleryLocation, setGalleryLocation] = useState<GalleryLocation>('painting-1')

  function startNewGame() {
    if (save && !window.confirm('新しいゲームを開始し、既存のセーブデータを上書きしますか？')) return
    const initialSave = createInitialSave()
    writeSave(initialSave)
    setSave(readSave())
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
            />
          )}
        </GameViewport>
      </div>
      <footer className="page-footer">© 2026 Proverb Museum</footer>
    </main>
  )
}

export default App
