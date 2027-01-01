import { paintingImagePaths } from './assets'
import type { FinalProverbId, PaintingId, PaintingPuzzle, WordPuzzleDefinition } from './types'

export const paintingPuzzles: Record<PaintingId, PaintingPuzzle> = {
  'painting-1': {
    id: 'painting-1',
    title: 'Painting 1',
    imagePath: paintingImagePaths['painting-1'],
    answerWords: ['SLOW', 'AND', 'STEADY', 'WINS', 'THE', 'RACE'],
    reward: { kind: 'word', tileId: 'reward-p1-early', word: 'EARLY' },
  },
  'painting-2': {
    id: 'painting-2',
    title: 'Painting 2',
    imagePath: paintingImagePaths['painting-2'],
    answerWords: ['THE', 'EARLY', 'BIRD', 'CATCHES', 'THE', 'WORM'],
    reward: { kind: 'word', tileId: 'reward-p2-spilt', word: 'SPILT' },
  },
  'painting-3': {
    id: 'painting-3',
    title: 'Painting 3',
    imagePath: paintingImagePaths['painting-3'],
    answerWords: ["DON'T", 'CRY', 'OVER', 'SPILT', 'MILK'],
    reward: { kind: 'item', item: 'key' },
  },
}

export const finalPuzzle: WordPuzzleDefinition = {
  id: 'final',
  title: 'Final Proverb',
  answers: [
    { id: 'actions-speak-louder-than-words', words: ['ACTIONS', 'SPEAK', 'LOUDER', 'THAN', 'WORDS'] },
    { id: 'a-watched-pot-never-boils', words: ['A', 'WATCHED', 'POT', 'NEVER', 'BOILS'] },
    { id: 'no-man-is-an-island', words: ['NO', 'MAN', 'IS', 'AN', 'ISLAND'] },
  ],
}

export const endingTitles: Record<FinalProverbId, string> = {
  'actions-speak-louder-than-words': 'ACTIONS SPEAK LOUDER THAN WORDS',
  'a-watched-pot-never-boils': 'A WATCHED POT NEVER BOILS',
  'no-man-is-an-island': 'NO MAN IS AN ISLAND',
}

export const endingNumbers: Record<FinalProverbId, string> = {
  'actions-speak-louder-than-words': 'END1',
  'a-watched-pot-never-boils': 'END2',
  'no-man-is-an-island': 'END3',
}

export function asWordPuzzle(puzzle: PaintingPuzzle): WordPuzzleDefinition {
  return {
    id: puzzle.id,
    title: puzzle.title,
    imagePath: puzzle.imagePath,
    answers: [{ id: puzzle.id, words: puzzle.answerWords }],
  }
}
