import type { GalleryLocation } from './gallery'
import type { PaintingId } from './types'

export const galleryBackgroundPaths: Record<GalleryLocation, string> = {
  'painting-1': '/assets/images/backgrounds/painting-1-tortoise-wins.jpg',
  'painting-2': '/assets/images/backgrounds/painting-2-early-bird.jpg',
  'painting-3': '/assets/images/backgrounds/painting-3-spilled-milk.jpg',
  'locked-door': '/assets/images/backgrounds/door-closed.jpg',
}

export const futureGalleryBackgroundPaths = {
  slightlyOpenDoor: '/assets/images/backgrounds/door-slightly-open.jpg',
} as const

export const paintingImagePaths: Record<PaintingId, string> = {
  'painting-1': '/assets/images/paintings/painting-1.jpg',
  'painting-2': '/assets/images/paintings/painting-2.jpg',
  'painting-3': '/assets/images/paintings/painting-3.jpg',
}
