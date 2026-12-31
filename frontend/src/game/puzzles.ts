import { paintingImagePaths } from './assets'
import type { PaintingId, PaintingPuzzle } from './types'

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
