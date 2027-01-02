import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { GameViewport } from './components/GameViewport'
import { GalleryPlaceholder } from './screens/GalleryPlaceholder'
import { TitleScreen } from './screens/TitleScreen'
import { createSave, readSave, restoreGameRunState, writeSave } from './game/save'
import { endingImagePaths, innerRoomBackgroundPaths } from './game/assets'
import { readSoundSetting, writeSoundSetting } from './game/settings'
import { completeFinalPuzzle, completePaintingPuzzle, createInitialGameRunState } from './game/inventory'
import { asWordPuzzle, finalPuzzle, paintingPuzzles } from './game/puzzles'
import type { GalleryLocation } from './game/gallery'
import type { EndingId, FinalProverbId, GameRunState, GameSave, PaintingId, PuzzleReward } from './game/types'
import { PaintingPuzzleModal } from './screens/PaintingPuzzleModal'
import { RewardModal } from './screens/RewardModal'
import { InnerRoomScreen } from './screens/InnerRoomScreen'
import { EndingScreen } from './screens/EndingScreen'
import { HowToPlayModal } from './screens/HowToPlayModal'
import { playSound, stopAllSounds } from './game/sound'
import './App.css'

type Screen = 'title' | 'gallery' | 'inner-room' | 'room-opening' | 'room-fade-white' | 'ending'
const OPEN_ROOM_FADE_MS = 1000
const FADE_TO_WHITE_MS = 1000

function App() {
  const [screen, setScreen] = useState<Screen>('title')
  const [save, setSave] = useState<GameSave | null>(() => readSave())
  const [viewedEndings, setViewedEndings] = useState<EndingId[]>(() => readSave()?.viewedEndings ?? [])
  const [soundEnabled, setSoundEnabled] = useState(() => readSoundSetting())
  const [galleryLocation, setGalleryLocation] = useState<GalleryLocation>('painting-1')
  const [gameRunState, setGameRunState] = useState<GameRunState | null>(null)
  const [activePuzzleId, setActivePuzzleId] = useState<PaintingId | null>(null)
  const [acquiredReward, setAcquiredReward] = useState<PuzzleReward | null>(null)
  const [endingProverbId, setEndingProverbId] = useState<FinalProverbId | null>(null)
  const [isSceneTransitioning, setIsSceneTransitioning] = useState(false)
  const [isHowToOpen, setIsHowToOpen] = useState(false)
  const finalRevealStartedRef = useRef(false)
  const endingSoundPlayedRef = useRef<FinalProverbId | null>(null)
  const sceneTransitionTimerRef = useRef<number | null>(null)
  const sceneTransitionFirstFrameRef = useRef<number | null>(null)
  const sceneTransitionSecondFrameRef = useRef<number | null>(null)
  const activePuzzle = activePuzzleId ? paintingPuzzles[activePuzzleId] : null

  function persist(game: GameRunState, location: GalleryLocation, endings = viewedEndings, currentScene: 'gallery' | 'inner-room' = 'gallery') {
    const nextSave = createSave(game, location, endings, currentScene)
    writeSave(nextSave)
    setSave(nextSave)
  }

  function moveGallery(location: GalleryLocation) {
    setGalleryLocation(location)
    if (gameRunState) persist(gameRunState, location)
  }

  useEffect(() => () => {
    if (sceneTransitionTimerRef.current !== null) window.clearTimeout(sceneTransitionTimerRef.current)
    if (sceneTransitionFirstFrameRef.current !== null) window.cancelAnimationFrame(sceneTransitionFirstFrameRef.current)
    if (sceneTransitionSecondFrameRef.current !== null) window.cancelAnimationFrame(sceneTransitionSecondFrameRef.current)
  }, [])

  function transitionScene(action: () => void) {
    if (isSceneTransitioning) return
    setIsSceneTransitioning(true)
    sceneTransitionTimerRef.current = window.setTimeout(() => {
      action()
      sceneTransitionFirstFrameRef.current = window.requestAnimationFrame(() => {
        sceneTransitionSecondFrameRef.current = window.requestAnimationFrame(() => setIsSceneTransitioning(false))
      })
    }, 300)
  }

  useEffect(() => {
    if (screen === 'room-opening' && endingProverbId) {
      const preload = new Image()
      preload.src = endingImagePaths[endingProverbId]
      const timer = window.setTimeout(() => setScreen('room-fade-white'), OPEN_ROOM_FADE_MS)
      return () => window.clearTimeout(timer)
    }
    if (screen === 'room-fade-white') {
      const timer = window.setTimeout(() => setScreen('ending'), FADE_TO_WHITE_MS)
      return () => window.clearTimeout(timer)
    }
  }, [screen, endingProverbId])

  useLayoutEffect(() => {
    if (screen !== 'ending' || !endingProverbId) {
      endingSoundPlayedRef.current = null
      return
    }
    if (endingSoundPlayedRef.current === endingProverbId) return
    endingSoundPlayedRef.current = endingProverbId
    const sound = endingProverbId === 'actions-speak-louder-than-words'
      ? 'ending-1'
      : endingProverbId === 'a-watched-pot-never-boils'
        ? 'ending-2'
        : 'ending-3'
    playSound(sound, soundEnabled)
  }, [screen, endingProverbId, soundEnabled])

  function startNewGame() {
    if (save && !window.confirm('新しいゲームを開始し、既存のセーブデータを上書きしますか？')) return
    const initialState = createInitialGameRunState()
    const initialSave = createSave(initialState, 'painting-1', [])
    writeSave(initialSave)
    setSave(initialSave)
    setViewedEndings([])
    setGameRunState(initialState)
    setActivePuzzleId(null)
    setAcquiredReward(null)
    setEndingProverbId(null)
    setGalleryLocation('painting-1')
    setScreen('gallery')
    setIsHowToOpen(true)
    finalRevealStartedRef.current = false
  }

  function continueGame() {
    const loadedSave = readSave()
    if (!loadedSave) {
      setSave(null)
      return
    }
    setSave(loadedSave)
    setGameRunState(restoreGameRunState(loadedSave))
    setActivePuzzleId(null)
    setAcquiredReward(null)
    setEndingProverbId(null)
    setGalleryLocation(loadedSave.game.currentGalleryLocation)
    setScreen(loadedSave.game.currentScene)
    setIsHowToOpen(false)
    finalRevealStartedRef.current = false
  }

  function toggleSound() {
    if (soundEnabled) stopAllSounds()
    setSoundEnabled((current) => {
      const next = !current
      writeSoundSetting(next)
      return next
    })
  }

  return (
    <main className="page-shell">
      {!['room-opening', 'room-fade-white', 'ending'].includes(screen) && <header className="page-header" aria-label="Proverb Museum game">
        <span className="page-header__mark" aria-hidden="true">✦</span>
        <span>A browser escape room</span>
      </header>}
      <div className="game-region">
        <GameViewport>
          {screen === 'title' ? (
            <TitleScreen canContinue={save !== null} soundEnabled={soundEnabled} onToggleSound={toggleSound} onNewGame={startNewGame} onContinue={continueGame} viewedEndings={viewedEndings} />
          ) : screen === 'gallery' ? (
            <GalleryPlaceholder
              location={galleryLocation}
              onMove={moveGallery}
              onReturnToTitle={() => setScreen('title')}
              onOpenHowTo={() => setIsHowToOpen(true)}
              onOpenPuzzle={setActivePuzzleId}
              solvedProverb={galleryLocation !== 'locked-door' && gameRunState?.clearedPaintings.includes(galleryLocation)
                ? paintingPuzzles[galleryLocation].answerWords.join(' ') : ''}
              doorOpened={gameRunState?.galleryDoorOpened ?? false}
              keyOwned={gameRunState?.keyOwned ?? false}
              onDoorClick={() => {
                if (!gameRunState?.keyOwned) return
                if (!gameRunState.galleryDoorOpened) {
                  playSound('door-unlock', soundEnabled)
                  const next = gameRunState ? { ...gameRunState, galleryDoorOpened: true } : null
                  if (next) { setGameRunState(next); persist(next, galleryLocation) }
                } else transitionScene(() => {
                  persist(gameRunState, galleryLocation, viewedEndings, 'inner-room')
                  setScreen('inner-room')
                })
              }}
            />
          ) : screen === 'inner-room' && gameRunState ? (
            <InnerRoomScreen inventory={gameRunState.inventory} keyOwned={gameRunState.keyOwned} puzzle={finalPuzzle} soundEnabled={soundEnabled}
              onBack={() => transitionScene(() => { moveGallery('locked-door'); setScreen('gallery') })}
              onReturnToTitle={() => setScreen('title')}
              onOpenHowTo={() => setIsHowToOpen(true)}
              onSolve={(tileIds, answerId) => {
                const proverbId = answerId as FinalProverbId
                if (finalRevealStartedRef.current) return
                const nextState = completeFinalPuzzle(gameRunState, proverbId, tileIds, finalPuzzle)
                if (nextState === gameRunState) return
                finalRevealStartedRef.current = true
                setGameRunState(nextState)
                const endingId: EndingId = proverbId === 'actions-speak-louder-than-words' ? 'END1' : proverbId === 'a-watched-pot-never-boils' ? 'END2' : 'END3'
                const nextEndings = viewedEndings.includes(endingId) ? viewedEndings : [...viewedEndings, endingId]
                setViewedEndings(nextEndings)
                persist(nextState, galleryLocation, nextEndings, 'inner-room')
                setEndingProverbId(proverbId)
                playSound('final-reveal', soundEnabled)
                setScreen('room-opening')
              }} />
          ) : screen === 'room-opening' || screen === 'room-fade-white' ? (
            <section
              className={`inner-room inner-room--cinematic${screen === 'room-fade-white' ? ' inner-room--fade-white' : ''}`}
              style={{ '--room-background': `url("${innerRoomBackgroundPaths.closed}")` } as CSSProperties}
              aria-label="Opened inner room"
            >
              <img
                className={`inner-room__open-image${screen === 'room-opening' ? ' inner-room__open-image--fade-in' : ' inner-room__open-image--visible'}`}
                src={innerRoomBackgroundPaths.open}
                alt=""
              />
            </section>
          ) : screen === 'ending' && endingProverbId ? (
            <EndingScreen proverbId={endingProverbId} onReturnToTitle={() => setScreen('title')} />
          ) : null}

          {screen === 'gallery' && activePuzzle && gameRunState && (
            <PaintingPuzzleModal
              puzzle={asWordPuzzle(activePuzzle)}
              inventory={gameRunState.inventory}
              keyOwned={gameRunState.keyOwned}
              isCleared={gameRunState.clearedPaintings.includes(activePuzzle.id)}
              soundEnabled={soundEnabled}
              rewardLabel={activePuzzle.reward.kind === 'word' ? activePuzzle.reward.word : 'KEY'}
              onClose={() => setActivePuzzleId(null)}
              onSolve={(tileIds) => {
                const nextState = completePaintingPuzzle(gameRunState, activePuzzle, tileIds)
                if (nextState === gameRunState) return
                playSound('puzzle-correct', soundEnabled)
                setGameRunState(nextState)
                persist(nextState, galleryLocation)
                setActivePuzzleId(null)
                setAcquiredReward(activePuzzle.reward)
              }}
            />
          )}
          {screen === 'gallery' && acquiredReward && <RewardModal reward={acquiredReward} onClose={() => setAcquiredReward(null)} />}
          {isHowToOpen && (screen === 'gallery' || screen === 'inner-room') && <HowToPlayModal onClose={() => setIsHowToOpen(false)} />}
          {(screen === 'gallery' || screen === 'inner-room') && gameRunState?.keyOwned && (
            <div className="key-indicator" role="status" aria-label="Key acquired">
              <svg className="key-indicator__icon" viewBox="0 0 32 32" aria-hidden="true"><circle cx="10" cy="10" r="6" /><path d="M14.3 14.3 27 27m-5-5 3-3m-7 1 3-3" /></svg>
              <span>KEY</span>
            </div>
          )}
          <div className={`scene-transition${isSceneTransitioning ? ' scene-transition--visible' : ''}`} aria-hidden="true" />
        </GameViewport>
      </div>
      {!['room-opening', 'room-fade-white', 'ending'].includes(screen) && <footer className="page-footer">© 2026 Proverb Museum</footer>}
    </main>
  )
}

export default App
