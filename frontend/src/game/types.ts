export type PaintingId = 'painting-1' | 'painting-2' | 'painting-3'
export type EndingId = 'END1' | 'END2' | 'END3'
export type FinalProverbId = 'actions-speak-louder-than-words' | 'a-watched-pot-never-boils' | 'no-man-is-an-island'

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

export interface WordPuzzleAnswer {
  id: string
  words: string[]
}

export interface WordPuzzleDefinition {
  id: string
  title: string
  imagePath?: string
  answers: WordPuzzleAnswer[]
}

export interface GameRunState {
  inventory: WordTile[]
  clearedPaintings: PaintingId[]
  keyOwned: boolean
  galleryDoorOpened: boolean
  selectedFinalProverb: FinalProverbId | null
}

export interface GameSave {
  version: 1
  savedAt: string
  game: {
    clearedPaintings: PaintingId[]
    galleryDoorOpened: boolean
    currentGalleryLocation: import('./gallery').GalleryLocation
    currentScene: 'gallery' | 'inner-room'
  }
  viewedEndings: EndingId[]
}
