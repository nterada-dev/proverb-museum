import type { PuzzleReward } from '../game/types'
import './RewardModal.css'

interface RewardModalProps {
  reward: PuzzleReward
  onClose: () => void
}

export function RewardModal({ reward, onClose }: RewardModalProps) {
  const rewardName = reward.kind === 'word' ? reward.word : 'KEY'
  const description = reward.kind === 'word'
    ? 'The word tile has been added to your inventory.'
    : 'The key has been added to your items.'

  return (
    <section className="reward-modal" role="dialog" aria-modal="true" aria-labelledby="reward-modal-title">
      <div className="reward-modal__panel">
        <p className="reward-modal__eyebrow">REWARD ACQUIRED</p>
        <h2 id="reward-modal-title">{rewardName}</h2>
        <p className="reward-modal__description">{description}</p>
        <button type="button" onClick={onClose}>CONTINUE</button>
      </div>
    </section>
  )
}
