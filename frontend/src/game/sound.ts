export type SoundEffect = 'tile-select' | 'tile-place' | 'puzzle-correct' | 'door-unlock' | 'final-reveal'

const soundPaths: Record<SoundEffect, string> = {
  'tile-select': '/assets/sounds/tile-select.mp3',
  'tile-place': '/assets/sounds/tile-place.mp3',
  'puzzle-correct': '/assets/sounds/puzzle-correct.mp3',
  'door-unlock': '/assets/sounds/door-unlock.mp3',
  'final-reveal': '/assets/sounds/final-reveal.mp3',
}

export function playSound(effect: SoundEffect, enabled: boolean): void {
  if (!enabled) return
  try {
    const audio = new Audio(soundPaths[effect])
    void audio.play().catch(() => undefined)
  } catch {
    // Missing or unsupported audio must not interrupt the game.
  }
}
