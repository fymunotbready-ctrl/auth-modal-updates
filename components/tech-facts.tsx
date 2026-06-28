'use client'

import { useEffect, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { SFSymbol } from './sf-symbol'

const TECH_FACTS = [
  {
    title: 'AI Processing Speed',
    fact: 'Modern LLMs can process 10,000+ tokens per second, equivalent to reading a full novel in milliseconds.',
    category: 'AI',
    symbol: 'bolt.fill',
  },
  {
    title: 'Neural Networks',
    fact: 'The human brain has ~86 billion neurons, while GPT-3 has 175 billion parameters—mimicking biological complexity.',
    category: 'AI',
    symbol: 'brain.fill',
  },
  {
    title: 'Quantum Computing',
    fact: 'A quantum computer with just 300 qubits could theoretically perform more calculations than atoms in the universe.',
    category: 'Tech',
    symbol: 'square.3.layers',
  },
  {
    title: 'Data Growth',
    fact: 'Every minute, 500+ million tweets are sent, 4.5 million YouTube videos watched, and 188 million emails sent.',
    category: 'Data',
    symbol: 'chart.line.uptrend.xyaxis',
  },
  {
    title: 'GPU Acceleration',
    fact: 'Modern GPUs perform 16 TFLOPS of computation, making them 100x faster than CPUs for parallel tasks.',
    category: 'Hardware',
    symbol: 'gearshape.fill',
  },
  {
    title: 'Transformer Architecture',
    fact: 'Introduced in 2017, transformers revolutionized AI by enabling parallel processing of 1M+ token sequences.',
    category: 'AI',
    symbol: 'square.2.layers',
  },
  {
    title: 'Network Latency',
    fact: 'Light travels 299,792 km/s, limiting global network latency to ~67ms—the physical speed limit of the internet.',
    category: 'Network',
    symbol: 'wifi',
  },
  {
    title: 'Machine Learning',
    fact: 'ML models improve with more data: 10x more data typically yields 10-40% performance improvement.',
    category: 'AI',
    symbol: 'chart.bar.fill',
  },
  {
    title: 'Edge Computing',
    fact: 'Processing at the edge reduces latency by 80-90% compared to cloud servers, enabling real-time AI on mobile.',
    category: 'Tech',
    symbol: 'iphone.radiowaves',
  },
  {
    title: 'Attention Mechanism',
    fact: 'Attention allows models to focus on 3-5% of input data while maintaining 95%+ accuracy—mimicking human focus.',
    category: 'AI',
    symbol: 'star.fill',
  },
  {
    title: 'Cryptography',
    fact: 'RSA-4096 encryption would take all computers on Earth 2^1233 years to brute-force—mathematically unbreakable.',
    category: 'Security',
    symbol: 'lock.fill',
  },
  {
    title: 'Inference Speed',
    fact: 'Groq achieves 500 tokens/second inference speed by eliminating memory bottlenecks with a tensor streaming architecture.',
    category: 'AI',
    symbol: 'zap.fill',
  },
  {
    title: 'Browser Performance',
    fact: 'Modern browsers parse 1MB of HTML/CSS/JS in ~50ms, rendering 60 frames/second with GPU acceleration.',
    category: 'Web',
    symbol: 'safari.fill',
  },
  {
    title: 'Vector Databases',
    fact: 'Vector DBs enable semantic search by converting text to 1536-dimensional vectors, finding meaning not keywords.',
    category: 'Data',
    symbol: 'cube.fill',
  },
  {
    title: 'System Architecture',
    fact: 'Distributed systems achieve 99.9999% uptime (6 nines) by replicating data across 3+ geographic regions.',
    category: 'Tech',
    symbol: 'network',
  },
]

interface TechFactsProps {
  variant?: 'inline' | 'card' | 'floating'
  maxWidth?: string
  className?: string
}

export function TechFacts({ variant = 'card', maxWidth = '600px', className = '' }: TechFactsProps) {
  const [fact, setFact] = useState(TECH_FACTS[0])
  const [isAnimating, setIsAnimating] = useState(false)
  const { scrollY } = useScroll()
  const opacity = useTransform(scrollY, [0, 300, 600], [0, 1, 0.6])
  const scale = useTransform(scrollY, [0, 300, 600], [0.8, 1, 0.95])

  useEffect(() => {
    const randomFact = TECH_FACTS[Math.floor(Math.random() * TECH_FACTS.length)]
    setFact(randomFact)
  }, [])

  const handleRefresh = () => {
    setIsAnimating(true)
    setTimeout(() => {
      const randomFact = TECH_FACTS[Math.floor(Math.random() * TECH_FACTS.length)]
      setFact(randomFact)
      setIsAnimating(false)
    }, 300)
  }

  if (variant === 'inline') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        viewport={{ once: false, amount: 0.3 }}
        style={{
          maxWidth,
        }}
        className={`my-16 ${className}`}
      >
        <div
          style={{
            padding: '24px',
            borderRadius: 12,
            background: `linear-gradient(160deg,
              rgba(255,255,255,0.05) 0%,
              rgba(255,255,255,0.02) 50%,
              rgba(255,255,255,0.03) 100%)`,
            backdropFilter: 'blur(24px) saturate(200%)',
            WebkitBackdropFilter: 'blur(24px) saturate(200%)',
            border: '1px solid rgba(255,255,255,0.08)',
            boxShadow: [
              'inset 0 1px 0 rgba(255,255,255,0.2)',
              '0 4px 16px rgba(0,0,0,0.2)',
            ].join(','),
          }}
        >
          <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
            <div
              style={{
                width: 32,
                height: 32,
                borderRadius: 8,
                background: 'rgba(255,255,255,0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <SFSymbol name={fact.symbol as any} size="sm" color="rgba(255,255,255,0.7)" />
            </div>
            <div style={{ flex: 1 }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  marginBottom: 8,
                }}
              >
                <h4
                  style={{
                    fontSize: 14,
                    fontWeight: 700,
                    margin: 0,
                    color: '#ffffff',
                  }}
                >
                  {fact.title}
                </h4>
                <span
                  style={{
                    fontSize: 11,
                    fontWeight: 600,
                    padding: '2px 8px',
                    borderRadius: 4,
                    background: 'rgba(255,255,255,0.1)',
                    color: 'rgba(255,255,255,0.6)',
                  }}
                >
                  {fact.category}
                </span>
              </div>
              <p
                style={{
                  fontSize: 13,
                  lineHeight: 1.6,
                  color: 'rgba(255,255,255,0.6)',
                  margin: 0,
                }}
              >
                {fact.fact}
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    )
  }

  if (variant === 'floating') {
    return (
      <motion.div
        style={{
          position: 'fixed',
          bottom: 24,
          right: 24,
          maxWidth: 280,
          opacity,
          scale,
          zIndex: 10,
        }}
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: 50 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className={className}
      >
        <div
          style={{
            padding: '16px',
            borderRadius: 12,
            background: `linear-gradient(160deg,
              rgba(255,255,255,0.08) 0%,
              rgba(255,255,255,0.03) 50%,
              rgba(255,255,255,0.04) 100%)`,
            backdropFilter: 'blur(20px) saturate(200%)',
            WebkitBackdropFilter: 'blur(20px) saturate(200%)',
            border: '1px solid rgba(255,255,255,0.1)',
            boxShadow: [
              'inset 0 1px 0 rgba(255,255,255,0.2)',
              '0 8px 24px rgba(0,0,0,0.3)',
            ].join(','),
            cursor: 'pointer',
          }}
          onClick={handleRefresh}
        >
          <div style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
            <div
              style={{
                width: 24,
                height: 24,
                borderRadius: 6,
                background: 'rgba(255,255,255,0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <SFSymbol name={fact.symbol as any} size="sm" color="rgba(255,255,255,0.7)" />
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <h5
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  margin: '0 0 4px',
                  color: '#ffffff',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                }}
              >
                {fact.title}
              </h5>
              <p
                style={{
                  fontSize: 11,
                  lineHeight: 1.4,
                  color: 'rgba(255,255,255,0.5)',
                  margin: 0,
                  display: '-webkit-box',
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: 'vertical',
                  overflow: 'hidden',
                }}
              >
                {fact.fact}
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -40 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      viewport={{ once: false, amount: 0.2 }}
      style={{
        maxWidth,
        margin: '0 auto',
      }}
      className={className}
    >
      <div
        style={{
          padding: '32px',
          borderRadius: 16,
          background: `linear-gradient(160deg,
            rgba(255,255,255,0.06) 0%,
            rgba(255,255,255,0.02) 35%,
            rgba(255,255,255,0.01) 65%,
            rgba(255,255,255,0.02) 100%)`,
          backdropFilter: 'blur(32px) saturate(220%) brightness(1.1)',
          WebkitBackdropFilter: 'blur(32px) saturate(220%) brightness(1.1)',
          border: '1px solid rgba(255,255,255,0.12)',
          borderTopColor: 'rgba(255,255,255,0.25)',
          borderBottomColor: 'rgba(0,0,0,0.1)',
          boxShadow: [
            'inset 0 2px 0 rgba(255,255,255,0.25)',
            'inset 1.5px 0 0 rgba(255,255,255,0.1)',
            'inset -1.5px 0 0 rgba(255,255,255,0.05)',
            'inset 0 -2px 0 rgba(0,0,0,0.08)',
            '0 12px 32px rgba(0,0,0,0.25)',
          ].join(','),
        }}
      >
        <div style={{ display: 'flex', gap: 20, alignItems: 'flex-start' }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 12,
              background: `linear-gradient(135deg, 
                rgba(255,255,255,0.15) 0%,
                rgba(255,255,255,0.05) 100%)`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
              border: '1px solid rgba(255,255,255,0.1)',
            }}
          >
            <SFSymbol name={fact.symbol as any} size="lg" color="rgba(255,255,255,0.8)" />
          </div>
          <div style={{ flex: 1 }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                marginBottom: 12,
              }}
            >
              <h3
                style={{
                  fontSize: 18,
                  fontWeight: 700,
                  margin: 0,
                  color: '#ffffff',
                }}
              >
                {fact.title}
              </h3>
              <span
                style={{
                  fontSize: 12,
                  fontWeight: 600,
                  padding: '4px 12px',
                  borderRadius: 6,
                  background: 'rgba(255,255,255,0.08)',
                  color: 'rgba(255,255,255,0.7)',
                  border: '1px solid rgba(255,255,255,0.12)',
                }}
              >
                {fact.category}
              </span>
            </div>
            <p
              style={{
                fontSize: 15,
                lineHeight: 1.8,
                color: 'rgba(255,255,255,0.65)',
                margin: 0,
                letterSpacing: '0.3px',
              }}
            >
              {fact.fact}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export function RandomTechFact() {
  return <TechFacts variant="card" />
}
