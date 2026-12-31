import React, { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { siteContent } from '../content/siteContent';

export const MusicToggle: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [usingSynth, setUsingSynth] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const synthCtxRef = useRef<AudioContext | null>(null);
  const synthNodesRef = useRef<{ stop: () => void } | null>(null);

  useEffect(() => {
    return () => {
      audioRef.current?.pause();
      synthNodesRef.current?.stop();
      if (synthCtxRef.current && synthCtxRef.current.state !== 'closed') {
        synthCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  const startGentleSynth = () => {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = synthCtxRef.current || new AudioCtx();
    synthCtxRef.current = ctx;
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }

    const master = ctx.createGain();
    master.gain.setValueAtTime(0.001, ctx.currentTime);
    master.gain.exponentialRampToValueAtTime(0.045, ctx.currentTime + 2.2);
    master.connect(ctx.destination);

    // Warm Cmaj9 ambient pad frequencies
    const freqs = [261.63, 329.63, 392.0, 493.88];
    const oscs = freqs.map((f) => {
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      osc.type = 'sine';
      osc.frequency.value = f;
      filter.type = 'lowpass';
      filter.frequency.value = 650;
      osc.connect(filter);
      filter.connect(master);
      osc.start();
      return osc;
    });

    synthNodesRef.current = {
      stop: () => {
        try {
          master.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.6);
          setTimeout(() => {
            oscs.forEach((o) => {
              try {
                o.stop();
              } catch {
                // ignore already stopped
              }
            });
          }, 650);
        } catch {
          // ignore cleanup errors
        }
      },
    };
    setUsingSynth(true);
    setIsPlaying(true);
  };

  const toggleMusic = async () => {
    if (isPlaying) {
      audioRef.current?.pause();
      synthNodesRef.current?.stop();
      synthNodesRef.current = null;
      setIsPlaying(false);
      return;
    }

    if (!audioRef.current) {
      audioRef.current = new Audio(siteContent.audio.src);
      audioRef.current.loop = true;
      audioRef.current.volume = 0.45;
    }

    try {
      await audioRef.current.play();
      setUsingSynth(false);
      setIsPlaying(true);
    } catch {
      // No local MP3 supplied yet; fall back to gentle Web Audio pad after user gesture
      startGentleSynth();
    }
  };

  return (
    <button
      type="button"
      onClick={toggleMusic}
      aria-label={isPlaying ? 'Pause ambient music' : 'Play ambient music'}
      title={
        isPlaying
          ? usingSynth
            ? 'Playing soft ambient pad (add public/audio/ambient.mp3 for your own track)'
            : 'Pause music'
          : 'Play ambient music'
      }
      style={{
        position: 'fixed',
        top: '1.15rem',
        right: '1.15rem',
        zIndex: 50,
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.45rem',
        padding: '0.55rem 0.95rem',
        borderRadius: '999px',
        border: '1px solid rgba(217, 184, 124, 0.35)',
        background: 'rgba(14, 10, 17, 0.72)',
        backdropFilter: 'blur(12px)',
        color: isPlaying ? '#f2d8a7' : '#cfc4b7',
        fontSize: '0.8rem',
        boxShadow: '0 6px 24px rgba(0,0,0,0.35)',
      }}
    >
      {isPlaying ? <Volume2 size={15} /> : <VolumeX size={15} />}
      <span>{isPlaying ? 'Music On' : siteContent.audio.label}</span>
    </button>
  );
};
