'use client'

import { motion } from 'framer-motion'

export function GooeyBlobBackground() {
  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: -1,
        overflow: 'hidden',
      }}
    >
      {/* Filter for gooey morphing effect */}
      <svg
        width="100%"
        height="100%"
        style={{
          position: 'absolute',
          inset: 0,
          filter: 'url(#gooeyFilter)',
        }}
      >
        <defs>
          <filter id="gooeyFilter">
            <feGaussianBlur in="SourceGraphic" stdDeviation="12" />
            <feColorMatrix in="SourceGraphic" type="saturate" values="1.1" />
          </filter>
        </defs>
      </svg>

      {/* Animated blob 1 - Top left */}
      <motion.div
        style={{
          position: 'absolute',
          width: 400,
          height: 400,
          background: 'radial-gradient(circle, rgba(255, 255, 255, 0.08) 0%, transparent 70%)',
          borderRadius: '45% 55% 50% 50%',
          filter: 'url(#gooeyFilter) blur(40px)',
          left: '-100px',
          top: '-100px',
        }}
        animate={{
          borderRadius: [
            '45% 55% 50% 50%',
            '55% 45% 45% 55%',
            '50% 50% 55% 45%',
            '45% 55% 50% 50%',
          ],
          x: [0, 100, 50, 0],
          y: [0, -100, -50, 0],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Animated blob 2 - Top right */}
      <motion.div
        style={{
          position: 'absolute',
          width: 350,
          height: 350,
          background: 'radial-gradient(circle, rgba(255, 255, 255, 0.06) 0%, transparent 70%)',
          borderRadius: '50% 50% 45% 55%',
          filter: 'url(#gooeyFilter) blur(35px)',
          right: '-50px',
          top: '50px',
        }}
        animate={{
          borderRadius: [
            '50% 50% 45% 55%',
            '45% 55% 50% 50%',
            '55% 45% 55% 45%',
            '50% 50% 45% 55%',
          ],
          x: [-50, -100, 0, -50],
          y: [50, 0, -100, 50],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 0.5,
        }}
      />

      {/* Animated blob 3 - Bottom center */}
      <motion.div
        style={{
          position: 'absolute',
          width: 450,
          height: 450,
          background: 'radial-gradient(circle, rgba(255, 255, 255, 0.05) 0%, transparent 70%)',
          borderRadius: '55% 45% 55% 45%',
          filter: 'url(#gooeyFilter) blur(50px)',
          bottom: '-150px',
          left: '50%',
          transform: 'translateX(-50%)',
        }}
        animate={{
          borderRadius: [
            '55% 45% 55% 45%',
            '50% 50% 50% 50%',
            '45% 55% 45% 55%',
            '55% 45% 55% 45%',
          ],
          y: [-100, 100, 0, -100],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 1,
        }}
      />

      {/* Subtle animated overlay for depth */}
      <motion.div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(circle at 50% 50%, rgba(255, 255, 255, 0.02) 0%, transparent 100%)',
        }}
        animate={{
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
    </div>
  )
}
