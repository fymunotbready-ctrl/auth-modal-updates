'use client'

import Link from 'next/link'
import { motion, useScroll, useTransform } from 'framer-motion'

const ACCENT_RGB = '255,255,255'
const ACCENT_HEX = '#ffffff'

export default function TermsPage() {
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
            Terms of Service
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
            Terms & Conditions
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
            Read our terms of service carefully before using Cyber-SH.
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
              title: '1. Acceptance of Terms',
              content: `By accessing and using Cyber-SH, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service. Cyber-SH reserves the right to update these terms at any time without notice.`,
            },
            {
              title: '2. License Grant',
              content: `Cyber-SH is released under the MIT License. This grant is subject to the restrictions in this agreement and not a sale of assets. Your rights under this license will terminate automatically without notice if you fail to comply with these terms.

The MIT License permits free use, modification, and distribution of the software, provided that the copyright notice and license are included. For the full MIT License text, visit https://opensource.org/licenses/MIT.`,
            },
            {
              title: '3. Restrictions on Use',
              content: `You may not:

• Use Cyber-SH for any illegal purpose or in violation of any local, state, national, or international law
• Harass, abuse, insult, harm, defame, slander, disparage, intimidate, or discriminate
• Submit false, inaccurate, or misleading information
• Attempt to gain unauthorized access to our systems
• Use automated tools to access Cyber-SH without permission
• Reverse engineer, decompile, or disassemble the service (except as permitted by law)
• Interfere with or disrupt the service or servers connected to it
• Reproduce, duplicate, copy, or resell any part of Cyber-SH without explicit permission`,
            },
            {
              title: '4. User Accounts',
              content: `When you create an account with Cyber-SH, you are responsible for:

• Maintaining the confidentiality of your password and account information
• Accepting responsibility for all activities under your account
• Notifying us immediately of unauthorized use or security breaches
• Providing accurate, complete, and current information

You may not sell, transfer, assign, or share your account. Cyber-SH reserves the right to suspend or terminate accounts that violate these terms.`,
            },
            {
              title: '5. Intellectual Property Rights',
              content: `Cyber-SH content, features, and functionality (excluding user-generated content) are the exclusive property of Cyber-SH and its licensors. The source code is provided under the MIT License. User-generated content remains your property, but by using Cyber-SH, you grant us a non-exclusive, worldwide, royalty-free license to use that content for service improvement.`,
            },
            {
              title: '6. AI and Groq Integration',
              content: `Cyber-SH uses Groq for AI inference. By using our service, you acknowledge:

• AI responses may not be 100% accurate
• You should verify important information independently
• Groq has its own terms of service that apply to their services
• We are not liable for errors in AI-generated content
• Your queries are subject to Groq's privacy and usage policies`,
            },
            {
              title: '7. Limitation of Liability',
              content: `TO THE FULLEST EXTENT PERMITTED BY LAW, CYBER-SH SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, INCLUDING BUT NOT LIMITED TO DAMAGES FOR LOSS OF PROFITS, GOODWILL, USE, DATA, OR OTHER INTANGIBLE LOSSES.

The total liability of Cyber-SH shall not exceed the amount paid by you, if any, for using the service in the 12 months prior to the liability claim.`,
            },
            {
              title: '8. Disclaimer of Warranties',
              content: `CYBER-SH IS PROVIDED ON AN "AS IS" AND "AS AVAILABLE" BASIS. WE MAKE NO WARRANTIES, EXPRESSED OR IMPLIED, REGARDING THE SERVICE, INCLUDING BUT NOT LIMITED TO ANY IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, OR NON-INFRINGEMENT.

We do not warrant that the service will be uninterrupted, error-free, or secure.`,
            },
            {
              title: '9. Indemnification',
              content: `You agree to indemnify, defend, and hold harmless Cyber-SH, its owners, managers, officers, employees, and agents from any claim, demand, loss, or damage arising from:

• Your use of the service
• Your violation of these terms
• Your violation of any law or regulation
• Your infringement of any intellectual property right
• Any content you upload or transmit`,
            },
            {
              title: '10. Termination',
              content: `Cyber-SH may terminate or suspend your account and access to the service at any time, with or without cause, and with or without notice. Upon termination, your right to use the service immediately ceases. We are not liable to you for any loss resulting from termination or suspension.`,
            },
            {
              title: '11. Data Deletion',
              content: `You may request deletion of your account and associated data at any time. Once deleted, your data cannot be recovered. Some information may be retained for legal compliance, fraud prevention, or as required by law.`,
            },
            {
              title: '12. Third-Party Services',
              content: `Cyber-SH uses third-party services including Supabase and Groq. These services have their own terms and privacy policies. Cyber-SH is not responsible for third-party content, services, or policies. Use of third-party services is at your own risk.`,
            },
            {
              title: '13. Governing Law',
              content: `These terms shall be governed by and construed in accordance with the laws of the United States, without regard to its conflict of law provisions. Any legal action or proceeding shall be conducted exclusively in the appropriate federal or state courts.`,
            },
            {
              title: '14. Contact & Support',
              content: `If you have questions about these Terms of Service, please contact us at:

Email: support@cyber-sh.app
Web: https://cyber-sh.app/contact

We aim to respond to all inquiries within 48 hours.`,
            },
            {
              title: '15. Entire Agreement',
              content: `These Terms of Service constitute the entire agreement between you and Cyber-SH regarding the use of the service, and supersede all prior negotiations, agreements, and understandings. If any part of these terms is found to be unenforceable, that part will be severed and the remainder will remain in effect.`,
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
            © 2024 Cyber-SH. Licensed under MIT License.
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
