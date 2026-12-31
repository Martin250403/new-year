import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Heart, MailOpen } from 'lucide-react';
import { siteContent } from '../content/siteContent';

export const LoveLetterSection: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="letter"
      className="section-container"
      aria-labelledby="letter-heading"
      style={{ paddingBlock: 'clamp(5rem, 10vw, 9rem)' }}
    >
      <div style={{ textAlign: 'center', maxWidth: 640, marginInline: 'auto', marginBottom: '3rem' }}>
        <p className="section-eyebrow">{siteContent.letter.eyebrow}</p>
        <h2 id="letter-heading" className="section-heading">
          {siteContent.letter.heading}
        </h2>
        <p className="section-subheading" style={{ marginInline: 'auto' }}>
          {isOpen
            ? 'Take your time reading this, Papuuu.'
            : siteContent.letter.prompt}
        </p>
      </div>

      <div style={{ maxWidth: 860, marginInline: 'auto' }}>
        <AnimatePresence mode="wait">
          {!isOpen ? (
            <motion.div
              key="envelope"
              initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{
                opacity: 0,
                scale: prefersReducedMotion ? 1 : 0.96,
                transition: { duration: prefersReducedMotion ? 0.01 : 0.35 },
              }}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
              }}
            >
              <button
                type="button"
                onClick={() => setIsOpen(true)}
                aria-label="Open sealed love letter"
                style={{
                  width: 'min(520px, 100%)',
                  aspectRatio: '16 / 10',
                  borderRadius: '20px',
                  border: '1px solid rgba(217, 184, 124, 0.38)',
                  background:
                    'linear-gradient(155deg, rgba(46, 22, 35, 0.95), rgba(22, 12, 20, 0.98))',
                  position: 'relative',
                  overflow: 'hidden',
                  boxShadow:
                    '0 28px 70px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '2rem',
                }}
              >
                {/* Envelope flap lines */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 400 250"
                  preserveAspectRatio="none"
                  style={{
                    position: 'absolute',
                    inset: 0,
                    width: '100%',
                    height: '100%',
                    pointerEvents: 'none',
                  }}
                >
                  <path
                    d="M0,0 L200,138 L400,0"
                    fill="rgba(217, 184, 124, 0.06)"
                    stroke="rgba(217, 184, 124, 0.32)"
                    strokeWidth="1.2"
                  />
                  <path
                    d="M0,250 L155,112 M400,250 L245,112"
                    stroke="rgba(217, 184, 124, 0.18)"
                    strokeWidth="1"
                  />
                </svg>

                {/* Glowing wax seal */}
                <motion.div
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : {
                          boxShadow: [
                            '0 0 22px rgba(217,184,124,0.35)',
                            '0 0 38px rgba(231,164,182,0.55)',
                            '0 0 22px rgba(217,184,124,0.35)',
                          ],
                        }
                  }
                  transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
                  style={{
                    width: 82,
                    height: 82,
                    borderRadius: '50%',
                    background:
                      'radial-gradient(circle at 35% 30%, #c94b6b, #7d1e38 68%, #4d0f21 100%)',
                    border: '2px solid rgba(242, 216, 167, 0.65)',
                    display: 'grid',
                    placeItems: 'center',
                    zIndex: 2,
                    marginBottom: '1rem',
                  }}
                >
                  <Heart size={28} fill="#f2d8a7" color="#f2d8a7" />
                </motion.div>

                <span
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1.35rem',
                    color: 'var(--ivory)',
                    zIndex: 2,
                  }}
                >
                  For {siteContent.people.romanticName}
                </span>
                <span
                  style={{
                    marginTop: '0.35rem',
                    fontSize: '0.8rem',
                    letterSpacing: '0.16em',
                    textTransform: 'uppercase',
                    color: 'var(--gold)',
                    zIndex: 2,
                  }}
                >
                  {siteContent.letter.openButtonLabel}
                </span>
              </button>
            </motion.div>
          ) : (
            <motion.article
              key="paper"
              initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 28 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: prefersReducedMotion ? 0.01 : 0.75, ease: [0.22, 1, 0.36, 1] }}
              style={{
                background: 'linear-gradient(180deg, #faf3e8 0%, #f3e8d7 100%)',
                color: '#281c22',
                borderRadius: '20px',
                padding: 'clamp(1.85rem, 5vw, 4rem)',
                boxShadow:
                  '0 32px 90px rgba(0, 0, 0, 0.65), 0 0 0 1px rgba(217, 184, 124, 0.45)',
                position: 'relative',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '2.25rem',
                  alignItems: 'flex-start',
                }}
              >
                <div style={{ flex: '1 1 380px', minWidth: 0 }}>
                  <p
                    style={{
                      fontFamily: 'var(--font-serif)',
                      fontSize: 'clamp(1.55rem, 3vw, 2.1rem)',
                      fontWeight: 600,
                      color: '#3a1b28',
                      margin: '0 0 1.5rem',
                    }}
                  >
                    {siteContent.letter.salutation}
                  </p>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                    {siteContent.letter.paragraphs.map((p, idx) => (
                      <p
                        key={idx}
                        style={{
                          margin: 0,
                          fontSize: 'clamp(1rem, 1.45vw, 1.09rem)',
                          lineHeight: 1.85,
                          color: '#35262d',
                        }}
                      >
                        {p}
                      </p>
                    ))}
                  </div>

                  <div style={{ marginTop: '2.25rem' }}>
                    <p
                      style={{
                        margin: '0 0 0.25rem',
                        fontFamily: 'var(--font-serif)',
                        fontSize: '1.25rem',
                        fontStyle: 'italic',
                        color: '#4c2635',
                      }}
                    >
                      {siteContent.letter.closing}
                    </p>
                    <p
                      style={{
                        margin: 0,
                        fontFamily: 'var(--font-hand)',
                        fontSize: '2.1rem',
                        color: '#6b203a',
                        lineHeight: 1.15,
                      }}
                    >
                      {siteContent.letter.signature}
                    </p>
                  </div>
                </div>

                {/* Accompanying keepsake photo */}
                <div
                  style={{
                    background: '#fffdf9',
                    padding: '0.75rem 0.75rem 1.15rem',
                    borderRadius: '10px',
                    boxShadow: '0 14px 32px rgba(40, 20, 30, 0.16)',
                    border: '1px solid rgba(120, 80, 90, 0.15)',
                    maxWidth: '260px',
                    flex: '0 1 240px',
                    marginInline: 'auto',
                  }}
                >
                  <img
                    src={encodeURI(siteContent.letter.accompanyingPhoto.src)}
                    alt={siteContent.letter.accompanyingPhoto.alt}
                    loading="lazy"
                    style={{
                      width: '100%',
                      aspectRatio: '3 / 4',
                      objectFit: 'cover',
                      borderRadius: '6px',
                    }}
                  />
                  <p
                    style={{
                      margin: '0.7rem 0 0',
                      fontFamily: 'var(--font-hand)',
                      fontSize: '1.35rem',
                      color: '#5a3240',
                      textAlign: 'center',
                    }}
                  >
                    {siteContent.letter.accompanyingPhoto.caption}
                  </p>
                </div>
              </div>

              <div style={{ marginTop: '2.5rem', display: 'flex', justifyContent: 'center' }}>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    padding: '0.55rem 1.1rem',
                    borderRadius: '999px',
                    border: '1px solid rgba(107, 32, 58, 0.28)',
                    background: 'rgba(107, 32, 58, 0.06)',
                    color: '#5b283a',
                    fontSize: '0.84rem',
                  }}
                >
                  <MailOpen size={14} />
                  <span>{siteContent.letter.closeButtonLabel}</span>
                </button>
              </div>
            </motion.article>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
