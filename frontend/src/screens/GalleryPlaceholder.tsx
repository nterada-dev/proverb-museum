import { useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import './GalleryPlaceholder.css'
import { futureGalleryBackgroundPaths, galleryBackgroundPaths } from '../game/assets'
import { galleryExhibits, galleryMovement } from '../game/gallery'
import type { GalleryDirection, GalleryLocation } from '../game/gallery'
import type { PaintingId } from '../game/types'

interface GalleryPlaceholderProps {
  location: GalleryLocation
  onMove: (location: GalleryLocation) => void
  onReturnToTitle: () => void
  onOpenHowTo: () => void
  onOpenPuzzle: (paintingId: PaintingId) => void
  solvedProverb: string
  doorOpened: boolean
  keyOwned: boolean
  onDoorClick: () => void
}

export function GalleryPlaceholder({ location, onMove, onReturnToTitle, onOpenHowTo, onOpenPuzzle, solvedProverb, doorOpened, keyOwned, onDoorClick }: GalleryPlaceholderProps) {
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [lockedMessage, setLockedMessage] = useState(false)
  const [doorImageLoaded, setDoorImageLoaded] = useState(false)
  const transitionTimerRef = useRef<number | null>(null)
  const firstFrameRef = useRef<number | null>(null)
  const secondFrameRef = useRef<number | null>(null)
  const exhibit = galleryExhibits[location]
  const backgroundPath = galleryBackgroundPaths[location]

  useEffect(() => () => {
    if (transitionTimerRef.current !== null) window.clearTimeout(transitionTimerRef.current)
    if (firstFrameRef.current !== null) window.cancelAnimationFrame(firstFrameRef.current)
    if (secondFrameRef.current !== null) window.cancelAnimationFrame(secondFrameRef.current)
  }, [])

  function transition(action: () => void) {
    if (isTransitioning) return
    setIsTransitioning(true)
    transitionTimerRef.current = window.setTimeout(() => {
      action()
      firstFrameRef.current = window.requestAnimationFrame(() => {
        secondFrameRef.current = window.requestAnimationFrame(() => setIsTransitioning(false))
      })
    }, 300)
  }

  function move(direction: GalleryDirection) {
    transition(() => onMove(galleryMovement[location][direction]))
  }

  return (
    <section
      className="gallery"
      aria-label={`Gallery: ${exhibit.title}`}
      style={{ '--gallery-background': `url("${backgroundPath}")` } as CSSProperties}
    >
      {location === 'locked-door' && (
        <img
          className={`gallery__door-open-image${doorOpened && doorImageLoaded ? ' gallery__door-open-image--visible' : ''}`}
          src={futureGalleryBackgroundPaths.slightlyOpenDoor}
          alt=""
          aria-hidden="true"
          onLoad={() => setDoorImageLoaded(true)}
        />
      )}
      <button className="gallery__title-button" type="button" onClick={onReturnToTitle}>TITLE</button>
      <button className="game-help-button" type="button" onClick={onOpenHowTo}>遊び方</button>
      {exhibit.kind === 'painting' && location !== 'locked-door' && (
        <>
          <button
            className="gallery__painting-hit-area"
            type="button"
            aria-label={solvedProverb ? `${exhibit.title} solved: ${solvedProverb}` : `Open ${exhibit.title} puzzle`}
            disabled={Boolean(solvedProverb) || isTransitioning}
            onClick={() => onOpenPuzzle(location)}
          />
          <div className="gallery__plaque" aria-label={`${solvedProverb || exhibit.title} plaque`}>
            {!solvedProverb && <span className="gallery__plaque-title">{exhibit.title}</span>}
            <p className="gallery__plaque-proverb" aria-live="polite">{solvedProverb}</p>
          </div>
        </>
      )}
      {location === 'locked-door' && (
        <button className="gallery__door-hit-area" type="button" aria-label="Open gallery door" onClick={() => {
          if (!keyOwned) setLockedMessage(true)
          else onDoorClick()
        }} disabled={isTransitioning} />
      )}
      {location === 'locked-door' && !keyOwned && lockedMessage && <p className="gallery__door-message" role="status">This door is locked.</p>}
      <button className="gallery__move gallery__move--left" type="button" disabled={isTransitioning} onClick={() => move('left')} aria-label="Move left">
        <span className="direction-arrow direction-arrow--left" aria-hidden="true" />
      </button>
      <button className="gallery__move gallery__move--right" type="button" disabled={isTransitioning} onClick={() => move('right')} aria-label="Move right">
        <span className="direction-arrow direction-arrow--right" aria-hidden="true" />
      </button>
      <div className={`gallery__transition${isTransitioning ? ' gallery__transition--visible' : ''}`} aria-hidden="true" />
    </section>
  )
}
