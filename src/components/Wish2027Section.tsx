import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { siteContent } from '../content/siteContent';

export const Wish2027Section: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="wish-2027"
      aria-labelledby="wish-heading"
      style={{
        position: 'relative',
        paddingBlock: 'clamp(5.5rem, 11vw, 9.5rem)',
        overflow: 'hidden',
        background:
          'linear-gradient(180deg, rgba(9, 8, 12, 0.2) 0%, rgba(58, 30, 26, 0.42) 55%, rgba(78, 46, 26, 0.35) 100%)',
      }}
    >
      {/* Golden horizon sunrise glow */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          bottom: '-18%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: 'min(960px, 120vw)',
          height: '420px',
          borderRadius: '50%',
          background:
            'radial-gradient(ellipse at center, rgba(242, 216, 167, 0.26) 0%, rgba(231, 164, 182, 0.14) 40%, transparent 72%)',
          filter: 'blur(36px)',
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          width: 'min(820px, 100% - 2.5rem)',
          marginInline: 'auto',
          textAlign: 'center',
          position: 'relative',
          zIndex: 2,
        }}
      >
        <p className="section-eyebrow">{siteContent.wish2027.eyebrow}</p>

        {/* Animated 2026 -> 2027 transition */}
        <motion.div
          initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: prefersReducedMotion ? 0.01 : 0.8 }}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '1rem',
            padding: '0.65rem 1.5rem',
            borderRadius: '999px',
            border: '1px solid rgba(242, 216, 167, 0.35)',
            background: 'rgba(24, 14, 18, 0.55)',
            marginBottom: '2rem',
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(1.35rem, 3vw, 1.85rem)',
              color: 'var(--ivory-muted)',
            }}
          >
            {siteContent.wish2027.fromYear}
          </span>
          <ArrowRight size={20} color="#f2d8a7" />
          <span
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(1.55rem, 3.4vw, 2.2rem)',
              fontWeight: 600,
              color: 'var(--gold-bright)',
              textShadow: '0 0 22px rgba(242, 216, 167, 0.4)',
            }}
          >
            {siteContent.wish2027.toYear}
          </span>
        </motion.div>

        <motion.h2
          id="wish-heading"
          initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: prefersReducedMotion ? 0.01 : 0.8, delay: prefersReducedMotion ? 0 : 0.1 }}
          className="section-heading"
          style={{ marginInline: 'auto' }}
        >
          {siteContent.wish2027.heading}
        </motion.h2>

        <div
          style={{
            marginTop: '2rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.35rem',
            textAlign: 'left',
            background: 'rgba(22, 13, 19, 0.62)',
            border: '1px solid rgba(242, 216, 167, 0.22)',
            borderRadius: '22px',
            padding: 'clamp(1.75rem, 4vw, 2.8rem)',
            backdropFilter: 'blur(10px)',
          }}
        >
          {siteContent.wish2027.paragraphs.map((text, idx) => (
            <motion.p
              key={idx}
              initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{
                duration: prefersReducedMotion ? 0.01 : 0.65,
                delay: prefersReducedMotion ? 0 : idx * 0.12,
              }}
              style={{
                margin: 0,
                fontSize: 'clamp(1.02rem, 1.55vw, 1.14rem)',
                lineHeight: 1.85,
                color: idx === siteContent.wish2027.paragraphs.length - 1 ? 'var(--gold-bright)' : 'var(--ivory-soft)',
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
