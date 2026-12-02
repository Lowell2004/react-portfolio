import { useEffect, useRef, useState } from 'react'

// Picture gallery: big picture + thumbnails.
// Click a picture (or a thumbnail), then use the arrow keys to move between pictures.
export default function Gallery({ images, alt }) {
  const [index, setIndex] = useState(0)
  const box = useRef(null)
  const thumbs = useRef(null)
  const count = images ? images.length : 0

  // keep the selected thumbnail in view
  useEffect(() => {
    const row = thumbs.current
    const el = row && row.children[index]
    if (row && el && row.scrollTo) {
      row.scrollTo({ left: el.offsetLeft - row.clientWidth / 2 + el.clientWidth / 2, behavior: 'smooth' })
    }
  }, [index])

  if (count === 0) {
    return (
      <div className="featured-img">
        <span>Screenshots Coming Soon</span>
      </div>
    )
  }

  const go = (n) => setIndex(((n % count) + count) % count)

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault()
      go(index + 1)
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault()
      go(index - 1)
    }
  }

  const pick = (n) => {
    go(n)
    if (box.current) box.current.focus({ preventScroll: true })
  }

  return (
    <div className="gallery" ref={box} tabIndex={0} onKeyDown={onKeyDown} aria-label={`${alt} pictures. Use the arrow keys to switch.`}>
      <div className="gallery-main" onClick={() => box.current && box.current.focus({ preventScroll: true })}>
        <img src={images[index]} alt={`${alt}, screenshot ${index + 1} of ${count}`} />
        {count > 1 && (
          <>
            <button type="button" className="gallery-nav gallery-nav--prev" onClick={() => pick(index - 1)} aria-label="Previous picture">‹</button>
            <button type="button" className="gallery-nav gallery-nav--next" onClick={() => pick(index + 1)} aria-label="Next picture">›</button>
            <span className="gallery-count">{index + 1} / {count}</span>
          </>
        )}
      </div>
      {count > 1 && (
        <>
          <div className="gallery-thumbs" ref={thumbs}>
            {images.map((src, n) => (
              <button
                type="button"
                key={`${n}-${src}`}
                className={n === index ? 'is-active' : ''}
                onClick={() => pick(n)}
                aria-label={`Show screenshot ${n + 1}`}
              >
                <img src={src} alt="" loading="lazy" />
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  )
}