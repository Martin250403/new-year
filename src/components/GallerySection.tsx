import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Expand } from 'lucide-react';
import { siteContent, PhotoItem } from '../content/siteContent';

interface GallerySectionProps {
  externalSelectedPhoto?: PhotoItem | null;
  onClearExternalPhoto?: () => void;
}

const CATEGORIES: Array<'All' | PhotoItem['category']> = [
  'All',
  '2026',
  'Trips',
  'Dates',
  'Playful',
];

export const GallerySection: React.FC<GallerySectionProps> = ({
  externalSelectedPhoto,
  onClearExternalPhoto,
}) => {
  const [activeCategory, setActiveCategory] = useState<'All' | PhotoItem['category']>('All');
  const [lightboxPhotos, setLightboxPhotos] = useState<PhotoItem[]>(siteContent.gallery.photos);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const filteredPhotos =
    activeCategory === 'All'
      ? siteContent.gallery.photos
      : siteContent.gallery.photos.filter((p) => p.category === activeCategory);

  useEffect(() => {
    if (!externalSelectedPhoto) return;
    const allAvailable = [...siteContent.timeline.items, ...siteContent.gallery.photos];
    const idx = allAvailable.findIndex((p) => p.id === externalSelectedPhoto.id);
    setLightboxPhotos(allAvailable);
    setLightboxIndex(idx >= 0 ? idx : 0);
  }, [externalSelectedPhoto]);

  const openLightbox = (index: number) => {
    setLightboxPhotos(filteredPhotos);
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
    onClearExternalPhoto?.();
  };

  const goPrev = () => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + lightboxPhotos.length) % lightboxPhotos.length
    );
  };

  const goNext = () => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % lightboxPhotos.length
    );
  };

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, lightboxPhotos.length]);

  const activePhoto = lightboxIndex !== null ? lightboxPhotos[lightboxIndex] : null;

  return (
    <section id="gallery" className="section-container" aria-labelledby="gallery-heading">
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          gap: '1.5rem',
          marginBottom: '2.5rem',
        }}
      >
        <div>
          <p className="section-eyebrow">{siteContent.gallery.eyebrow}</p>
          <h2 id="gallery-heading" className="section-heading">
            {siteContent.gallery.heading}
          </h2>
          <p className="section-subheading">{siteContent.gallery.subheading}</p>
        </div>

        <div
          role="tablist"
          aria-label="Filter photographs"
          style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}
        >
          {CATEGORIES.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setActiveCategory(cat)}
                style={{
                  padding: '0.45rem 1rem',
                  borderRadius: '999px',
                  border: active
                    ? '1px solid var(--gold-bright)'
                    : '1px solid rgba(246, 239, 230, 0.16)',
                  background: active ? 'rgba(217, 184, 124, 0.2)' : 'rgba(255,255,255,0.03)',
                  color: active ? 'var(--gold-bright)' : 'var(--ivory-muted)',
                  fontSize: '0.82rem',
                  transition: 'all 0.2s ease',
                }}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Responsive editorial collage grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 240px), 1fr))',
          gap: '1.15rem',
        }}
      >
        {filteredPhotos.map((photo, idx) => (
          <motion.figure
            key={photo.id}
            layout={!prefersReducedMotion}
            initial={{ opacity: 0, scale: prefersReducedMotion ? 1 : 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: prefersReducedMotion ? 0.01 : 0.5 }}
            style={{
              margin: 0,
              borderRadius: '16px',
              overflow: 'hidden',
              background: 'var(--bg-card)',
              border: '1px solid var(--border-subtle)',
              position: 'relative',
              boxShadow: '0 14px 35px rgba(0,0,0,0.34)',
            }}
          >
            <button
              type="button"
              onClick={() => openLightbox(idx)}
              aria-label={`Open full screen photo: ${photo.caption}`}
              style={{
                display: 'block',
                width: '100%',
                padding: 0,
                border: 'none',
                background: 'transparent',
                position: 'relative',
              }}
            >
              <div style={{ aspectRatio: '3 / 4', overflow: 'hidden', background: '#120c14' }}>
                <img
                  src={encodeURI(photo.src)}
                  alt={photo.alt}
                  loading="lazy"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                />
              </div>
              <span
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  top: '0.75rem',
                  right: '0.75rem',
                  width: 32,
                  height: 32,
                  borderRadius: '50%',
                  background: 'rgba(10, 8, 12, 0.65)',
                  border: '1px solid rgba(217, 184, 124, 0.35)',
                  display: 'grid',
                  placeItems: 'center',
                  color: '#f2d8a7',
                }}
              >
                <Expand size={14} />
              </span>
            </button>
            <figcaption
              style={{
                padding: '0.85rem 1rem',
                fontSize: '0.9rem',
                color: 'var(--ivory-soft)',
                lineHeight: 1.45,
              }}
            >
              {photo.caption}
            </figcaption>
          </motion.figure>
        ))}
      </div>

      {/* Cinematic Lightbox */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Full screen photograph viewer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0.01 : 0.28 }}
            onClick={closeLightbox}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 80,
              background: 'rgba(6, 5, 9, 0.94)',
              backdropFilter: 'blur(14px)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '1.5rem',
            }}
          >
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close photograph viewer"
              style={{
                position: 'absolute',
                top: '1.25rem',
                right: '1.25rem',
                width: 42,
                height: 42,
                borderRadius: '50%',
                border: '1px solid rgba(217, 184, 124, 0.4)',
                background: 'rgba(20, 14, 22, 0.85)',
                color: 'var(--ivory)',
                display: 'grid',
                placeItems: 'center',
              }}
            >
              <X size={18} />
            </button>

            <div
              onClick={(e) => e.stopPropagation()}
              style={{
                position: 'relative',
                maxWidth: 'min(900px, 92vw)',
                maxHeight: '82vh',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '1rem',
              }}
            >
              <img
                src={encodeURI(activePhoto.src)}
                alt={activePhoto.alt}
                style={{
                  maxHeight: '72vh',
                  maxWidth: '100%',
                  borderRadius: '14px',
                  objectFit: 'contain',
                  boxShadow: '0 24px 70px rgba(0,0,0,0.75)',
                  border: '1px solid rgba(217, 184, 124, 0.25)',
                }}
              />
              <p
                style={{
                  margin: 0,
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.35rem',
                  color: 'var(--ivory)',
                  textAlign: 'center',
                }}
              >
                {activePhoto.caption}
              </p>

              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous photo"
                  className="btn-ghost"
                >
                  <ChevronLeft size={16} />
                  <span>Previous</span>
                </button>
                <span style={{ fontSize: '0.82rem', color: 'var(--ivory-muted)' }}>
                  {(lightboxIndex ?? 0) + 1} / {lightboxPhotos.length}
                </span>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next photo"
                  className="btn-ghost"
                >
                  <span>Next</span>
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
