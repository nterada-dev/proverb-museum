export type SoundEffect = 'tile-select' | 'tile-place' | 'puzzle-correct' | 'door-unlock' | 'final-reveal' | 'ending-1' | 'ending-2' | 'ending-3'

const soundPaths: Record<SoundEffect, string> = {
  'tile-select': '/assets/sounds/tile-select.mp3',
  'tile-place': '/assets/sounds/tile-place.mp3',
  'puzzle-correct': '/assets/sounds/puzzle-correct.mp3',
  'door-unlock': '/assets/sounds/door-unlock.mp3',
  'final-reveal': '/assets/sounds/final-reveal.mp3',
  'ending-1': '/assets/sounds/ending-1.mp3',
  'ending-2': '/assets/sounds/ending-2.mp3',
  'ending-3': '/assets/sounds/ending-3.mp3',
}

const activeSounds = new Set<HTMLAudioElement>()

export function playSound(effect: SoundEffect, enabled: boolean): void {
  if (!enabled) return
  try {
    const audio = new Audio(soundPaths[effect])
    activeSounds.add(audio)
    audio.addEventListener('ended', () => activeSounds.delete(audio), { once: true })
    void audio.play().catch(() => activeSounds.delete(audio))
  } catch {
    // Missing or unsupported audio must not interrupt the game.
  }
}

export function stopAllSounds(): void {
  for (const audio of activeSounds) {
    audio.pause()
    audio.currentTime = 0
  }
  activeSounds.clear()
}
