import type { CSSProperties } from 'react'
import './GalleryPlaceholder.css'
import { galleryBackgroundPaths } from '../game/assets'
import { galleryExhibits, galleryMovement } from '../game/gallery'
import type { GalleryDirection, GalleryLocation } from '../game/gallery'

interface GalleryPlaceholderProps {
  location: GalleryLocation
  onMove: (location: GalleryLocation) => void
  onReturnToTitle: () => void
}

export function GalleryPlaceholder({ location, onMove, onReturnToTitle }: GalleryPlaceholderProps) {
  const exhibit = galleryExhibits[location]
  const backgroundPath = galleryBackgroundPaths[location]

  function move(direction: GalleryDirection) {
    onMove(galleryMovement[location][direction])
  }

  return (
    <section
      className="gallery"
      aria-label={`Gallery: ${exhibit.title}`}
      style={{ '--gallery-background': `url("${backgroundPath}")` } as CSSProperties}
    >
      <button className="gallery__title-button" type="button" onClick={onReturnToTitle}>TITLE</button>
      {exhibit.kind === 'painting' && (
        <div className="gallery__plaque" aria-label={`${exhibit.title} plaque`}>
          <span className="gallery__plaque-title">{exhibit.title}</span>
          <p className="gallery__plaque-proverb" aria-live="polite" />
        </div>
      )}
      <button className="gallery__move gallery__move--left" type="button" onClick={() => move('left')} aria-label="Move left">
        <span aria-hidden="true">‹</span><small>LEFT</small>
      </button>
      <button className="gallery__move gallery__move--right" type="button" onClick={() => move('right')} aria-label="Move right">
        <span aria-hidden="true">›</span><small>RIGHT</small>
      </button>
    </section>
  )
}
