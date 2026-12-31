import { useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { StarfieldBackground } from './components/StarfieldBackground';
import { MusicToggle } from './components/MusicToggle';
import { OpeningScene } from './components/OpeningScene';
import { TimelineSection } from './components/TimelineSection';
import { GratitudeSection } from './components/GratitudeSection';
import { ProudSection } from './components/ProudSection';
import { GallerySection } from './components/GallerySection';
import { LoveLetterSection } from './components/LoveLetterSection';
import { LittleNotesSection } from './components/LittleNotesSection';
import { Wish2027Section } from './components/Wish2027Section';
import { FinalSurpriseSection } from './components/FinalSurpriseSection';
import { PhotoItem } from './content/siteContent';

export function App() {
  const [hasEntered, setHasEntered] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState<PhotoItem | null>(null);

  const enterJourney = () => {
    setHasEntered(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div style={{ position: 'relative', minHeight: '100vh' }}>
        <div className="film-grain" aria-hidden="true" />
        <StarfieldBackground />
        <MusicToggle />

        <AnimatePresence mode="wait">
          {!hasEntered ? (
            <OpeningScene key="opening" onBegin={enterJourney} onSkip={enterJourney} />
          ) : (
            <motion.main
              key="main-experience"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.9 }}
              style={{ position: 'relative', zIndex: 2 }}
            >
              {/* Subtle top chapter nav */}
              <nav
                aria-label="Story chapters"
                style={{
                  position: 'sticky',
                  top: 0,
                  zIndex: 30,
                  display: 'flex',
                  justifyContent: 'center',
                  gap: '0.35rem',
                  flexWrap: 'wrap',
                  padding: '0.85rem 4.5rem 0.85rem 1rem',
                  background:
                    'linear-gradient(180deg, rgba(9, 8, 12, 0.88) 0%, rgba(9, 8, 12, 0) 100%)',
                  backdropFilter: 'blur(8px)',
                }}
              >
                {[
                  { id: 'timeline', label: '2026' },
                  { id: 'gratitude', label: 'Gratitude' },
                  { id: 'proud', label: 'Proud of You' },
                  { id: 'gallery', label: 'Photos' },
                  { id: 'letter', label: 'Letter' },
                  { id: 'little-notes', label: 'Notes' },
                  { id: 'wish-2027', label: '2027' },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollToSection(item.id)}
                    style={{
                      background: 'rgba(255, 255, 255, 0.04)',
                      border: '1px solid rgba(217, 184, 124, 0.16)',
                      borderRadius: '999px',
                      padding: '0.32rem 0.78rem',
                      fontSize: '0.75rem',
                      color: 'var(--ivory-muted)',
                      letterSpacing: '0.06em',
                    }}
                  >
                    {item.label}
                  </button>
                ))}
              </nav>

              <TimelineSection onSelectPhoto={(photo) => setSelectedPhoto(photo)} />
              <div className="hairline-divider" />
              <GratitudeSection />
              <div className="hairline-divider" />
              <ProudSection />
              <div className="hairline-divider" />
              <GallerySection
                externalSelectedPhoto={selectedPhoto}
                onClearExternalPhoto={() => setSelectedPhoto(null)}
              />
              <div className="hairline-divider" />
              <LoveLetterSection />
              <div className="hairline-divider" />
              <LittleNotesSection />
              <div className="hairline-divider" />
              <Wish2027Section />
              <div className="hairline-divider" />
              <FinalSurpriseSection
                onReadLetterAgain={() => scrollToSection('letter')}
                onRevisitPhotos={() => scrollToSection('gallery')}
              />
            </motion.main>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}

export default App;
