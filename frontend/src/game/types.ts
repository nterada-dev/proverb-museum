export interface GameSave {
  version: number
  gameStarted: true
}

export type PaintingId = 'painting-1' | 'painting-2' | 'painting-3'

export interface WordTile {
  id: string
  word: string
}

export type PuzzleReward =
  | { kind: 'word'; tileId: string; word: string }
  | { kind: 'item'; item: 'key' }

export interface PaintingPuzzle {
  id: PaintingId
  title: string
  imagePath: string
  answerWords: string[]
  reward: PuzzleReward
}

export interface GameRunState {
  inventory: WordTile[]
  clearedPaintings: PaintingId[]
  keyOwned: boolean
}
