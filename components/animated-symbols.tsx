'use client'

import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { SFSymbol } from './sf-symbol'

interface Symbol {
  id: number
  icon: string
  x: number
  y: number
  vx: number
  vy: number
  size: number
  rotation: number
  opacity: number
}

const SYMBOLS = ['star.fill', 'airplane', 'car.fill', 'bolt.fill', 'sparkles', 'zap', 'infinity', 'shield.fill'] as const

export function AnimatedSymbols() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [symbols, setSymbols] = useState<Symbol[]>([])
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const [scrollY, setScrollY] = useState(0)
  const animationFrameRef = useRef<number>()
  const symbolsRef = useRef<Symbol[]>([])

  // Initialize symbols
  useEffect(() => {
    if (!containerRef.current) return

    const width = containerRef.current.clientWidth
    const height = containerRef.current.clientHeight

    const newSymbols: Symbol[] = Array.from({ length: 12 }, (_, i) => ({
      id: i,
      icon: SYMBOLS[i % SYMBOLS.length],
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 1.5,
      vy: (Math.random() - 0.5) * 1.5,
      size: Math.random() * 20 + 16,
      rotation: Math.random() * 360,
      opacity: Math.random() * 0.5 + 0.3,
    }))

    symbolsRef.current = newSymbols
    setSymbols(newSymbols)
  }, [])

  // Handle mouse movement with subtle tracking
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  // Handle scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Animation loop
  useEffect(() => {
    if (!containerRef.current || symbolsRef.current.length === 0) return

    const width = containerRef.current.clientWidth
    const height = containerRef.current.clientHeight

    const animate = () => {
      symbolsRef.current = symbolsRef.current.map((symbol) => {
        let { x, y, vx, vy, rotation } = symbol

        // Streaming particle motion
        x += vx
        y += vy
        rotation += 1

        // Scroll reactivity - subtle vertical drift
        y += scrollY * 0.0002

        // Mouse tracking - gentle attraction/repulsion
        const dx = mousePos.x - x
        const dy = mousePos.y - y
        const distance = Math.sqrt(dx * dx + dy * dy)
        const maxDistance = 150

        if (distance < maxDistance) {
          const angle = Math.atan2(dy, dx)
          const force = (maxDistance - distance) / maxDistance * 0.3
          vx += Math.cos(angle) * force
          vy += Math.sin(angle) * force
        }

        // Damping to prevent accumulation
        vx *= 0.98
        vy *= 0.98

        // Bounce off edges with wrapping
        if (x < -50) x = width + 50
        if (x > width + 50) x = -50
        if (y < -50) y = height + 50
        if (y > height + 50) y = -50

        // Wrap around screen for continuous streaming effect
        const wrappedX = ((x % width) + width) % width
        const wrappedY = ((y % height) + height) % height

        return {
          ...symbol,
          x: wrappedX,
          y: wrappedY,
          vx,
          vy,
          rotation: rotation % 360,
        }
      })

      setSymbols([...symbolsRef.current])
      animationFrameRef.current = requestAnimationFrame(animate)
    }

    animationFrameRef.current = requestAnimationFrame(animate)

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
    }
  }, [mousePos, scrollY])

  return (
    <div
      ref={containerRef}
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        pointerEvents: 'none',
      }}
    >
      {symbols.map((symbol) => (
        <motion.div
          key={symbol.id}
          style={{
            position: 'absolute',
            left: symbol.x,
            top: symbol.y,
            opacity: symbol.opacity,
            rotate: symbol.rotation,
            filter: 'drop-shadow(0 4px 12px rgba(255,255,255,0.2))',
            transition: 'all 0.15s ease-out',
            willChange: 'transform, opacity',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <SFSymbol
            name={symbol.icon as any}
            size={symbol.size}
            color="rgba(255,255,255,0.8)"
          />
        </motion.div>
      ))}
    </div>
  )
}

export function EmptyStateWithSymbols({
  title = 'Nothing here yet',
  description = 'Start exploring to see content',
}: {
  title?: string
  description?: string
}) {
  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        minHeight: '300px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 16,
        background: 'linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.02) 100%)',
        border: '1px solid rgba(255,255,255,0.1)',
        overflow: 'hidden',
      }}
    >
      {/* Animated background symbols */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: 0.3,
        }}
      >
        <AnimatedSymbols />
      </div>

      {/* Content overlay */}
      <motion.div
        style={{
          position: 'relative',
          zIndex: 10,
          textAlign: 'center',
          padding: '40px 20px',
        }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <h3
          style={{
            fontSize: 20,
            fontWeight: 600,
            color: 'rgba(255,255,255,0.8)',
            margin: '0 0 8px',
          }}
        >
          {title}
        </h3>
        <p
          style={{
            fontSize: 14,
            color: 'rgba(255,255,255,0.5)',
            margin: 0,
          }}
        >
          {description}
        </p>
      </motion.div>
    </div>
  )
}

export function FullScreenSymbolsAnimation() {
  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: -1,
        opacity: 0.15,
        pointerEvents: 'none',
      }}
    >
      <AnimatedSymbols />
    </div>
  )
}
