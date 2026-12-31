import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { siteContent, PhotoItem } from '../content/siteContent';

interface TimelineSectionProps {
  onSelectPhoto?: (photo: PhotoItem) => void;
}

export const TimelineSection: React.FC<TimelineSectionProps> = ({ onSelectPhoto }) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="timeline" className="section-container" aria-labelledby="timeline-heading">
      <motion.div
        initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        style={{ marginBottom: '3.25rem' }}
      >
        <p className="section-eyebrow">{siteContent.timeline.eyebrow}</p>
        <h2 id="timeline-heading" className="section-heading">
          {siteContent.timeline.heading}
        </h2>
        <p className="section-subheading">{siteContent.timeline.intro}</p>
      </motion.div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
          gap: '1.75rem',
          alignItems: 'start',
        }}
      >
        {siteContent.timeline.items.map((item, idx) => {
          const isOffset = idx % 2 === 1;
          return (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{
                duration: prefersReducedMotion ? 0.01 : 0.7,
                delay: prefersReducedMotion ? 0 : (idx % 3) * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={prefersReducedMotion ? undefined : { y: -6 }}
              style={{
                marginTop: isOffset ? 'clamp(0px, 2vw, 24px)' : 0,
                background: 'var(--bg-card)',
                border: '1px solid var(--border-subtle)',
                borderRadius: '18px',
                overflow: 'hidden',
                boxShadow: '0 18px 45px rgba(0, 0, 0, 0.38)',
                backdropFilter: 'blur(10px)',
              }}
            >
              <button
                type="button"
                onClick={() => onSelectPhoto?.(item)}
                aria-label={`View memory photo: ${item.caption}`}
                style={{
                  display: 'block',
                  width: '100%',
                  padding: 0,
                  border: 'none',
                  background: 'transparent',
                  textAlign: 'left',
                  overflow: 'hidden',
                  position: 'relative',
                }}
              >
                <div
                  style={{
                    aspectRatio: item.size === 'wide' ? '4 / 3' : '3 / 4',
                    overflow: 'hidden',
                    background: '#120c14',
                  }}
                >
                  <motion.img
                    src={encodeURI(item.src)}
                    alt={item.alt}
                    loading="lazy"
                    whileHover={prefersReducedMotion ? undefined : { scale: 1.04 }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                    }}
                  />
                </div>
              </button>

              <div style={{ padding: '1.2rem 1.35rem 1.35rem' }}>
                {item.note && (
                  <p
                    style={{
                      margin: '0 0 0.4rem',
                      fontSize: '0.72rem',
                      letterSpacing: '0.16em',
                      textTransform: 'uppercase',
                      color: 'var(--gold)',
                    }}
                  >
                    {item.note}
                  </p>
                )}
                <p
                  style={{
                    margin: 0,
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1.25rem',
                    lineHeight: 1.35,
                    color: 'var(--ivory)',
                  }}
                >
                  {item.caption}
                </p>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
};
