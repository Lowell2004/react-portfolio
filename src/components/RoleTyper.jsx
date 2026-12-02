import { useEffect, useState } from 'react'

// Types one role, pauses, deletes it, then moves on to the next one.
const tones = ['pink', 'sun', 'mint', 'sky']

export default function RoleTyper({ roles, typeSpeed = 75, deleteSpeed = 35, hold = 1600 }) {
  const reduceMotion =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const [index, setIndex] = useState(0)
  const [count, setCount] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (reduceMotion) return
    const word = roles[index]
    let timer
    if (!deleting && count < word.length) {
      timer = setTimeout(() => setCount(count + 1), typeSpeed)
    } else if (!deleting) {
      timer = setTimeout(() => setDeleting(true), hold)
    } else if (count > 0) {
      timer = setTimeout(() => setCount(count - 1), deleteSpeed)
    } else {
      setDeleting(false)
      setIndex((index + 1) % roles.length)
    }
    return () => clearTimeout(timer)
  }, [count, deleting, index, roles, reduceMotion, typeSpeed, deleteSpeed, hold])

  const word = roles[index]
  const shown = reduceMotion ? roles.join(' · ') : word.slice(0, count)
  const moving = !reduceMotion && (deleting || count < word.length)

  return (
    <div
      className="role-line"
      aria-label={roles.join(', ')}
      role="text"
      style={reduceMotion ? undefined : { '--c': `var(--${tones[index % tones.length]})` }}
    >
      <span aria-hidden="true">
        {shown}
        <span className={`cursor${moving ? ' cursor--typing' : ''}`} />
      </span>
    </div>
  )
}