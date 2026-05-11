import { useRef, useEffect } from 'react'
import { gsap } from '../lib/gsap'

export function MagneticCursor() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const posRef = useRef({ x: 0, y: 0, cx: 0, cy: 0 })
  const isHovering = useRef(false)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      posRef.current.x = e.clientX
      posRef.current.y = e.clientY
    }

    const handleMouseEnter = () => {
      isHovering.current = true
      if (cursorRef.current) {
        gsap.to(cursorRef.current, {
          scale: 2,
          opacity: 0.5,
          duration: 0.3,
          ease: 'power2.out',
        })
      }
    }

    const handleMouseLeave = () => {
      isHovering.current = false
      if (cursorRef.current) {
        gsap.to(cursorRef.current, {
          scale: 1,
          opacity: 1,
          duration: 0.3,
          ease: 'power2.out',
        })
      }
    }

    window.addEventListener('mousemove', handleMouseMove)
    
    const interactiveElements = document.querySelectorAll('a, button, [data-cursor]')
    interactiveElements.forEach(el => {
      el.addEventListener('mouseenter', handleMouseEnter)
      el.addEventListener('mouseleave', handleMouseLeave)
    })

    gsap.ticker.add(() => {
      const p = posRef.current
      p.cx += (p.x - p.cx) * 0.15
      p.cy += (p.y - p.cy) * 0.15
      if (cursorRef.current) {
        gsap.set(cursorRef.current, { x: p.cx, y: p.cy })
      }
    })

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      interactiveElements.forEach(el => {
        el.removeEventListener('mouseenter', handleMouseEnter)
        el.removeEventListener('mouseleave', handleMouseLeave)
      })
    }
  }, [])

  return (
    <div
      ref={cursorRef}
      className="fixed w-5 h-5 border-2 border-[#00ff88] rounded-full pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2 mix-blend-difference"
      style={{ mixBlendMode: 'difference' }}
    />
  )
}