import { useEffect, useRef } from 'react'
import './PointerTrail.css'

export default function PointerTrail() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const pointerQuery = window.matchMedia('(pointer: fine)')
    if (!canvas || motionQuery.matches || !pointerQuery.matches) return

    const context = canvas.getContext('2d')
    let width = window.innerWidth
    let height = window.innerHeight
    let animationFrame
    const points = []
    let targetPointer = null
    let smoothedPointer = null
    let lastSampleTime = 0

    const resize = () => {
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width * pixelRatio
      canvas.height = height * pixelRatio
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)
    }

    const addPoint = (event) => {
      targetPointer = { x: event.clientX, y: event.clientY }
    }

    const draw = () => {
      context.clearRect(0, 0, width, height)
      context.lineCap = 'round'
      context.lineJoin = 'round'

      if (targetPointer) {
        if (!smoothedPointer) smoothedPointer = { ...targetPointer }
        smoothedPointer.x += (targetPointer.x - smoothedPointer.x) * 0.28
        smoothedPointer.y += (targetPointer.y - smoothedPointer.y) * 0.28

        const now = performance.now()
        const previous = points[points.length - 1]
        if (now - lastSampleTime > 16 && (!previous || Math.hypot(smoothedPointer.x - previous.x, smoothedPointer.y - previous.y) > 2)) {
          lastSampleTime = now
          points.push({ x: smoothedPointer.x, y: smoothedPointer.y, life: 1 })
          if (points.length > 32) points.shift()
        }
      }

      if (points.length > 1) {
        for (let index = 1; index < points.length; index += 1) {
          const previous = points[index - 1]
          const point = points[index]
          const progress = index / points.length
          const hue = 220 + progress * 150
          context.beginPath()
          context.moveTo(previous.x, previous.y)
          context.lineTo(point.x, point.y)
          context.strokeStyle = `hsla(${hue}, 90%, 58%, ${progress * 0.85})`
          context.lineWidth = 1.5 + progress * 3
          context.shadowColor = `hsla(${hue}, 90%, 58%, 0.55)`
          context.shadowBlur = 5
          context.stroke()
        }
      }

      for (let index = points.length - 1; index >= 0; index -= 1) {
        points[index].life -= 0.008
        if (points[index].life <= 0) points.splice(index, 1)
      }
      animationFrame = window.requestAnimationFrame(draw)
    }

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', addPoint)
    animationFrame = window.requestAnimationFrame(draw)

    return () => {
      window.cancelAnimationFrame(animationFrame)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', addPoint)
    }
  }, [])

  return <canvas ref={canvasRef} className="pointer-trail" aria-hidden="true" />
}
