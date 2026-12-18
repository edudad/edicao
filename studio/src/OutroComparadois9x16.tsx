import React from 'react';
import {
  AbsoluteFill,
  Audio,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { loadFont } from '@remotion/google-fonts/Inter';
import { LIGHT, RADIUS } from './theme';
import outroWordsData from '../public/outros/outro_comparadois_9x16.words.json';

const { fontFamily } = loadFont('normal', {
  weights: ['400', '500', '600', '700', '800'],
  subsets: ['latin'],
});

interface WordItem {
  word: string;
  start: number;
  end: number;
}

const WORDS: WordItem[] = outroWordsData as WordItem[];

const CAPTION_GROUPS: WordItem[][] = [];
for (let i = 0; i < WORDS.length; i += 3) {
  CAPTION_GROUPS.push(WORDS.slice(i, i + 3));
}

const SyncedOutroCaptions: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const activeGroup = CAPTION_GROUPS.find((grp) => {
    const first = grp[0];
    const last = grp[grp.length - 1];
    return t >= first.start - 0.05 && t <= last.end + 0.3;
  });

  if (!activeGroup) return null;

  return (
    <div
      style={{
        position: 'absolute',
        top: 1690,
        left: 36,
        right: 36,
        transform: 'translateY(-50%)',
        display: 'flex',
        justifyContent: 'center',
        zIndex: 95,
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          backgroundColor: 'rgba(24, 27, 34, 0.94)',
          borderRadius: 24,
          padding: '15px 30px',
          display: 'inline-flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: '8px 18px',
          boxShadow: '0 14px 36px rgba(0,0,0,0.45)',
          border: '2px solid rgba(255,255,255,0.18)',
          maxWidth: '94%',
        }}
      >
        {activeGroup.map((w, idx) => {
          const isCurrent = t >= w.start - 0.04 && t <= w.end + 0.06;
          return (
            <span
              key={idx}
              style={{
                fontFamily,
                fontSize: 40,
                fontWeight: 800,
                lineHeight: 1.15,
                letterSpacing: '-0.02em',
                color: isCurrent ? '#4da3ff' : '#ffffff',
                transform: isCurrent ? 'scale(1.06)' : 'scale(1)',
                display: 'inline-block',
              }}
            >
              {w.word}
            </span>
          );
        })}
      </div>
    </div>
  );
};

export const OutroComparadois9x16: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const t = frame / fps;

  const cardSpring = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 130 },
  });
  const cardScale = interpolate(cardSpring, [0, 1], [0.9, 1]);
  const cardOpacity = interpolate(frame, [0, 10], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Gentle emphasis pulse on the URL pill when "comparadois.com.br" is spoken (~4.4s)
  const ctaPulse =
    t >= 4.35 && t <= 6.35
      ? 1 + 0.045 * Math.sin(((t - 4.35) / 1.0) * Math.PI)
      : 1;

  // Subtle ambient glow movement
  const glowX = interpolate(frame, [0, durationInFrames], [-80, 80]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: LIGHT.heroBg,
        fontFamily,
        overflow: 'hidden',
      }}
    >
      <Audio src={staticFile('outros/outro_comparadois_9x16.mp3')} />

      {/* Subtle brand radial highlight */}
      <div
        style={{
          position: 'absolute',
          inset: -120,
          background:
            'radial-gradient(circle at 50% 35%, rgba(0, 113, 227, 0.45) 0%, rgba(11, 74, 148, 0) 65%)',
          transform: `translateX(${glowX}px)`,
        }}
      />

      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          padding: '120px 56px 260px 56px',
          opacity: cardOpacity,
        }}
      >
        <div
          style={{
            transform: `scale(${cardScale})`,
            backgroundColor: '#ffffff',
            borderRadius: RADIUS.xl,
            padding: '54px 44px',
            width: '100%',
            textAlign: 'center',
            boxShadow: '0 28px 70px rgba(0,0,0,0.35)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 14,
              marginBottom: 24,
            }}
          >
            <div
              style={{
                width: 58,
                height: 58,
                borderRadius: 15,
                backgroundColor: '#181b22',
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 800,
                fontSize: 25,
              }}
            >
              vs
            </div>
            <span
              style={{
                fontSize: 48,
                fontWeight: 800,
                color: LIGHT.ink,
                letterSpacing: '-0.03em',
              }}
            >
              Comparadois
            </span>
          </div>

          <div
            style={{
              fontSize: 52,
              fontWeight: 800,
              color: LIGHT.ink,
              lineHeight: 1.12,
              letterSpacing: '-0.03em',
              marginBottom: 20,
            }}
          >
            Compare dois produtos. Escolha com clareza.
          </div>

          <div
            style={{
              fontSize: 28,
              color: LIGHT.muted,
              marginBottom: 38,
              lineHeight: 1.4,
            }}
          >
            Celulares, notebooks, TVs e mais de 50 categorias lado a lado.
          </div>

          <div
            style={{
              transform: `scale(${ctaPulse})`,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 16,
              backgroundColor: LIGHT.dockBg,
              padding: '22px 38px',
              borderRadius: RADIUS.pill,
              boxShadow: '0 16px 36px rgba(0,0,0,0.25)',
            }}
          >
            <span
              style={{
                color: LIGHT.dockInk,
                fontSize: 30,
                fontWeight: 600,
              }}
            >
              Acesse:
            </span>
            <span
              style={{
                backgroundColor: LIGHT.dockCta,
                color: '#ffffff',
                padding: '10px 26px',
                borderRadius: RADIUS.pill,
                fontSize: 32,
                fontWeight: 800,
              }}
            >
              comparadois.com.br
            </span>
          </div>
        </div>
      </div>

      <SyncedOutroCaptions />
    </AbsoluteFill>
  );
};
