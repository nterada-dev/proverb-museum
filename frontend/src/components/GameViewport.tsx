import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import './GameViewport.css'

const GAME_WIDTH = 1280
const GAME_HEIGHT = 720

interface GameViewportProps {
  children: ReactNode
}

export function GameViewport({ children }: GameViewportProps) {
  const availableSpaceRef = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(1)

  useEffect(() => {
    const element = availableSpaceRef.current
    if (!element) return

    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect
      if (width > 0 && height > 0) setScale(Math.min(width / GAME_WIDTH, height / GAME_HEIGHT, 1))
    })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return (
    <div className="game-viewport-space" ref={availableSpaceRef}>
      <div className="game-viewport-frame" style={{ width: GAME_WIDTH * scale, height: GAME_HEIGHT * scale }}>
        <div className="game-viewport-canvas" style={{ transform: `scale(${scale})` }}>
          {children}
        </div>
      </div>
    </div>
  )
}
