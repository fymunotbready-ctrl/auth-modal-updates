'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef, ReactNode } from 'react'

interface GlassCardPremiumProps {
  children: ReactNode
  className?: string
  delay?: number
  filter?: 'premium' | 'refraction' | 'lensing' | 'gooey'
  hover?: boolean
  animated?: boolean
}

export function GlassCardPremium({
  children,
  className = '',
  delay = 0,
  filter = 'premium',
  hover = true,
  animated = true,
}: GlassCardPremiumProps) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 90%', 'end 10%'],
  })

  // Parallax and scale effects based on scroll
  const scale = useTransform(scrollYProgress, [0, 1], [0.95, 1])
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.6, 1, 1])
  const y = useTransform(scrollYProgress, [0, 1], [20, 0])

  // Hover effects
  const hoverScale = hover ? 1.02 : 1
  const hoverBlur = hover ? 15 : 10

  return (
    <motion.div
      ref={ref}
      style={{
        scale: animated ? scale : 1,
        opacity: animated ? opacity : 1,
        y: animated ? y : 0,
      }}
      initial={{ opacity: 0, scale: 0.9, y: 30 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      whileHover={hover ? { scale: hoverScale } : undefined}
      transition={{
        duration: 0.7,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      viewport={{ once: false, amount: 0.2 }}
      className={`relative group overflow-hidden rounded-2xl ${className}`}
    >
      {/* Base glass layer with refraction */}
      <div
        style={{
          background: 'rgba(255, 255, 255, 0.08)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.15)',
          filter: `url(#glass${filter === 'premium' ? 'Premium' : filter.charAt(0).toUpperCase() + filter.slice(1)})`,
        }}
        className="absolute inset-0"
      />

      {/* Secondary glass layer for depth */}
      <div
        style={{
          background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.06) 0%, rgba(255, 255, 255, 0.02) 100%)',
          backdropFilter: 'blur(10px)',
          WebkitBackdropFilter: 'blur(10px)',
        }}
        className="absolute inset-0"
      />

      {/* Animated gooey blob background for premium feel */}
      {animated && (
        <motion.div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'radial-gradient(circle at 30% 50%, rgba(255, 255, 255, 0.05) 0%, transparent 70%)',
          }}
          animate={{
            backgroundPosition: ['0% 0%', '100% 100%', '0% 0%'],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      )}

      {/* Gooey effect overlay */}
      <motion.div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(circle at 70% 30%, rgba(255, 255, 255, 0.03) 0%, transparent 60%)',
          filter: 'url(#glassGooey)',
          mixBlendMode: 'screen',
        }}
        animate={{
          opacity: [0.5, 1, 0.5],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Content layer with proper z-index */}
      <div className="relative z-10">
        {children}
      </div>

      {/* Border glow effect on hover */}
      {hover && (
        <motion.div
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: 'inherit',
            background: 'linear-gradient(45deg, rgba(255, 255, 255, 0.1) 0%, transparent 50%, rgba(255, 255, 255, 0.05) 100%)',
            opacity: 0,
            pointerEvents: 'none',
          }}
          whileHover={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        />
      )}

      {/* Color matrix protective overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          mixBlendMode: 'overlay',
          background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.02) 0%, rgba(200, 220, 255, 0.01) 100%)',
        }}
      />
    </motion.div>
  )
}
