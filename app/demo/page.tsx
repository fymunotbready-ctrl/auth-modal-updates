'use client'

import { motion } from 'framer-motion'
import { EmptyStateWithSymbols, FullScreenSymbolsAnimation } from '@/components/animated-symbols'
import { SFSymbol } from '@/components/sf-symbol'
import { TechFacts } from '@/components/tech-facts'
import Link from 'next/link'

export default function DemoPage() {
  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        minHeight: '100vh',
        background: '#1C1C1E',
        color: 'white',
        overflow: 'hidden',
      }}
    >
      <FullScreenSymbolsAnimation />

      {/* Sticky Nav */}
      <motion.nav
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 50,
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(255,255,255,0.1)',
        }}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div
          style={{
            maxWidth: 1200,
            margin: '0 auto',
            padding: '16px 24px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <h1
            style={{
              fontSize: 24,
              fontWeight: 700,
              margin: 0,
              background: 'linear-gradient(135deg, #ffffff 0%, rgba(255,255,255,0.7) 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Cyber-SH
          </h1>
          <Link
            href="/"
            style={{
              fontSize: 14,
              color: 'rgba(255,255,255,0.6)',
              textDecoration: 'none',
              transition: 'color 0.3s ease',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,1)')}
            onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.6)')}
          >
            Back to Home
          </Link>
        </div>
      </motion.nav>

      {/* Main Content */}
      <div
        style={{
          maxWidth: 1200,
          margin: '0 auto',
          padding: '80px 24px',
          position: 'relative',
          zIndex: 10,
        }}
      >
        <motion.div
          style={{
            textAlign: 'center',
            marginBottom: 80,
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h2
            style={{
              fontSize: 'clamp(32px, 5vw, 56px)',
              fontWeight: 700,
              lineHeight: 1.2,
              margin: '0 0 16px',
              letterSpacing: '-0.02em',
            }}
          >
            Animated Symbols Demo
          </h2>
          <p
            style={{
              fontSize: 16,
              color: 'rgba(255,255,255,0.6)',
              maxWidth: 600,
              margin: '0 auto',
              lineHeight: 1.6,
            }}
          >
            Interactive streaming particles with mouse tracking, scroll reactivity, and continuous animation. Hover your mouse and scroll to see the effects.
          </p>
        </motion.div>

        {/* Empty State Example */}
        <motion.div
          style={{
            marginBottom: 60,
          }}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true, amount: 0.2 }}
        >
          <h3
            style={{
              fontSize: 18,
              fontWeight: 600,
              marginBottom: 16,
              color: 'rgba(255,255,255,0.8)',
            }}
          >
            Empty State Example
          </h3>
          <EmptyStateWithSymbols
            title="No messages yet"
            description="Your conversation will appear here once you start chatting"
          />
        </motion.div>

        {/* Information Grid */}
        <motion.div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: 24,
            marginBottom: 60,
          }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.7, staggerChildren: 0.1 }}
          viewport={{ once: true, amount: 0.2 }}
        >
          {[
            {
              title: 'Streaming Motion',
              description: 'Particles flow naturally with momentum and damping for smooth streaming effect',
              symbol: 'wave',
            },
            {
              title: 'Mouse Tracking',
              description: 'Symbols react to your cursor with gentle attraction within a 150px radius',
              symbol: 'target',
            },
            {
              title: 'Scroll Reactive',
              description: 'Animation responds to scroll position for dynamic parallax effects',
              symbol: 'document',
            },
            {
              title: 'Continuous Loop',
              description: 'Symbols wrap around screen edges for endless streaming effect',
              symbol: 'infinity',
            },
            {
              title: 'SF Symbols',
              description: 'Stars, rockets, supercars, meteors and more create a sci-fi aesthetic',
              symbol: 'star',
            },
            {
              title: 'Performance Optimized',
              description: 'GPU-accelerated with requestAnimationFrame for smooth 60fps animation',
              symbol: 'lightning',
            },
          ].map((item, idx) => (
            <motion.div
              key={idx}
              style={{
                padding: 24,
                borderRadius: 12,
                background: 'linear-gradient(135deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.03) 100%)',
                border: '1px solid rgba(255,255,255,0.15)',
                backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)',
              }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.08 }}
              viewport={{ once: true, amount: 0.2 }}
              whileHover={{
                background: 'linear-gradient(135deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.05) 100%)',
                borderColor: 'rgba(255,255,255,0.25)',
                transition: { duration: 0.3 },
              }}
            >
              <div
                style={{
                  marginBottom: 12,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: 40,
                  height: 40,
                }}
              >
                <SFSymbol
                  name={item.symbol as any}
                  size="lg"
                  color="rgba(255,255,255,0.8)"
                />
              </div>
              <h4
                style={{
                  fontSize: 16,
                  fontWeight: 600,
                  margin: '0 0 8px',
                  color: 'rgba(255,255,255,0.9)',
                }}
              >
                {item.title}
              </h4>
              <p
                style={{
                  fontSize: 13,
                  color: 'rgba(255,255,255,0.6)',
                  margin: 0,
                  lineHeight: 1.5,
                }}
              >
                {item.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Tech Facts Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: false, amount: 0.2 }}
          style={{ marginTop: 60, marginBottom: 60 }}
        >
          <h3
            style={{
              fontSize: 20,
              fontWeight: 700,
              marginBottom: 32,
              color: '#ffffff',
              textAlign: 'center',
            }}
          >
            Random Tech Facts
          </h3>
          <TechFacts variant="card" maxWidth="900px" />
        </motion.div>

        {/* Tech Fact Inline Variants */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: false, amount: 0.2 }}
          style={{ marginTop: 60, marginBottom: 60 }}
        >
          <h3
            style={{
              fontSize: 20,
              fontWeight: 700,
              marginBottom: 24,
              color: '#ffffff',
              textAlign: 'center',
            }}
          >
            Inline Tech Facts
          </h3>
          <TechFacts variant="inline" maxWidth="900px" />
        </motion.div>

        {/* Another Empty State */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true, amount: 0.2 }}
        >
          <h3
            style={{
              fontSize: 18,
              fontWeight: 600,
              marginBottom: 16,
              color: 'rgba(255,255,255,0.8)',
            }}
          >
            Search Results
          </h3>
          <EmptyStateWithSymbols
            title="No results found"
            description="Try a different search query or explore our features"
          />
        </motion.div>
      </div>
    </div>
  )
}
