import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { RotateCcw, Sparkles, Mail, Image as ImageIcon } from 'lucide-react';
import { siteContent } from '../content/siteContent';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  color: string;
  size: number;
}

interface FinalSurpriseSectionProps {
  onReadLetterAgain: () => void;
  onRevisitPhotos: () => void;
}

export const FinalSurpriseSection: React.FC<FinalSurpriseSectionProps> = ({
  onReadLetterAgain,
  onRevisitPhotos,
}) => {
  const [phase, setPhase] = useState<'idle' | 'counting' | 'celebrating' | 'quiet'>('idle');
  const [countdown, setCountdown] = useState<number>(10);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const startCountdown = () => {
    setCountdown(10);
    setPhase('counting');
  };

  // Sequential 10 -> 0 countdown with no skipped or duplicated digits
  useEffect(() => {
    if (phase !== 'counting') return;
    if (countdown <= 0) {
      const doneTimer = window.setTimeout(() => {
        setPhase('celebrating');
      }, 650);
      return () => window.clearTimeout(doneTimer);
    }

    const timer = window.setTimeout(() => {
      setCountdown((c) => c - 1);
    }, 850);

    return () => window.clearTimeout(timer);
  }, [phase, countdown]);

  // Transition from fireworks to quiet starry ending after ~7 seconds
  useEffect(() => {
    if (phase !== 'celebrating') return;
    const quietTimer = window.setTimeout(() => {
      setPhase('quiet');
    }, 7500);
    return () => window.clearTimeout(quietTimer);
  }, [phase]);

  // Custom canvas fireworks + golden confetti
  useEffect(() => {
    if (phase !== 'celebrating' || prefersReducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let width = canvas.clientWidth;
    let height = canvas.clientHeight;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const palette = ['#f2d8a7', '#d9b87c', '#e7a4b6', '#fff5e4', '#ffd27d'];
    const particles: Particle[] = [];

    const spawnBurst = (cx: number, cy: number) => {
      const count = 48;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.18;
        const speed = Math.random() * 4.2 + 1.6;
        particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          decay: Math.random() * 0.012 + 0.01,
          color: palette[Math.floor(Math.random() * palette.length)],
          size: Math.random() * 2.5 + 1.2,
        });
      }
    };

    // Initial celebratory bursts
    spawnBurst(width * 0.3, height * 0.34);
    spawnBurst(width * 0.7, height * 0.3);
    spawnBurst(width * 0.5, height * 0.24);

    let frame = 0;
    const tick = () => {
      frame++;
      ctx.clearRect(0, 0, width, height);

      if (frame % 42 === 0) {
        spawnBurst(width * (0.2 + Math.random() * 0.6), height * (0.18 + Math.random() * 0.35));
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.035; // gentle gravity
        p.vx *= 0.988;
        p.alpha -= p.decay;

        if (p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      animId = requestAnimationFrame(tick);
    };

    animId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animId);
    };
  }, [phase, prefersReducedMotion]);

  return (
    <section
      id="final-surprise"
      aria-labelledby="final-heading"
      style={{
        position: 'relative',
        minHeight: '85vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 'clamp(4.5rem, 9vw, 8rem) 1.5rem',
        textAlign: 'center',
        overflow: 'hidden',
      }}
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
          zIndex: 1,
        }}
      />

      <div style={{ position: 'relative', zIndex: 2, maxWidth: 760, width: '100%' }}>
        <AnimatePresence mode="wait">
          {phase === 'idle' && (
            <motion.div
              key="idle"
              initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              <p className="section-eyebrow">{siteContent.finalSurprise.eyebrow}</p>
              <h2 id="final-heading" className="section-heading" style={{ marginInline: 'auto' }}>
                {siteContent.finalSurprise.heading}
              </h2>
              <p
                className="section-subheading"
                style={{ marginInline: 'auto', marginBottom: '2.5rem' }}
              >
                {siteContent.finalSurprise.subheading}
              </p>
              <button type="button" className="btn-gold" onClick={startCountdown}>
                <Sparkles size={16} color="#f2d8a7" />
                <span>{siteContent.finalSurprise.startButton}</span>
              </button>
            </motion.div>
          )}

          {phase === 'counting' && (
            <motion.div
              key="counting"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              aria-live="polite"
            >
              <p className="section-eyebrow">Counting down to 2027</p>
              <motion.div
                key={countdown}
                initial={{ scale: prefersReducedMotion ? 1 : 0.72, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: prefersReducedMotion ? 0.01 : 0.32 }}
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: 'clamp(5.5rem, 18vw, 10.5rem)',
                  fontWeight: 500,
                  lineHeight: 1,
                  color: 'var(--gold-bright)',
                  textShadow: '0 0 48px rgba(242, 216, 167, 0.45)',
                }}
              >
                {countdown}
              </motion.div>
            </motion.div>
          )}

          {(phase === 'celebrating' || phase === 'quiet') && (
            <motion.div
              key="celebration"
              initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: prefersReducedMotion ? 0.01 : 0.9 }}
            >
              {/* Golden 2027 light-trail SVG */}
              <svg
                viewBox="0 0 360 110"
                aria-label="2027"
                style={{
                  width: 'min(320px, 75vw)',
                  height: 'auto',
                  marginInline: 'auto',
                  marginBottom: '0.75rem',
                  display: 'block',
                }}
              >
                <defs>
                  <linearGradient id="goldTrail" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#d9b87c" />
                    <stop offset="50%" stopColor="#fff3d6" />
                    <stop offset="100%" stopColor="#e7a4b6" />
                  </linearGradient>
                </defs>
                <motion.text
                  x="50%"
                  y="78%"
                  textAnchor="middle"
                  fill="none"
                  stroke="url(#goldTrail)"
                  strokeWidth="2"
                  style={{
                    fontFamily: 'Cormorant Garamond, Georgia, serif',
                    fontSize: '86px',
                    fontWeight: 600,
                    letterSpacing: '0.08em',
                  }}
                  initial={{ strokeDasharray: 400, strokeDashoffset: prefersReducedMotion ? 0 : 400 }}
                  animate={{ strokeDashoffset: 0 }}
                  transition={{ duration: prefersReducedMotion ? 0.01 : 1.8, ease: 'easeInOut' }}
                >
                  2027
                </motion.text>
              </svg>

              <p
                style={{
                  fontSize: '0.82rem',
                  letterSpacing: '0.24em',
                  textTransform: 'uppercase',
                  color: 'var(--gold)',
                  margin: '0 0 1.25rem',
                }}
              >
                2026 → 2027
              </p>

              <h2
                id="final-heading"
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: 'clamp(2.4rem, 6vw, 4.2rem)',
                  fontWeight: 500,
                  margin: '0 0 0.9rem',
                  color: 'var(--ivory)',
                }}
              >
                {siteContent.finalSurprise.celebrationTitle}
              </h2>

              <p
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontStyle: 'italic',
                  fontSize: 'clamp(1.2rem, 2.3vw, 1.55rem)',
                  color: 'var(--gold-bright)',
                  margin: '0 0 0.85rem',
                }}
              >
                {siteContent.finalSurprise.celebrationSubtitle}
              </p>

              <p
                style={{
                  fontSize: 'clamp(1rem, 1.5vw, 1.12rem)',
                  color: 'var(--ivory-soft)',
                  maxWidth: '52ch',
                  marginInline: 'auto',
                  marginBottom: '2.25rem',
                }}
              >
                {siteContent.finalSurprise.celebrationLine}
              </p>

              {/* Quiet Ending block */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: phase === 'quiet' ? 1 : 0.88 }}
                transition={{ duration: 1.2 }}
                style={{
                  marginTop: '2.5rem',
                  padding: 'clamp(1.6rem, 4vw, 2.6rem)',
                  borderRadius: '22px',
                  background: 'rgba(14, 10, 17, 0.72)',
                  border: '1px solid rgba(217, 184, 124, 0.25)',
                  backdropFilter: 'blur(12px)',
                  maxWidth: 640,
                  marginInline: 'auto',
                }}
              >
                <p
                  style={{
                    margin: '0 0 1rem',
                    fontSize: '1.05rem',
                    lineHeight: 1.85,
                    color: 'var(--ivory)',
                  }}
                >
                  {siteContent.quietEnding.message}
                </p>
                <p
                  style={{
                    margin: '0 0 1.25rem',
                    fontSize: '0.95rem',
                    lineHeight: 1.75,
                    color: 'var(--ivory-muted)',
                  }}
                >
                  {siteContent.quietEnding.reassurance}
                </p>
                <p
                  style={{
                    margin: '0 0 0.45rem',
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1.45rem',
                    color: 'var(--gold-bright)',
                  }}
                >
                  {siteContent.quietEnding.wishLine}
                </p>
                <p
                  style={{
                    margin: '0 0 0.2rem',
                    fontFamily: 'var(--font-serif)',
                    fontStyle: 'italic',
                    color: 'var(--ivory-soft)',
                  }}
                >
                  {siteContent.quietEnding.closing}
                </p>
                <p
                  style={{
                    margin: 0,
                    fontFamily: 'var(--font-hand)',
                    fontSize: '2rem',
                    color: 'var(--rose)',
                  }}
                >
                  {siteContent.quietEnding.signature}
                </p>
              </motion.div>

              <div
                style={{
                  marginTop: '2.25rem',
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'center',
                  gap: '0.85rem',
                }}
              >
                <button type="button" className="btn-gold" onClick={startCountdown}>
                  <RotateCcw size={15} />
                  <span>{siteContent.finalSurprise.replayButton}</span>
                </button>
                <button type="button" className="btn-ghost" onClick={onReadLetterAgain}>
                  <Mail size={15} />
                  <span>{siteContent.quietEnding.readLetterAgain}</span>
                </button>
                <button type="button" className="btn-ghost" onClick={onRevisitPhotos}>
                  <ImageIcon size={15} />
                  <span>{siteContent.quietEnding.revisitPhotos}</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
