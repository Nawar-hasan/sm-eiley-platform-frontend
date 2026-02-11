'use client'

import { useEffect, useRef } from 'react'

export function PlasmaBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animationId: number
    let time = 0

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    resize()
    window.addEventListener('resize', resize)

    const draw = () => {
      if (!ctx || !canvas) return

      const { width, height } = canvas
      const imageData = ctx.createImageData(width, height)
      const data = imageData.data

      // Plasma effect with smooth gradients
      for (let y = 0; y < height; y += 2) {
        for (let x = 0; x < width; x += 2) {
          // Create plasma pattern
          const value =
            Math.sin(x / 50 + time * 0.3) +
            Math.sin(y / 50 + time * 0.2) +
            Math.sin((x + y) / 50 + time * 0.4) +
            Math.sin(Math.sqrt(x * x + y * y) / 50 + time * 0.5)

          // Map to colors inspired by the logo: blues, teals, oranges
          const normalized = (value + 4) / 8
          const idx = (y * width + x) * 4

          if (normalized < 0.33) {
            // Deep blue to teal
            data[idx] = Math.floor(20 + normalized * 150) // R
            data[idx + 1] = Math.floor(100 + normalized * 200) // G
            data[idx + 2] = Math.floor(180 + normalized * 75) // B
          } else if (normalized < 0.66) {
            // Teal to orange transition
            const t = (normalized - 0.33) * 3
            data[idx] = Math.floor(50 + t * 200) // R
            data[idx + 1] = Math.floor(150 - t * 50) // G
            data[idx + 2] = Math.floor(200 - t * 100) // B
          } else {
            // Orange to yellow
            const t = (normalized - 0.66) * 3
            data[idx] = Math.floor(250) // R
            data[idx + 1] = Math.floor(100 + t * 100) // G
            data[idx + 2] = Math.floor(50 - t * 50) // B
          }

          data[idx + 3] = 255 // Alpha
        }
      }

      ctx.putImageData(imageData, 0, 0)
      
      // Apply blur for softer effect
      ctx.filter = 'blur(40px)'
      ctx.drawImage(canvas, 0, 0)
      ctx.filter = 'none'

      time += 0.01
      animationId = requestAnimationFrame(draw)
    }

    draw()

    return () => {
      window.removeEventListener('resize', resize)
      cancelAnimationFrame(animationId)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full -z-10 opacity-30"
      aria-hidden="true"
    />
  )
}

// Fallback static gradient for reduced motion or mobile
export function PlasmaBackgroundFallback() {
  return (
    <div 
      className="fixed inset-0 -z-10 opacity-30"
      style={{
        background: `
          radial-gradient(circle at 20% 50%, rgba(20, 100, 180, 0.4) 0%, transparent 50%),
          radial-gradient(circle at 80% 80%, rgba(250, 100, 50, 0.4) 0%, transparent 50%),
          radial-gradient(circle at 40% 20%, rgba(50, 200, 200, 0.4) 0%, transparent 50%)
        `,
      }}
      aria-hidden="true"
    />
  )
}
