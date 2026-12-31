import './TitleScreen.css'

interface TitleScreenProps {
  canContinue: boolean
  onNewGame: () => void
  onContinue: () => void
}

export function TitleScreen({ canContinue, onNewGame, onContinue }: TitleScreenProps) {
  return (
    <section className="title-screen" aria-labelledby="game-title">
      <div className="title-screen__architecture" aria-hidden="true">
        <div className="title-screen__arch title-screen__arch--left" />
        <div className="title-screen__arch title-screen__arch--right" />
        <div className="title-screen__painting title-screen__painting--left" />
        <div className="title-screen__painting title-screen__painting--right" />
      </div>
      <div className="title-screen__vignette" aria-hidden="true" />
      <div className="title-screen__content">
        <div className="title-screen__eyebrow">THE GALLERY OF WISDOM</div>
        <h1 id="game-title">PROVERB<br />MUSEUM</h1>
        <div className="title-screen__rule" aria-hidden="true"><span>✦</span></div>
        <p className="title-screen__subtitle">A JOURNEY THROUGH ENGLISH PROVERBS</p>
        <div className="title-screen__actions">
          <button className="museum-button" type="button" onClick={onNewGame}><span>NEW GAME</span></button>
          <button className="museum-button museum-button--secondary" type="button" onClick={onContinue} disabled={!canContinue}>
            <span>CONTINUE</span>
          </button>
        </div>
      </div>
      <div className="title-screen__floor" aria-hidden="true" />
    </section>
  )
}
