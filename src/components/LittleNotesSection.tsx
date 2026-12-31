import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Star, Sparkles } from 'lucide-react';
import { siteContent } from '../content/siteContent';

export const LittleNotesSection: React.FC = () => {
  const [openedIds, setOpenedIds] = useState<Record<string, boolean>>({
    'n-1': true,
    'n-2': true,
  });
  const prefersReducedMotion = useReducedMotion();

  const toggleNote = (id: string) => {
    setOpenedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const openAll = () => {
    const next: Record<string, boolean> = {};
    siteContent.littleNotesSection.notes.forEach((n) => {
      next[n.id] = true;
    });
    setOpenedIds(next);
  };

  return (
    <section
      id="little-notes"
      className="section-container"
      aria-labelledby="little-notes-heading"
    >
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          gap: '1.25rem',
          marginBottom: '2.75rem',
        }}
      >
        <div>
          <p className="section-eyebrow">{siteContent.littleNotesSection.eyebrow}</p>
          <h2 id="little-notes-heading" className="section-heading">
            {siteContent.littleNotesSection.heading}
          </h2>
          <p className="section-subheading">{siteContent.littleNotesSection.subheading}</p>
        </div>

        <button type="button" className="btn-ghost" onClick={openAll}>
          <Sparkles size={14} color="#d9b87c" />
          <span>Open all stars</span>
        </button>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 250px), 1fr))',
          gap: '1.15rem',
        }}
      >
        {siteContent.littleNotesSection.notes.map((note, idx) => {
          const isOpen = !!openedIds[note.id];
          const isPlayful = note.tone === 'playful';

          return (
            <motion.button
              key={note.id}
              type="button"
              onClick={() => toggleNote(note.id)}
              aria-expanded={isOpen}
              initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{
                duration: prefersReducedMotion ? 0.01 : 0.5,
                delay: prefersReducedMotion ? 0 : (idx % 4) * 0.06,
              }}
              whileHover={prefersReducedMotion ? undefined : { y: -4 }}
              style={{
                textAlign: 'left',
                padding: '1.3rem 1.35rem',
                borderRadius: '18px',
                border: isOpen
                  ? isPlayful
                    ? '1px solid rgba(231, 164, 182, 0.45)'
                    : '1px solid rgba(217, 184, 124, 0.45)'
                  : '1px solid rgba(217, 184, 124, 0.18)',
                background: isOpen
                  ? isPlayful
                    ? 'linear-gradient(155deg, rgba(48, 21, 36, 0.85), rgba(24, 13, 22, 0.92))'
                    : 'linear-gradient(155deg, rgba(36, 24, 29, 0.88), rgba(18, 13, 20, 0.92))'
                  : 'rgba(18, 12, 20, 0.65)',
                color: 'var(--ivory)',
                minHeight: '132px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '0.75rem',
                boxShadow: '0 12px 30px rgba(0,0,0,0.28)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  width: '100%',
                }}
              >
                <span
                  style={{
                    fontSize: '0.7rem',
                    letterSpacing: '0.16em',
                    textTransform: 'uppercase',
                    color: isPlayful ? 'var(--rose)' : 'var(--gold)',
                  }}
                >
                  {note.label}
                </span>
                <Star
                  size={15}
                  color={isPlayful ? '#e7a4b6' : '#f2d8a7'}
                  fill={isOpen ? (isPlayful ? '#e7a4b6' : '#f2d8a7') : 'transparent'}
                />
              </div>

              <AnimatePresence mode="wait" initial={false}>
                {isOpen ? (
                  <motion.p
                    key="open"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: prefersReducedMotion ? 0.01 : 0.25 }}
                    style={{
                      margin: 0,
                      fontFamily: 'var(--font-serif)',
                      fontSize: '1.22rem',
                      lineHeight: 1.42,
                      color: 'var(--ivory)',
                    }}
                  >
                    {note.message}
                  </motion.p>
                ) : (
                  <motion.p
                    key="closed"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: prefersReducedMotion ? 0.01 : 0.2 }}
                    style={{
                      margin: 0,
                      fontSize: '0.88rem',
                      color: 'var(--ivory-muted)',
                      fontStyle: 'italic',
                    }}
                  >
                    Tap this star to open a note...
                  </motion.p>
                )}
              </AnimatePresence>
            </motion.button>
          );
        })}
      </div>
    </section>
  );
};
