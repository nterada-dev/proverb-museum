import './TitleScreen.css'
import type { EndingId } from '../game/types'

interface TitleScreenProps {
  canContinue: boolean
  soundEnabled: boolean
  onToggleSound: () => void
  onNewGame: () => void
  onContinue: () => void
  viewedEndings: EndingId[]
}

export function TitleScreen({ canContinue, soundEnabled, onToggleSound, onNewGame, onContinue, viewedEndings }: TitleScreenProps) {
  return (
    <section className="title-screen" aria-labelledby="game-title">
      <div className="title-screen__vignette" aria-hidden="true" />
      <div className="title-screen__content">
        <h1 id="game-title">PROVERB MUSEUM</h1>
        <div className="title-screen__actions">
          <button className="museum-button" type="button" onClick={onNewGame}><span>NEW GAME</span></button>
          <button className="museum-button museum-button--secondary" type="button" onClick={onContinue} disabled={!canContinue}>
            <span>CONTINUE</span>
          </button>
          <button
            className="museum-button museum-button--sound"
            type="button"
            aria-pressed={soundEnabled}
            onClick={onToggleSound}
          >
            <span>SFX: {soundEnabled ? 'ON' : 'OFF'}</span>
          </button>
        </div>
        {viewedEndings.length > 0 && <p className="title-screen__endings" aria-label="Viewed endings">{(['END1', 'END2', 'END3'] as const).filter((id) => viewedEndings.includes(id)).join(' · ')}</p>}
      </div>
    </section>
  )
}
