import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { siteContent } from '../content/siteContent';

export const ProudSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="proud"
      aria-labelledby="proud-heading"
      style={{
        position: 'relative',
        paddingBlock: 'clamp(5.5rem, 11vw, 9.5rem)',
        overflow: 'hidden',
        background:
          'radial-gradient(ellipse 75% 60% at 50% 45%, rgba(65, 22, 43, 0.42), rgba(9, 8, 12, 0.92) 72%)',
      }}
    >
      {/* Quiet warm glow */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 'min(640px, 90vw)',
          height: 'min(640px, 90vw)',
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(217, 184, 124, 0.12) 0%, rgba(231, 164, 182, 0.06) 45%, transparent 72%)',
          filter: 'blur(40px)',
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          width: 'min(780px, 100% - 2.5rem)',
          marginInline: 'auto',
          position: 'relative',
          zIndex: 2,
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: prefersReducedMotion ? 0.01 : 0.9 }}
          style={{ textAlign: 'center', marginBottom: '3rem' }}
        >
          <p className="section-eyebrow">{siteContent.proud.eyebrow}</p>
          <h2
            id="proud-heading"
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(2.2rem, 5vw, 3.7rem)',
              fontWeight: 500,
              lineHeight: 1.15,
              margin: '0 0 1rem',
              color: 'var(--ivory)',
            }}
          >
            {siteContent.proud.title}
          </h2>
          <p
            style={{
              fontFamily: 'var(--font-serif)',
              fontStyle: 'italic',
              fontSize: 'clamp(1.2rem, 2.3vw, 1.55rem)',
              color: 'var(--gold-bright)',
              margin: 0,
            }}
          >
            {siteContent.proud.subtitle}
          </p>
        </motion.div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '1.55rem',
            background: 'rgba(18, 11, 19, 0.65)',
            border: '1px solid rgba(217, 184, 124, 0.22)',
            borderRadius: '24px',
            padding: 'clamp(1.75rem, 4vw, 3rem)',
            backdropFilter: 'blur(12px)',
            boxShadow: '0 24px 60px rgba(0, 0, 0, 0.45)',
          }}
        >
          {siteContent.proud.paragraphs.map((text, idx) => (
            <motion.p
              key={idx}
              initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{
                duration: prefersReducedMotion ? 0.01 : 0.75,
                delay: prefersReducedMotion ? 0 : idx * 0.12,
              }}
              style={{
                margin: 0,
                fontSize: 'clamp(1.02rem, 1.55vw, 1.15rem)',
                lineHeight: 1.85,
                color: idx === siteContent.proud.paragraphs.length - 1 ? 'var(--ivory)' : 'var(--ivory-soft)',
                fontWeight: idx === siteContent.proud.paragraphs.length - 1 ? 500 : 400,
              }}
            >
              {text}
            </motion.p>
          ))}
        </div>
      </div>
    </section>
  );
};
