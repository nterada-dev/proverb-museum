import type { EndingId, GameRunState, GameSave, PaintingId } from './types'
import type { GalleryLocation } from './gallery'
import { createInitialGameRunState, completePaintingPuzzle, sortWordTiles } from './inventory'
import { paintingPuzzles } from './puzzles'

export const GAME_SAVE_KEY = 'proverb-museum:game-save'
export const SAVE_VERSION = 1
const paintingIds: PaintingId[] = ['painting-1', 'painting-2', 'painting-3']
const galleryLocations: GalleryLocation[] = ['painting-1', 'painting-2', 'painting-3', 'locked-door']
const endingIds: EndingId[] = ['END1', 'END2', 'END3']

export function createSave(
  game: Pick<GameRunState, 'clearedPaintings' | 'galleryDoorOpened'>,
  currentGalleryLocation: GalleryLocation,
  viewedEndings: EndingId[],
  currentScene: GameSave['game']['currentScene'] = 'gallery',
): GameSave {
  return {
    version: SAVE_VERSION,
    savedAt: new Date().toISOString(),
    game: {
      clearedPaintings: paintingIds.filter((id) => game.clearedPaintings.includes(id)),
      galleryDoorOpened: game.galleryDoorOpened,
      currentGalleryLocation,
      currentScene,
    },
    viewedEndings: endingIds.filter((id) => viewedEndings.includes(id)),
  }
}

export function readSave(): GameSave | null {
  try {
    const raw = window.localStorage.getItem(GAME_SAVE_KEY)
    if (!raw) return null
    const value: unknown = JSON.parse(raw)
    return isGameSave(value) ? value : null
  } catch {
    return null
  }
}

export function writeSave(save: GameSave): boolean {
  try {
    window.localStorage.setItem(GAME_SAVE_KEY, JSON.stringify(save))
    return true
  } catch {
    return false
  }
}

export function restoreGameRunState(save: GameSave): GameRunState {
  let state = createInitialGameRunState()
  for (const id of paintingIds) {
    if (!save.game.clearedPaintings.includes(id)) continue
    const puzzle = paintingPuzzles[id]
    const tiles = sortWordTiles(state.inventory)
    // Select the first available matching tiles, including separate copies of THE.
    const unused = [...tiles]
    const deterministicIds = puzzle.answerWords.map((word) => {
      const index = unused.findIndex((tile) => tile.word === word)
      if (index < 0) return ''
      return unused.splice(index, 1)[0].id
    })
    state = completePaintingPuzzle(state, puzzle, deterministicIds)
  }
  return {
    ...state,
    galleryDoorOpened: save.game.galleryDoorOpened,
  }
}

function isGameSave(value: unknown): value is GameSave {
  if (!value || typeof value !== 'object') return false
  const candidate = value as Partial<GameSave>
  const game = candidate.game
  const clearedPaintings = game?.clearedPaintings
  const prefix = paintingIds.slice(0, Array.isArray(clearedPaintings) ? clearedPaintings.length : 0)
  const progressionIsValid = Array.isArray(clearedPaintings)
    && clearedPaintings.length <= paintingIds.length
    && clearedPaintings.every((id, index) => id === prefix[index])
  return candidate.version === SAVE_VERSION
    && typeof candidate.savedAt === 'string'
    && !Number.isNaN(Date.parse(candidate.savedAt))
    && Array.isArray(candidate.viewedEndings)
    && candidate.viewedEndings.every((id) => endingIds.includes(id))
    && Boolean(game)
    && Array.isArray(game?.clearedPaintings)
    && progressionIsValid
    && typeof game?.galleryDoorOpened === 'boolean'
    && (game?.currentScene === 'gallery' || game?.currentScene === 'inner-room')
    && (!game?.galleryDoorOpened || clearedPaintings?.includes('painting-3') === true)
    && galleryLocations.includes(game?.currentGalleryLocation as GalleryLocation)
}
