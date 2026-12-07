import { useEffect, useRef, type ReactNode } from 'react'

// Keeps the announcement strip and the menu bar pinned to the top together while scrolling.
// Publishes their combined height as --sticky-top-height so in-page jump links (#register,
// #institutions, ...) land just below them however tall they are (strip shown or dismissed,
// one line or two), via scroll-padding-top in index.css.
export function StickyTop({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const node = ref.current
    if (!node || typeof ResizeObserver === 'undefined') return
    const root = document.documentElement
    const update = () => root.style.setProperty('--sticky-top-height', `${node.offsetHeight}px`)
    update()
    const observer = new ResizeObserver(update)
    observer.observe(node)
    return () => {
      observer.disconnect()
      root.style.removeProperty('--sticky-top-height')
    }
  }, [])

  return (
    <div ref={ref} className="sticky top-0 z-50">
      {children}
    </div>
  )
}
