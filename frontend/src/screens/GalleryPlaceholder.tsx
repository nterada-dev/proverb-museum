import './GalleryPlaceholder.css'

interface GalleryPlaceholderProps {
  onReturnToTitle: () => void
}

export function GalleryPlaceholder({ onReturnToTitle }: GalleryPlaceholderProps) {
  return (
    <section className="gallery-placeholder" aria-labelledby="gallery-placeholder-title">
      <div className="gallery-placeholder__panel">
        <span className="gallery-placeholder__ornament" aria-hidden="true">✦</span>
        <p className="gallery-placeholder__eyebrow">THE MUSEUM IS READY</p>
        <h1 id="gallery-placeholder-title">Your journey begins</h1>
        <p className="gallery-placeholder__note">The gallery will open in the next chapter.</p>
        <button type="button" onClick={onReturnToTitle}>RETURN TO TITLE</button>
      </div>
    </section>
  )
}
