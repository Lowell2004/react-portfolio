import { useEffect, useState } from 'react'

export default function Typewriter({ text, speed = 110, delay = 500 }) {
  const reduceMotion =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const [count, setCount] = useState(reduceMotion ? text.length : 0)

  useEffect(() => {
    if (reduceMotion) return
    let i = 0
    let timer
    const start = setTimeout(() => {
      timer = setInterval(() => {
        i += 1
        setCount(i)
        if (i >= text.length) clearInterval(timer)
      }, speed)
    }, delay)
    return () => {
      clearTimeout(start)
      clearInterval(timer)
    }
  }, [text, speed, delay, reduceMotion])

  const done = count >= text.length

  return (
    <span aria-hidden="true">
      {text.slice(0, count)}
      <span className={`cursor${done ? '' : ' cursor--typing'}`} />
      {/* invisible rest of the text keeps the layout from jumping while typing */}
      <span style={{ visibility: 'hidden' }}>{text.slice(count)}</span>
    </span>
  )
}