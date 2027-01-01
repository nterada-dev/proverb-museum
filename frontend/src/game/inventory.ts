import type { GameRunState, PaintingPuzzle, WordPuzzleDefinition, WordTile } from './types'

const initialWords = [
  'A',
  'ACTIONS',
  'AN',
  'AND',
  'BIRD',
  'BOILS',
  'CATCHES',
  'CRY',
  "DON'T",
  'IS',
  'ISLAND',
  'LOUDER',
  'MAN',
  'MILK',
  'NEVER',
  'NO',
  'OVER',
  'POT',
  'RACE',
  'SLOW',
  'SPEAK',
  'STEADY',
  'THAN',
  'THE',
  'THE',
  'THE',
  'WATCHED',
  'WINS',
  'WORDS',
  'WORM',
]

export function createInitialGameRunState(): GameRunState {
  return {
    inventory: initialWords.map((word, index) => ({
      id: `initial-${String(index + 1).padStart(2, '0')}`,
      word,
    })),
    clearedPaintings: [],
    keyOwned: false,
    galleryDoorOpened: false,
    selectedFinalProverb: null,
  }
}

export function sortWordTiles(tiles: WordTile[]): WordTile[] {
  return [...tiles].sort((left, right) => (
    left.word.localeCompare(right.word, 'en') || left.id.localeCompare(right.id)
  ))
}

export function isCorrectPuzzleAnswer(
  puzzle: PaintingPuzzle,
  inventory: WordTile[],
  tileIds: string[],
): boolean {
  if (tileIds.length !== puzzle.answerWords.length) return false
  if (new Set(tileIds).size !== tileIds.length) return false

  const tilesById = new Map(inventory.map((tile) => [tile.id, tile]))
  return puzzle.answerWords.every((word, index) => tilesById.get(tileIds[index])?.word === word)
}

export function findCorrectWordPuzzleAnswer(
  puzzle: WordPuzzleDefinition,
  inventory: WordTile[],
  tileIds: string[],
): string | null {
  if (tileIds.length !== puzzle.answers[0]?.words.length) return null
  if (new Set(tileIds).size !== tileIds.length) return null
  const tilesById = new Map(inventory.map((tile) => [tile.id, tile]))
  const answer = puzzle.answers.find((option) => option.words.every((word, index) => tilesById.get(tileIds[index])?.word === word))
  return answer?.id ?? null
}

export function completePaintingPuzzle(
  state: GameRunState,
  puzzle: PaintingPuzzle,
  tileIds: string[],
): GameRunState {
  if (state.clearedPaintings.includes(puzzle.id)) return state
  if (!isCorrectPuzzleAnswer(puzzle, state.inventory, tileIds)) return state

  const usedIds = new Set(tileIds)
  const inventory = state.inventory.filter((tile) => !usedIds.has(tile.id))
  const clearedPaintings = [...state.clearedPaintings, puzzle.id]

  const reward = puzzle.reward
  if (reward.kind === 'word') {
    if (!inventory.some((tile) => tile.id === reward.tileId)) {
      inventory.push({ id: reward.tileId, word: reward.word })
    }
    return { ...state, inventory, clearedPaintings }
  }

  return {
    ...state,
    inventory,
    clearedPaintings,
    keyOwned: reward.item === 'key' || state.keyOwned,
  }
}

export function completeFinalPuzzle(
  state: GameRunState,
  answerId: GameRunState['selectedFinalProverb'],
  tileIds: string[],
  puzzle: WordPuzzleDefinition,
): GameRunState {
  if (!answerId) return state
  if (findCorrectWordPuzzleAnswer(puzzle, state.inventory, tileIds) !== answerId) return state
  return {
    ...state,
    selectedFinalProverb: answerId as NonNullable<GameRunState['selectedFinalProverb']>,
  }
}
