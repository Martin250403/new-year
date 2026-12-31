import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Sparkles, ArrowDown } from 'lucide-react';
import { siteContent } from '../content/siteContent';

interface OpeningSceneProps {
  onBegin: () => void;
  onSkip: () => void;
}

export const OpeningScene: React.FC<OpeningSceneProps> = ({ onBegin, onSkip }) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.section
      aria-label="Opening experience"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: prefersReducedMotion ? 0.01 : 0.85 } }}
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '2rem 1.5rem',
        position: 'relative',
        zIndex: 5,
        overflow: 'hidden',
      }}
    >
      {/* Glowing warm orb behind title */}
      <motion.div
        aria-hidden="true"
        initial={{ scale: 0.85, opacity: 0.35 }}
        animate={
          prefersReducedMotion
            ? { opacity: 0.55 }
            : { scale: [0.92, 1.08, 0.92], opacity: [0.42, 0.68, 0.42] }
        }
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute',
          width: 'min(520px, 85vw)',
          height: 'min(520px, 85vw)',
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(217,184,124,0.18) 0%, rgba(163,68,96,0.12) 42%, transparent 72%)',
          filter: 'blur(26px)',
          pointerEvents: 'none',
        }}
      />

      <div style={{ position: 'relative', maxWidth: 680 }}>
        <motion.p
          initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: prefersReducedMotion ? 0.01 : 1.1, delay: prefersReducedMotion ? 0 : 0.25 }}
          style={{
            fontSize: 'clamp(0.95rem, 1.7vw, 1.12rem)',
            color: 'var(--ivory-muted)',
            letterSpacing: '0.03em',
            marginBottom: '1.75rem',
            fontWeight: 300,
          }}
        >
          {siteContent.opening.preline}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: prefersReducedMotion ? 0.01 : 1.2,
            delay: prefersReducedMotion ? 0 : 0.85,
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(2.8rem, 7.5vw, 5.4rem)',
            fontWeight: 500,
            lineHeight: 1.06,
            margin: '0 0 1rem',
            color: 'var(--ivory)',
            textShadow: '0 8px 40px rgba(217, 184, 124, 0.16)',
          }}
        >
          {siteContent.opening.title}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: prefersReducedMotion ? 0.01 : 1, delay: prefersReducedMotion ? 0 : 1.4 }}
          style={{
            fontFamily: 'var(--font-serif)',
            fontStyle: 'italic',
            fontSize: 'clamp(1.1rem, 2vw, 1.38rem)',
            color: 'var(--gold-bright)',
            margin: '0 0 2.75rem',
          }}
        >
          {siteContent.opening.subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: prefersReducedMotion ? 0.01 : 0.9, delay: prefersReducedMotion ? 0 : 1.8 }}
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '1.15rem',
          }}
        >
          <button type="button" className="btn-gold" onClick={onBegin}>
            <Sparkles size={16} color="#f2d8a7" />
            <span>{siteContent.opening.ctaLabel}</span>
            <ArrowDown size={15} />
          </button>

          <button
            type="button"
            onClick={onSkip}
            style={{
              background: 'none',
              border: 'none',
              color: 'rgba(207, 196, 183, 0.58)',
              fontSize: '0.8rem',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              padding: '0.35rem 0.75rem',
              textDecoration: 'underline',
              textUnderlineOffset: '4px',
            }}
          >
            {siteContent.opening.skipLabel}
          </button>
        </motion.div>
      </div>
    </motion.section>
  );
};
