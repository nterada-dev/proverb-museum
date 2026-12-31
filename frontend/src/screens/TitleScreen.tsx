import './TitleScreen.css'

interface TitleScreenProps {
  canContinue: boolean
  soundEnabled: boolean
  onToggleSound: () => void
  onNewGame: () => void
  onContinue: () => void
}

export function TitleScreen({ canContinue, soundEnabled, onToggleSound, onNewGame, onContinue }: TitleScreenProps) {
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
            <span>SOUND: {soundEnabled ? 'ON' : 'OFF'}</span>
          </button>
        </div>
      </div>
    </section>
  )
}
