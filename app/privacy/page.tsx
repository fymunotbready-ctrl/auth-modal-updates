'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const ACCENT_RGB = '255,255,255'
const ACCENT_HEX = '#ffffff'

export default function PrivacyPage() {
  const { scrollY } = useScroll()
  const opacity = useTransform(scrollY, [0, 500], [1, 0.8])
  const scale = useTransform(scrollY, [0, 300], [1, 0.95])

  return (
    <div style={{
      minHeight: '100vh',
      background: '#1C1C1E',
      color: '#ffffff',
      fontFamily: 'var(--font-geist-sans), system-ui, sans-serif',
      overflowX: 'hidden',
    }}>
      {/* Animated background gradients */}
      <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', overflow: 'hidden', zIndex: 0 }}>
        <div style={{
          position: 'absolute',
          top: '-20%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: 800,
          height: 800,
          borderRadius: '50%',
          background: `radial-gradient(circle, rgba(${ACCENT_RGB},0.05) 0%, transparent 65%)`,
          filter: 'blur(80px)',
          animation: 'drift 12s ease-in-out infinite',
        }} />
        <div style={{
          position: 'absolute',
          top: '40%',
          left: '-10%',
          width: 500,
          height: 500,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255,255,255,0.03) 0%, transparent 65%)',
          filter: 'blur(80px)',
          animation: 'drift-alt 15s ease-in-out infinite',
        }} />
      </div>

      {/* Sticky Navigation */}
      <nav style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '16px 24px',
        background: 'rgba(28,28,30,0.7)',
        backdropFilter: 'blur(30px) saturate(190%) brightness(1.04)',
        WebkitBackdropFilter: 'blur(30px) saturate(190%) brightness(1.04)',
        border: '1px solid rgba(255,255,255,0.08)',
        boxShadow: '0 8px 32px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.05)',
        transition: 'all 0.3s cubic-bezier(0.22,1,0.36,1)',
      }}>
        <Link href="/" style={{
          fontSize: 18,
          fontWeight: 700,
          color: '#ffffff',
          textDecoration: 'none',
          letterSpacing: '-0.02em',
          transition: 'opacity 0.3s ease',
        }} onMouseEnter={(e) => e.currentTarget.style.opacity = '0.7'} onMouseLeave={(e) => e.currentTarget.style.opacity = '1'}>
          Cyber-SH
        </Link>
        <Link href="/" style={{
          fontSize: 13,
          fontWeight: 500,
          color: 'rgba(255,255,255,0.6)',
          textDecoration: 'none',
          transition: 'color 0.3s ease',
        }} onMouseEnter={(e) => e.currentTarget.style.color = '#ffffff'} onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.6)'}>
          ← Back to Home
        </Link>
      </nav>

      {/* Main Content */}
      <div style={{ position: 'relative', zIndex: 1 }}>
        {/* Hero Section */}
        <motion.section
          style={{
            maxWidth: 900,
            margin: '0 auto',
            padding: '80px 24px 60px',
            textAlign: 'center',
            opacity,
            scale,
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            style={{
              display: 'inline-block',
              padding: '8px 16px',
              borderRadius: 20,
              fontSize: 12,
              fontWeight: 600,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              marginBottom: 32,
              background: `rgba(${ACCENT_RGB},0.1)`,
              color: ACCENT_HEX,
              border: `1px solid rgba(${ACCENT_RGB},0.2)`,
            }}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            Privacy Policy
          </motion.div>
          <motion.h1
            style={{
              fontSize: 'clamp(32px,5vw,56px)',
              fontWeight: 700,
              lineHeight: 1.2,
              letterSpacing: '-0.02em',
              margin: '0 0 16px',
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            Your Privacy Matters
          </motion.h1>
          <motion.p
            style={{
              fontSize: 16,
              lineHeight: 1.6,
              color: 'rgba(255,255,255,0.55)',
              maxWidth: 600,
              margin: '0 auto',
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            Learn how Cyber-SH collects, uses, and protects your personal information.
          </motion.p>
        </motion.section>

        {/* Content Sections */}
        <section style={{
          maxWidth: 800,
          margin: '0 auto',
          padding: '0 24px 100px',
        }}>
          {[
            {
              title: '1. Information We Collect',
              content: `When you use Cyber-SH, we collect information necessary to provide and improve our service. This includes:

• Account Information: Your email address, name, and account credentials when you sign up
• Usage Data: Information about how you interact with our service, including conversation history and feature usage
• Device Information: Technical data about your device, operating system, and browser type
• Authentication Data: Information handled through Supabase authentication services

We do not collect payment information directly—Supabase handles all authentication securely.`,
            },
            {
              title: '2. How We Use Your Information',
              content: `We use the information we collect to:

• Provide and maintain the Cyber-SH service
• Authenticate your identity and secure your account
• Improve and optimize our AI capabilities using Groq
• Send you important updates and security notices
• Comply with legal obligations
• Prevent fraud and abuse

Your conversation history and data are used to power personalization features and train our AI models on aggregated, anonymized data with your consent.`,
            },
            {
              title: '3. Data Storage and Security',
              content: `Your data is stored securely through Supabase, our authentication and database partner. We employ:

• End-to-end encryption for sensitive data
• SSL/TLS protocols for data in transit
• Industry-standard security practices and regular security audits
• Restricted access to personal information
• Automatic backup and disaster recovery systems

Despite our security measures, no system is completely secure. We encourage you to use a strong password and notify us of any suspicious activity.`,
            },
            {
              title: '4. Third-Party Services',
              content: `Cyber-SH uses third-party services that may access your information:

• Supabase: Handles authentication, database storage, and user management
• Groq: Processes your queries through their AI inference service
• Vercel: Hosts our application infrastructure

These services have their own privacy policies. We recommend reviewing them to understand how they handle your data.`,
            },
            {
              title: '5. Your Privacy Rights',
              content: `You have the right to:

• Access your personal data
• Correct inaccurate information
• Delete your account and associated data
• Opt out of non-essential communications
• Export your data in a portable format
• Withdraw consent for data processing

To exercise these rights, contact us at privacy@cyber-sh.app with your request.`,
            },
            {
              title: '6. Cookies and Tracking',
              content: `Cyber-SH uses cookies and similar tracking technologies to:

• Keep you logged in
• Remember your preferences
• Analyze usage patterns to improve the service
• Prevent fraud and security threats

You can control cookie settings through your browser. Disabling cookies may affect functionality.`,
            },
            {
              title: '7. Data Retention',
              content: `We retain your personal information as long as your account is active or as necessary to provide our service. You may request deletion of your account and data at any time. Some information may be retained for legal compliance or fraud prevention purposes.`,
            },
            {
              title: '8. International Data Transfers',
              content: `Your information may be transferred to and processed in countries other than where you reside. These countries may have different data protection laws. By using Cyber-SH, you consent to such transfers.`,
            },
            {
              title: '9. Changes to This Policy',
              content: `We may update this Privacy Policy periodically. We will notify you of significant changes via email or through the service. Your continued use of Cyber-SH after changes constitutes acceptance of the updated policy.`,
            },
            {
              title: '10. Contact Us',
              content: `If you have questions about this Privacy Policy or our privacy practices, please contact us at:

Email: privacy@cyber-sh.app
Address: Cyber-SH Privacy Team
Web: https://cyber-sh.app/contact

We aim to respond to all inquiries within 30 days.`,
            },
          ].map((section, idx) => (
            <motion.div
              key={idx}
              style={{
                marginBottom: 48,
              }}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -40 }}
              transition={{
                duration: 0.7,
                delay: idx * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
              viewport={{ once: false, amount: 0.2 }}
            >
              <div style={{
                padding: '32px',
                borderRadius: 16,
                background: `linear-gradient(160deg,
                  rgba(${ACCENT_RGB},0.08) 0%,
                  rgba(${ACCENT_RGB},0.04) 35%,
                  rgba(255,255,255,0.02) 65%,
                  rgba(${ACCENT_RGB},0.03) 100%)`,
                backdropFilter: 'blur(32px) saturate(230%) brightness(1.08)',
                WebkitBackdropFilter: 'blur(32px) saturate(230%) brightness(1.08)',
                border: '1px solid rgba(255,255,255,0.15)',
                borderTopColor: 'rgba(255,255,255,0.3)',
                borderBottomColor: 'rgba(0,0,0,0.15)',
                boxShadow: [
                  'inset 0 2px 0 rgba(255,255,255,0.3)',
                  'inset 1.5px 0 0 rgba(255,255,255,0.15)',
                  'inset -1.5px 0 0 rgba(255,255,255,0.08)',
                  'inset 0 -2px 0 rgba(0,0,0,0.1)',
                  '0 8px 32px rgba(0,0,0,0.3)',
                ].join(','),
              }}>
                <h2 style={{
                  fontSize: 20,
                  fontWeight: 700,
                  margin: '0 0 16px',
                  color: '#ffffff',
                }}>
                  {section.title}
                </h2>
                <p style={{
                  fontSize: 14,
                  lineHeight: 1.8,
                  color: 'rgba(255,255,255,0.7)',
                  margin: 0,
                  whiteSpace: 'pre-line',
                }}>
                  {section.content}
                </p>
              </div>
            </motion.div>
          ))}
        </section>

        {/* Footer */}
        <footer style={{
          maxWidth: 900,
          margin: '0 auto',
          padding: '60px 24px',
          textAlign: 'center',
          borderTop: '1px solid rgba(255,255,255,0.1)',
        }}>
          <p style={{
            fontSize: 13,
            color: 'rgba(255,255,255,0.5)',
            margin: '0 0 16px',
          }}>
            © 2024 Cyber-SH. All rights reserved under MIT License.
          </p>
          <Link href="/" style={{
            color: 'rgba(255,255,255,0.6)',
            textDecoration: 'none',
            fontSize: 13,
            transition: 'color 0.3s ease',
          }} onMouseEnter={(e) => e.currentTarget.style.color = '#ffffff'} onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.6)'}>
            ← Back to Home
          </Link>
        </footer>
      </div>

      <style>{`
        @keyframes drift {
          0%, 100% { transform: translateX(-50%) translateY(0px); }
          50% { transform: translateX(-50%) translateY(-20px); }
        }
        @keyframes drift-alt {
          0%, 100% { transform: translateX(0) translateY(0px); }
          50% { transform: translateX(0) translateY(15px); }
        }
      `}</style>
    </div>
  )
}
