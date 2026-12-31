import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Sparkles, ChevronDown } from 'lucide-react';
import { siteContent, GratitudeItem } from '../content/siteContent';

export const GratitudeSection: React.FC = () => {
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({
    'g-1': true,
  });
  const prefersReducedMotion = useReducedMotion();

  const toggleCard = (id: string) => {
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const allRevealed = siteContent.gratitude.cards.every((c) => revealedIds[c.id]);

  const toggleAll = () => {
    if (allRevealed) {
      setRevealedIds({ 'g-1': true });
    } else {
      const next: Record<string, boolean> = {};
      siteContent.gratitude.cards.forEach((c) => {
        next[c.id] = true;
      });
      setRevealedIds(next);
    }
  };

  const photoCards = siteContent.gratitude.cards.filter((c) => Boolean(c.photoSrc));
  const textCards = siteContent.gratitude.cards.filter((c) => !c.photoSrc);

  const renderCard = (card: GratitudeItem, index: number) => {
    const isOpen = !!revealedIds[card.id];
    return (
      <motion.div
        key={card.id}
        initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{
          duration: prefersReducedMotion ? 0.01 : 0.6,
          delay: prefersReducedMotion ? 0 : (index % 4) * 0.07,
        }}
        style={{
          background: isOpen
            ? 'linear-gradient(155deg, rgba(44, 21, 35, 0.88), rgba(20, 13, 21, 0.92))'
            : 'var(--bg-card)',
          border: isOpen
            ? '1px solid rgba(217, 184, 124, 0.45)'
            : '1px solid var(--border-subtle)',
          borderRadius: '18px',
          overflow: 'hidden',
          transition: 'border-color 0.3s ease, background 0.3s ease',
          boxShadow: '0 14px 36px rgba(0,0,0,0.3)',
        }}
      >
        {card.photoSrc && (
          <div
            style={{
              aspectRatio: '4 / 5',
              width: '100%',
              overflow: 'hidden',
              background: '#120c14',
              borderBottom: '1px solid rgba(217, 184, 124, 0.14)',
            }}
          >
            <img
              src={encodeURI(card.photoSrc)}
              alt={card.photoAlt || card.title}
              loading="lazy"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: card.photoPosition || 'center 25%',
              }}
            />
          </div>
        )}

        <button
          type="button"
          onClick={() => toggleCard(card.id)}
          aria-expanded={isOpen}
          style={{
            width: '100%',
            textAlign: 'left',
            background: 'transparent',
            border: 'none',
            padding: '1.35rem 1.4rem',
            color: 'var(--ivory)',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.55rem',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              width: '100%',
            }}
          >
            <span
              style={{
                fontSize: '0.72rem',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: 'var(--gold)',
              }}
            >
              {card.tag}
            </span>
            <ChevronDown
              size={16}
              color="#d9b87c"
              style={{
                transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                transition: 'transform 0.3s ease',
              }}
            />
          </div>

          <h3
            style={{
              margin: 0,
              fontFamily: 'var(--font-serif)',
              fontSize: '1.42rem',
              fontWeight: 500,
              lineHeight: 1.25,
              color: 'var(--ivory)',
            }}
          >
            {card.title}
          </h3>

          <AnimatePresence initial={false}>
            {isOpen ? (
              <motion.p
                key="content"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: prefersReducedMotion ? 0.01 : 0.35 }}
                style={{
                  margin: '0.35rem 0 0',
                  fontSize: '0.96rem',
                  color: 'var(--ivory-soft)',
                  lineHeight: 1.65,
                  overflow: 'hidden',
                }}
              >
                {card.message}
              </motion.p>
            ) : (
              <p
                style={{
                  margin: '0.2rem 0 0',
                  fontSize: '0.82rem',
                  color: 'rgba(231, 164, 182, 0.78)',
                }}
              >
                Tap to open this thank-you
              </p>
            )}
          </AnimatePresence>
        </button>
      </motion.div>
    );
  };

  return (
    <section id="gratitude" className="section-container" aria-labelledby="gratitude-heading">
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          gap: '1.25rem',
          marginBottom: '3rem',
        }}
      >
        <div>
          <p className="section-eyebrow">{siteContent.gratitude.eyebrow}</p>
          <h2 id="gratitude-heading" className="section-heading">
            {siteContent.gratitude.heading}
          </h2>
          <p className="section-subheading">{siteContent.gratitude.subheading}</p>
        </div>

        <button type="button" className="btn-ghost" onClick={toggleAll}>
          <Sparkles size={14} color="#d9b87c" />
          <span>{allRevealed ? 'Collapse cards' : 'Reveal all thank-yous'}</span>
        </button>
      </div>

      {/* Photo-paired gratitude cards */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 245px), 1fr))',
          gap: '1.4rem',
          alignItems: 'start',
          marginBottom: '1.4rem',
        }}
      >
        {photoCards.map((card, index) => renderCard(card, index))}
      </div>

      {/* Compact text gratitude cards */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 245px), 1fr))',
          gap: '1.4rem',
          alignItems: 'start',
        }}
      >
        {textCards.map((card, index) => renderCard(card, index + photoCards.length))}
      </div>
    </section>
  );
};
