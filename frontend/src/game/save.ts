import type { GameSave } from './types'

export const SAVE_KEY = 'proverb-museum.save'
export const SAVE_VERSION = 1

export function createInitialSave(): GameSave {
  return { version: SAVE_VERSION, gameStarted: true }
}

export function readSave(): GameSave | null {
  try {
    const rawSave = window.localStorage.getItem(SAVE_KEY)
    if (!rawSave) return null
    const parsed: unknown = JSON.parse(rawSave)
    return isGameSave(parsed) ? parsed : null
  } catch {
    return null
  }
}

export function writeSave(save: GameSave): void {
  try {
    window.localStorage.setItem(SAVE_KEY, JSON.stringify(save))
  } catch {
    // Keep the game playable if browser storage is unavailable.
  }
}

function isGameSave(value: unknown): value is GameSave {
  if (typeof value !== 'object' || value === null) return false
  const candidate = value as Partial<GameSave>
  return candidate.version === SAVE_VERSION && candidate.gameStarted === true
}
