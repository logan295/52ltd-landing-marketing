'use client'

import { useState, useEffect, useRef } from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal'

const cards = [
  {
    number: '01',
    headline: 'You need marketers who own the number',
    body: 'Generalists won\'t cut it. We place performance-driven marketers who tie everything back to pipeline, CAC, and revenue.',
  },
  {
    number: '02',
    headline: 'Your brand and growth teams are misaligned',
    body: 'The best marketing hires speak both languages. We vet for strategic thinking and executional range.',
  },
  {
    number: '03',
    headline: 'You\'ve hired marketers who can\'t scale',
    body: 'Early-stage skills don\'t always transfer to growth-stage demands. We find people who\'ve done it before at your next level.',
  },
]

export default function PainPoints() {
  useScrollReveal()

  const [activeCard, setActiveCard] = useState(0)
  const cardRefs = [useRef<HTMLDivElement>(null), useRef<HTMLDivElement>(null), useRef<HTMLDivElement>(null)]

  useEffect(() => {
    const observers = cardRefs.map((ref, i) => {
      const observer = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveCard(i) },
        { threshold: 0.6 }
      )
      if (ref.current) observer.observe(ref.current)
      return observer
    })
    return () => observers.forEach(o => o.disconnect())
  }, [])

  return (
    <section
      style={{
        display: 'block',
        paddingTop: '20px',
        paddingBottom: '60px',
        paddingLeft: 'var(--section-padding-x)',
        paddingRight: 'var(--section-padding-x)',
        background: 'transparent',
      }}
    >
      <div className="container">
        <p className="reveal section-label" style={{ fontFamily: 'var(--font-primary)', fontSize: '0.8125rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--color-blue)', marginBottom: '20px', display: 'block' }}>
          Sound Familiar?
        </p>
        <h2
          className="reveal"
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2.25rem, 4vw, 3.25rem)',
            fontWeight: 700,
            color: 'var(--color-navy)',
            marginBottom: '48px',
            lineHeight: 1.1,
            letterSpacing: '-0.02em',
          }}
        >
          We hear this every day.
        </h2>

        <div
          className="reveal reveal-stagger"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1.5rem',
          }}
        >
          {cards.map((card, i) => (
            <div
              key={card.number}
              ref={cardRefs[i]}
              style={{
                padding: '40px 32px',
                borderRadius: '16px',
                background: '#FFFFFF',
                border: '1px solid rgba(27,36,40,0.08)',
                borderTop: '2px solid var(--color-blue)',
                boxShadow: '0 4px 24px rgba(27,36,40,0.08)',
                transition: 'box-shadow 300ms ease',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.boxShadow = '0 0 0 1px rgba(0,146,203,0.3), 0 20px 60px rgba(0,0,0,0.4)'
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.boxShadow = 'none'
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-primary)',
                  fontSize: '1rem',
                  fontWeight: 700,
                  color: 'var(--color-blue)',
                  letterSpacing: '0.08em',
                  lineHeight: 1,
                  marginBottom: '1rem',
                  userSelect: 'none',
                }}
              >
                {card.number}
              </div>
              <h3
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.375rem',
                  fontWeight: 700,
                  color: 'var(--color-navy)',
                  marginBottom: '12px',
                  lineHeight: 1.3,
                }}
              >
                {card.headline}
              </h3>
              <p
                style={{
                  fontFamily: 'var(--font-primary)',
                  fontSize: '1.0625rem',
                  lineHeight: 1.75,
                  color: 'rgba(27,36,40,0.7)',
                }}
              >
                {card.body}
              </p>
            </div>
          ))}
        </div>

        {/* Dot navigation */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            marginTop: '2.5rem',
          }}
        >
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              onClick={() => {
                setActiveCard(i)
                cardRefs[i].current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
              }}
              style={{
                width: activeCard === i ? '28px' : '8px',
                height: '8px',
                borderRadius: '9999px',
                background: activeCard === i ? 'var(--color-blue)' : 'rgba(27,36,40,0.2)',
                transition: 'all 400ms cubic-bezier(0.34, 1.56, 0.64, 1)',
                cursor: 'pointer',
                boxShadow: activeCard === i ? '0 0 12px rgba(0,146,203,0.5)' : 'none',
              }}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
