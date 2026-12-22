import { useEffect, useState } from 'react'
import './TypewriterText.css'

export default function TypewriterText({ text, speed = 55, startDelay = 220 }) {
  const [visibleLength, setVisibleLength] = useState(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ? text.length : 0
  )

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (motionQuery.matches) return undefined

    let index = 0
    let timer
    const startTimer = window.setTimeout(() => {
      timer = window.setInterval(() => {
        index += 1
        setVisibleLength(index)
        if (index >= text.length) window.clearInterval(timer)
      }, speed)
    }, startDelay)

    return () => {
      window.clearTimeout(startTimer)
      window.clearInterval(timer)
    }
  }, [text, speed, startDelay])

  return (
    <span className="typewriter" aria-label={text}>
      <span aria-hidden="true">{text.slice(0, visibleLength)}</span>
      {visibleLength < text.length && (
        <span className="typewriter__cursor" aria-hidden="true" />
      )}
    </span>
  )
}
