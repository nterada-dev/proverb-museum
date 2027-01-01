import { endingImagePaths } from '../game/assets'
import { endingNumbers, endingTitles } from '../game/puzzles'
import type { FinalProverbId } from '../game/types'
import './EndingScreen.css'

export function EndingScreen({ proverbId, onReturnToTitle }: { proverbId: FinalProverbId; onReturnToTitle: () => void }) {
  return (
    <section className="ending-screen" aria-label="Ending">
      <img className="ending-screen__gif" src={endingImagePaths[proverbId]} alt="" />
      <button className="ending-screen__title-button" type="button" onClick={onReturnToTitle}>TITLE</button>
      <div className="ending-screen__caption">
        <p>{endingNumbers[proverbId]}</p>
        <h1>{endingTitles[proverbId]}</h1>
      </div>
    </section>
  )
}
