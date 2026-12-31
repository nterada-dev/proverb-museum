export type GalleryLocation = 'painting-1' | 'painting-2' | 'painting-3' | 'locked-door'
export type GalleryDirection = 'left' | 'right'

export interface GalleryExhibit {
  id: GalleryLocation
  title: string
  kind: 'painting' | 'door'
  description: string
}

export const galleryExhibits: Record<GalleryLocation, GalleryExhibit> = {
  'painting-1': {
    id: 'painting-1',
    title: 'Painting 1',
    kind: 'painting',
    description: 'A quiet landscape in the west gallery.',
  },
  'painting-2': {
    id: 'painting-2',
    title: 'Painting 2',
    kind: 'painting',
    description: 'A study of a bird among the branches.',
  },
  'painting-3': {
    id: 'painting-3',
    title: 'Painting 3',
    kind: 'painting',
    description: 'A still life beneath warm gallery light.',
  },
  'locked-door': {
    id: 'locked-door',
    title: 'Locked Door',
    kind: 'door',
    description: 'A heavy wooden door with a brass lock.',
  },
}

export const galleryMovement: Record<GalleryLocation, Record<GalleryDirection, GalleryLocation>> = {
  'painting-1': { left: 'painting-2', right: 'painting-3' },
  'painting-2': { left: 'locked-door', right: 'painting-1' },
  'painting-3': { left: 'painting-1', right: 'locked-door' },
  'locked-door': { left: 'painting-3', right: 'painting-2' },
}
