import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Easing,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { loadFont } from '@remotion/google-fonts/Inter';
import wordsDolphinVsTera from '../public/byd_dolphin_vs_vw_tera/voice_full.words.json';
import { RADIUS } from './theme';

const { fontFamily } = loadFont('normal', {
  weights: ['400', '500', '600', '700', '800', '900'],
  subsets: ['latin'],
});

interface WordItem {
  word: string;
  start: number;
  end: number;
}

const WORDS = wordsDolphinVsTera as WordItem[];
const DOLPHIN_IMG = 'byd_dolphin_vs_vw_tera/dolphin_mini.webp';
const TERA_IMG = 'byd_dolphin_vs_vw_tera/vw_tera.jpg';
const LOGO_IMG = 'brand/logo_comparadois.png';

const C = {
  bg: '#090f1a',
  card: '#111b2e',
  card2: '#16233a',
  blue: '#0071e3',
  blueLight: '#4da3ff',
  blueSoft: '#93c5fd',
  green: '#1d9b4a',
  greenBright: '#4ade80',
  orange: '#ff7a1a',
  white: '#ffffff',
  muted: '#94a3b8',
};

const KineticCaptions: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const groups: WordItem[][] = [];
  for (let i = 0; i < WORDS.length; i += 3) {
    groups.push(WORDS.slice(i, i + 3));
  }

  const activeGroup = groups.find((grp) => {
    const first = grp[0];
    const last = grp[grp.length - 1];
    return t >= first.start - 0.05 && t <= last.end + 0.2;
  });

  if (!activeGroup) return null;

  return (
    <div
      style={{
        position: 'absolute',
        top: 1475,
        left: 44,
        right: 44,
        transform: 'translateY(-50%)',
        display: 'flex',
        justifyContent: 'center',
        zIndex: 90,
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          backgroundColor: 'rgba(17, 27, 46, 0.92)',
          borderRadius: 24,
          padding: '15px 30px',
          display: 'inline-flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: '8px 15px',
          border: '2px solid rgba(77, 163, 255, 0.32)',
          boxShadow: '0 16px 40px rgba(0, 0, 0, 0.5)',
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
                fontSize: 42,
                fontWeight: 900,
                lineHeight: 1.12,
                letterSpacing: '-0.02em',
                color: isCurrent ? C.greenBright : '#ffffff',
                transform: isCurrent ? 'scale(1.07)' : 'scale(1)',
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

export const ShortsDolphinVsTeraMotion: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  // Scene boundaries synced tightly to Whisper timestamps
  // S1: 0.0 -> 7.7s (Hook: "Quanto custa rodar 1.000 km...")
  // S2: 7.7 -> 15.5s (Showroom reveal: BYD Dolphin Mini vs VW Tera)
  // S3: 15.5 -> 24.0s (Animated vertical bar chart + rolling R$ 489 vs R$ 138)
  // S4: 24.0 -> 37.5s (Savings -72% / R$ 351 + animated circular city km/l gauges at 31s)
  // S5: 37.5 -> 42.8s (Combustion on the road: 128 cv, 5 lugares, 350 L)
  // S6: 42.8 -> 49.57s (Final Electric Verdict + Electric vs Combustion CTA)
  const scene =
    t < 7.7 ? 1 : t < 15.5 ? 2 : t < 24.0 ? 3 : t < 37.5 ? 4 : t < 42.8 ? 5 : 6;

  const sceneStartSec = [0, 0, 7.7, 15.5, 24.0, 37.5, 42.8][scene];
  const localFrame = Math.max(0, Math.round((t - sceneStartSec) * fps));
  const localT = Math.max(0, t - sceneStartSec);

  // Subtle animated motion grid background
  const gridShift = (frame * 1.6) % 80;
  const glowPulse = 0.22 + Math.sin(frame / 18) * 0.06;

  // Reusable entrance spring
  const enter = spring({ frame: localFrame, fps, config: { damping: 14, stiffness: 150 } });
  const enter2 = spring({ frame: Math.max(0, localFrame - 8), fps, config: { damping: 14, stiffness: 150 } });
  const enter3 = spring({ frame: Math.max(0, localFrame - 16), fps, config: { damping: 14, stiffness: 150 } });

  return (
    <AbsoluteFill style={{ backgroundColor: C.bg, fontFamily, overflow: 'hidden' }}>
      <Audio src={staticFile('byd_dolphin_vs_vw_tera/voice_full.mp3')} />

      {/* ANIMATED DARK TECH TELEMETRY GRID BACKGROUND */}
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
        <defs>
          <pattern id="techGrid" width="80" height="80" patternUnits="userSpaceOnUse" patternTransform={`translate(0 ${gridShift})`}>
            <path d="M 80 0 L 0 0 0 80" fill="none" stroke="#4da3ff" strokeOpacity="0.08" strokeWidth="1.5" />
          </pattern>
        </defs>
        <rect width="1080" height="1920" fill="url(#techGrid)" />
        <circle cx="180" cy="340" r="340" fill="#0071e3" opacity={glowPulse} />
        <circle cx="920" cy="1480" r="360" fill={scene === 5 ? '#ff7a1a' : '#1d9b4a'} opacity={glowPulse * 0.85} />
      </svg>

      {/* PERSISTENT TOP BRAND PILL (SAFE ZONE: y >= 15% => top: 280 -> wait, top bar cleanly inside safe zone) */}
      <div
        style={{
          position: 'absolute',
          top: 290,
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'center',
          zIndex: 50,
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 12,
            backgroundColor: 'rgba(17, 27, 46, 0.88)',
            border: '2px solid rgba(77, 163, 255, 0.35)',
            padding: '10px 24px',
            borderRadius: RADIUS.pill,
          }}
        >
          <Img src={staticFile(LOGO_IMG)} style={{ width: 32, height: 32, borderRadius: 8 }} />
          <span style={{ fontSize: 22, fontWeight: 900, color: '#ffffff', letterSpacing: '0.02em' }}>
            comparadois.com.br
          </span>
        </div>
      </div>

      {/* ===================================================================
       * SCENE 1: KINETIC HOOK (0.0s - 7.7s)
       * =================================================================== */}
      {scene === 1 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            padding: '380px 56px 460px 56px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 32,
          }}
        >
          {/* Animated Odometer Counter: 0 -> 1.000 KM */}
          <div
            style={{
              transform: `scale(${interpolate(enter, [0, 1], [0.8, 1])})`,
              opacity: enter,
              textAlign: 'center',
            }}
          >
            <div style={{ fontSize: 26, fontWeight: 800, color: C.blueLight, letterSpacing: '0.12em' }}>
              QUANTO CUSTA RODAR
            </div>
            <div
              style={{
                fontSize: 126,
                fontWeight: 900,
                color: '#ffffff',
                lineHeight: 0.96,
                letterSpacing: '-0.04em',
                marginTop: 8,
              }}
            >
              {Math.round(
                interpolate(frame, [6, 52], [0, 1000], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                  easing: Easing.out(Easing.cubic),
                }),
              ).toLocaleString('pt-BR')}{' '}
              <span style={{ color: C.greenBright, fontSize: 78 }}>KM</span>
            </div>
          </div>

          {/* Kinetic Electric vs Combustion Face-off Cards */}
          <div style={{ width: '100%', display: 'flex', alignItems: 'center', gap: 18, position: 'relative' }}>
            <div
              style={{
                flex: 1,
                backgroundColor: 'rgba(29,155,74,0.18)',
                border: `3px solid ${C.green}`,
                borderRadius: 30,
                padding: '32px 22px',
                textAlign: 'center',
                transform: `translateX(${interpolate(enter2, [0, 1], [-180, 0])}px)`,
                opacity: enter2,
              }}
            >
              <div style={{ fontSize: 56 }}>⚡</div>
              <div style={{ fontSize: 34, fontWeight: 900, color: '#ffffff', marginTop: 8 }}>ELÉTRICO</div>
              <div style={{ fontSize: 22, fontWeight: 800, color: C.greenBright, marginTop: 6 }}>BYD Dolphin Mini</div>
            </div>

            <div
              style={{
                width: 96,
                height: 96,
                borderRadius: 999,
                backgroundColor: C.bg,
                border: `4px solid ${C.blue}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                transform: `scale(${enter3})`,
                boxShadow: '0 0 36px rgba(0,113,227,0.55)',
              }}
            >
              <Img src={staticFile(LOGO_IMG)} style={{ width: 78, height: 78, borderRadius: 999 }} />
            </div>

            <div
              style={{
                flex: 1,
                backgroundColor: 'rgba(255,122,26,0.16)',
                border: `3px solid ${C.orange}`,
                borderRadius: 30,
                padding: '32px 22px',
                textAlign: 'center',
                transform: `translateX(${interpolate(enter2, [0, 1], [180, 0])}px)`,
                opacity: enter2,
              }}
            >
              <div style={{ fontSize: 56 }}>⛽</div>
              <div style={{ fontSize: 34, fontWeight: 900, color: '#ffffff', marginTop: 8 }}>COMBUSTÃO</div>
              <div style={{ fontSize: 22, fontWeight: 800, color: C.orange, marginTop: 6 }}>VW Tera Turbo</div>
            </div>
          </div>

          {/* Shock Banner Pops at 4.3s ("A diferença no bolso assusta!") */}
          <div
            style={{
              width: '100%',
              backgroundColor: C.orange,
              color: '#ffffff',
              borderRadius: 24,
              padding: '24px 32px',
              textAlign: 'center',
              fontSize: 36,
              fontWeight: 900,
              letterSpacing: '-0.02em',
              transform: `scale(${spring({ frame: Math.max(0, frame - 126), fps, config: { damping: 12, stiffness: 180 } })})`,
              boxShadow: '0 18px 44px rgba(255,122,26,0.35)',
            }}
          >
            ⚠️ A DIFERENÇA NO BOLSO ASSUSTA!
          </div>
        </div>
      )}

      {/* ===================================================================
       * SCENE 2: V04 SHOWROOM SPLIT REVEAL (7.7s - 15.5s)
       * =================================================================== */}
      {scene === 2 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            padding: '370px 44px 480px 44px',
            display: 'flex',
            flexDirection: 'column',
            gap: 24,
            justifyContent: 'center',
          }}
        >
          {/* Card 1: Dolphin Mini slides in from left */}
          <div
            style={{
              flex: 1,
              borderRadius: 32,
              overflow: 'hidden',
              position: 'relative',
              border: `3px solid ${C.green}`,
              transform: `translateX(${interpolate(enter, [0, 1], [-220, 0])}px)`,
              opacity: enter,
            }}
          >
            <Img
              src={staticFile(DOLPHIN_IMG)}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                transform: `scale(${interpolate(localT, [0, 7.8], [1.02, 1.12], { extrapolateRight: 'clamp' })})`,
              }}
            />
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(90deg, rgba(9,15,26,0.92) 0%, rgba(9,15,26,0.45) 52%, rgba(9,15,26,0.1) 100%)',
                padding: '32px 34px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div
                style={{
                  alignSelf: 'flex-start',
                  backgroundColor: C.green,
                  color: '#ffffff',
                  padding: '8px 20px',
                  borderRadius: RADIUS.pill,
                  fontSize: 22,
                  fontWeight: 900,
                }}
              >
                ⚡ 100% ELÉTRICO
              </div>
              <div>
                <div style={{ fontSize: 48, fontWeight: 900, color: '#ffffff', lineHeight: 1.02 }}>BYD Dolphin Mini</div>
                <div style={{ fontSize: 24, fontWeight: 700, color: C.greenBright, marginTop: 6 }}>
                  Bateria 38 kWh · 6 airbags · 5★ NCAP
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: VW Tera slides in from right (at 12.2s "contra o Volkswagen Tera...") */}
          <div
            style={{
              flex: 1,
              borderRadius: 32,
              overflow: 'hidden',
              position: 'relative',
              border: `3px solid ${C.orange}`,
              transform: `translateX(${interpolate(
                spring({ frame: Math.max(0, localFrame - 120), fps, config: { damping: 14, stiffness: 150 } }),
                [0, 1],
                [220, 0],
              )}px)`,
              opacity: spring({ frame: Math.max(0, localFrame - 120), fps, config: { damping: 14, stiffness: 150 } }),
            }}
          >
            <Img
              src={staticFile(TERA_IMG)}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                transform: `scale(${interpolate(localT, [4.0, 7.8], [1.02, 1.12], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })})`,
              }}
            />
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(90deg, rgba(9,15,26,0.92) 0%, rgba(9,15,26,0.45) 52%, rgba(9,15,26,0.1) 100%)',
                padding: '32px 34px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div
                style={{
                  alignSelf: 'flex-start',
                  backgroundColor: C.orange,
                  color: '#ffffff',
                  padding: '8px 20px',
                  borderRadius: RADIUS.pill,
                  fontSize: 22,
                  fontWeight: 900,
                }}
              >
                ⛽ COMBUSTÃO FLEX
              </div>
              <div>
                <div style={{ fontSize: 48, fontWeight: 900, color: '#ffffff', lineHeight: 1.02 }}>VW Tera 200 TSI</div>
                <div style={{ fontSize: 24, fontWeight: 700, color: C.orange, marginTop: 6 }}>
                  1.0 Turbo 128 cv · Câmbio 8 marchas
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================
       * SCENE 3: ANIMATED COST BAR CHART + ROLLING R$ COUNTERS (15.5s - 24.0s)
       * =================================================================== */}
      {scene === 3 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            padding: '370px 52px 480px 52px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ textAlign: 'center', opacity: enter }}>
            <div style={{ fontSize: 24, fontWeight: 800, color: C.blueLight, letterSpacing: '0.08em' }}>
              CUSTO REAL NA TABELA
            </div>
            <div style={{ fontSize: 56, fontWeight: 900, color: '#ffffff', lineHeight: 1.02, marginTop: 6 }}>
              Para rodar 1.000 km
            </div>
          </div>

          {/* Animated Vertical Bars */}
          <div
            style={{
              flex: 1,
              marginTop: 28,
              backgroundColor: C.card,
              border: '2px solid rgba(255,255,255,0.14)',
              borderRadius: 36,
              padding: '36px 42px',
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 44,
              alignItems: 'end',
            }}
          >
            {/* Tera Bar (fires at ~18.5s => localT 3.0s) */}
            {(() => {
              const teraProg = interpolate(localT, [2.6, 4.2], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
                easing: Easing.out(Easing.cubic),
              });
              const teraVal = Math.round(teraProg * 489);
              return (
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
                  <div style={{ width: 220, height: 140, borderRadius: 22, overflow: 'hidden', border: `3px solid ${C.orange}` }}>
                    <Img src={staticFile(TERA_IMG)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                  <div style={{ fontSize: 66, fontWeight: 900, color: C.orange, lineHeight: 1 }}>
                    R$ {teraVal}
                  </div>
                  <div
                    style={{
                      width: '100%',
                      height: Math.max(24, Math.round(teraProg * 420)),
                      backgroundColor: C.orange,
                      borderRadius: '26px 26px 12px 12px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#ffffff',
                      fontSize: 30,
                      fontWeight: 900,
                    }}
                  >
                    {teraProg > 0.5 ? 'COMBUSTÃO' : ''}
                  </div>
                  <div style={{ fontSize: 26, fontWeight: 900, color: '#ffffff' }}>VW Tera TSI</div>
                </div>
              );
            })()}

            {/* Dolphin Mini Bar (fires at ~21.2s => localT 5.7s) */}
            {(() => {
              const dolProg = interpolate(localT, [5.4, 7.0], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
                easing: Easing.out(Easing.cubic),
              });
              const dolVal = Math.round(dolProg * 138);
              return (
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
                  <div style={{ width: 220, height: 140, borderRadius: 22, overflow: 'hidden', border: `3px solid ${C.green}` }}>
                    <Img src={staticFile(DOLPHIN_IMG)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                  <div style={{ fontSize: 66, fontWeight: 900, color: C.greenBright, lineHeight: 1 }}>
                    R$ {dolVal}
                  </div>
                  <div
                    style={{
                      width: '100%',
                      height: Math.max(24, Math.round(dolProg * 120)),
                      backgroundColor: C.green,
                      borderRadius: '26px 26px 12px 12px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#ffffff',
                      fontSize: 26,
                      fontWeight: 900,
                    }}
                  >
                    {dolProg > 0.5 ? 'ELÉTRICO ⚡' : ''}
                  </div>
                  <div style={{ fontSize: 26, fontWeight: 900, color: '#ffffff' }}>Dolphin Mini</div>
                </div>
              );
            })()}
          </div>
        </div>
      )}

      {/* ===================================================================
       * SCENE 4: SAVINGS -72% + ANIMATED CITY CONSUMPTION GAUGES (24.0s - 37.5s)
       * =================================================================== */}
      {scene === 4 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            padding: '375px 48px 480px 48px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: 28,
          }}
        >
          {/* Top Big Savings Hero Card */}
          <div
            style={{
              background: 'linear-gradient(135deg, #0d2b1c 0%, #111b2e 100%)',
              border: `3.5px solid ${C.green}`,
              borderRadius: 34,
              padding: '34px 36px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              transform: `scale(${interpolate(enter, [0, 1], [0.88, 1])})`,
              boxShadow: '0 22px 54px rgba(29,155,74,0.28)',
            }}
          >
            <div>
              <div style={{ fontSize: 22, fontWeight: 800, color: C.greenBright, letterSpacing: '0.06em' }}>
                ECONOMIA A CADA 1.000 KM
              </div>
              <div style={{ fontSize: 88, fontWeight: 900, color: '#ffffff', lineHeight: 0.98, marginTop: 6 }}>
                R$ {Math.round(interpolate(localT, [0.2, 1.8], [0, 351], { extrapolateRight: 'clamp' }))}
              </div>
              <div style={{ fontSize: 24, fontWeight: 700, color: '#dcfce7', marginTop: 8 }}>
                Mais de 3,5× mais barato pra rodar!
              </div>
            </div>
            <div
              style={{
                width: 190,
                height: 190,
                borderRadius: 999,
                backgroundColor: C.green,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#ffffff',
                flexShrink: 0,
              }}
            >
              <div style={{ fontSize: 60, fontWeight: 900, lineHeight: 1 }}>-72%</div>
              <div style={{ fontSize: 18, fontWeight: 800, color: '#dcfce7' }}>NO BOLSO</div>
            </div>
          </div>

          {/* Circular Animated City Consumption Gauges (pop at 31.0s => localT 7.0s) */}
          {(() => {
            const gaugeSpring = spring({ frame: Math.max(0, localFrame - 205), fps, config: { damping: 14, stiffness: 140 } });
            const arcDolphin = interpolate(localT, [7.2, 9.5], [0, 365], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) });
            const arcTera = interpolate(localT, [9.5, 11.4], [0, 82], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) });
            return (
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: 22,
                  opacity: gaugeSpring,
                  transform: `translateY(${interpolate(gaugeSpring, [0, 1], [40, 0])}px)`,
                }}
              >
                {/* Electric Gauge */}
                <div
                  style={{
                    backgroundColor: C.card,
                    border: `2.5px solid ${C.green}`,
                    borderRadius: 30,
                    padding: '28px 20px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 12,
                  }}
                >
                  <div style={{ fontSize: 20, fontWeight: 800, color: C.greenBright }}>⚡ CONSUMO CIDADE</div>
                  <svg width="210" height="210" viewBox="0 0 210 210">
                    <circle cx="105" cy="105" r="82" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="18" />
                    <circle
                      cx="105"
                      cy="105"
                      r="82"
                      fill="none"
                      stroke={C.greenBright}
                      strokeWidth="18"
                      strokeLinecap="round"
                      strokeDasharray={`${arcDolphin} 515`}
                      transform="rotate(-90 105 105)"
                    />
                    <text x="105" y="102" textAnchor="middle" fill="#ffffff" fontSize="42" fontWeight="900" fontFamily="Inter, sans-serif">
                      65,5
                    </text>
                    <text x="105" y="132" textAnchor="middle" fill="#86efac" fontSize="20" fontWeight="800" fontFamily="Inter, sans-serif">
                      km/l equiv.
                    </text>
                  </svg>
                  <div style={{ fontSize: 25, fontWeight: 900, color: '#ffffff' }}>Dolphin Mini</div>
                </div>

                {/* Combustion Gauge */}
                <div
                  style={{
                    backgroundColor: C.card,
                    border: `2.5px solid ${C.orange}`,
                    borderRadius: 30,
                    padding: '28px 20px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 12,
                  }}
                >
                  <div style={{ fontSize: 20, fontWeight: 800, color: C.orange }}>⛽ CONSUMO CIDADE</div>
                  <svg width="210" height="210" viewBox="0 0 210 210">
                    <circle cx="105" cy="105" r="82" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="18" />
                    <circle
                      cx="105"
                      cy="105"
                      r="82"
                      fill="none"
                      stroke={C.orange}
                      strokeWidth="18"
                      strokeLinecap="round"
                      strokeDasharray={`${arcTera} 515`}
                      transform="rotate(-90 105 105)"
                    />
                    <text x="105" y="102" textAnchor="middle" fill="#ffffff" fontSize="42" fontWeight="900" fontFamily="Inter, sans-serif">
                      12,2
                    </text>
                    <text x="105" y="132" textAnchor="middle" fill="#fdba74" fontSize="20" fontWeight="800" fontFamily="Inter, sans-serif">
                      km/l flex
                    </text>
                  </svg>
                  <div style={{ fontSize: 25, fontWeight: 900, color: '#ffffff' }}>VW Tera TSI</div>
                </div>
              </div>
            );
          })()}
        </div>
      )}

      {/* ===================================================================
       * SCENE 5: COMBUSTION ADVANTAGES ON THE ROAD (37.5s - 42.8s)
       * =================================================================== */}
      {scene === 5 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            padding: '375px 48px 480px 48px',
            display: 'flex',
            flexDirection: 'column',
            gap: 24,
            justifyContent: 'center',
          }}
        >
          {/* Full-Bleed VW Tera Showroom Banner */}
          <div
            style={{
              height: 410,
              borderRadius: 34,
              overflow: 'hidden',
              position: 'relative',
              border: `3px solid ${C.orange}`,
              transform: `scale(${interpolate(enter, [0, 1], [0.94, 1])})`,
            }}
          >
            <Img
              src={staticFile(TERA_IMG)}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                transform: `scale(${interpolate(localT, [0, 5.3], [1.02, 1.14], { extrapolateRight: 'clamp' })})`,
              }}
            />
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(180deg, rgba(9,15,26,0.18) 0%, rgba(9,15,26,0.9) 100%)',
                padding: 32,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-end',
              }}
            >
              <div style={{ fontSize: 22, fontWeight: 900, color: C.orange, letterSpacing: '0.06em' }}>
                🛣️ VANTAGEM NA ESTRADA
              </div>
              <div style={{ fontSize: 48, fontWeight: 900, color: '#ffffff' }}>VW Tera High 200 TSI</div>
            </div>
          </div>

          {/* 3 Staggered Telemetry Cards synced to speech ("potência", "5 lugares", "porta-malas maior") */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {[
              { delay: 45, icon: '🏎️', title: 'Mais Potência', val: '128 cv · 0–100 em 9,8 s' },
              { delay: 92, icon: '👥', title: 'Mais Espaço', val: '5 lugares (vs 4 no Dolphin)' },
              { delay: 118, icon: '🧳', title: 'Porta-Malas Maior', val: '350 L (vs 230 L no Dolphin)' },
            ].map((item, idx) => {
              const sp = spring({ frame: Math.max(0, localFrame - item.delay), fps, config: { damping: 14, stiffness: 170 } });
              return (
                <div
                  key={idx}
                  style={{
                    backgroundColor: C.card,
                    border: `2.5px solid ${C.orange}`,
                    borderRadius: 24,
                    padding: '22px 28px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    opacity: sp,
                    transform: `translateX(${interpolate(sp, [0, 1], [-80, 0])}px)`,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                    <span style={{ fontSize: 38 }}>{item.icon}</span>
                    <span style={{ fontSize: 28, fontWeight: 900, color: '#ffffff' }}>{item.title}</span>
                  </div>
                  <span style={{ fontSize: 26, fontWeight: 900, color: C.orange }}>{item.val}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ===================================================================
       * SCENE 6: FINAL ELECTRIC VERDICT + CTA POLL (42.8s - 49.57s)
       * =================================================================== */}
      {scene === 6 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            padding: '375px 48px 480px 48px',
            display: 'flex',
            flexDirection: 'column',
            gap: 26,
            justifyContent: 'center',
          }}
        >
          {/* Winning Electric Spotlight */}
          <div
            style={{
              height: 450,
              borderRadius: 34,
              overflow: 'hidden',
              position: 'relative',
              border: `4px solid ${C.green}`,
              transform: `scale(${interpolate(enter, [0, 1], [0.92, 1])})`,
              boxShadow: '0 24px 60px rgba(29,155,74,0.34)',
            }}
          >
            <Img
              src={staticFile(DOLPHIN_IMG)}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                transform: `scale(${interpolate(localT, [0, 6.8], [1.02, 1.12], { extrapolateRight: 'clamp' })})`,
              }}
            />
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(180deg, rgba(9,15,26,0.2) 0%, rgba(9,15,26,0.92) 100%)',
                padding: 34,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-end',
              }}
            >
              <div style={{ fontSize: 24, fontWeight: 900, color: C.greenBright, letterSpacing: '0.06em' }}>
                🏆 PARA RODAR TODO DIA
              </div>
              <div style={{ fontSize: 54, fontWeight: 900, color: '#ffffff', lineHeight: 1.02 }}>
                Elétrico vence no bolso!
              </div>
              <div style={{ fontSize: 28, fontWeight: 800, color: '#dcfce7', marginTop: 8 }}>
                R$ 138 vs R$ 489 · Economia de 72%
              </div>
            </div>
          </div>

          {/* Interactive Poll CTA Cards */}
          <div
            style={{
              backgroundColor: C.card2,
              border: `2.5px solid ${C.blue}`,
              borderRadius: 30,
              padding: '28px 30px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 18,
              transform: `scale(${enter2})`,
            }}
          >
            <div style={{ fontSize: 34, fontWeight: 900, color: '#ffffff', textAlign: 'center' }}>
              E você, qual escolhe hoje? 👇
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18, width: '100%' }}>
              <div
                style={{
                  backgroundColor: C.green,
                  color: '#ffffff',
                  borderRadius: 20,
                  padding: '18px 20px',
                  textAlign: 'center',
                  fontSize: 28,
                  fontWeight: 900,
                }}
              >
                ⚡ ELÉTRICO
              </div>
              <div
                style={{
                  backgroundColor: C.orange,
                  color: '#ffffff',
                  borderRadius: 20,
                  padding: '18px 20px',
                  textAlign: 'center',
                  fontSize: 28,
                  fontWeight: 900,
                }}
              >
                ⛽ COMBUSTÃO
              </div>
            </div>
          </div>
        </div>
      )}

      <KineticCaptions />
    </AbsoluteFill>
  );
};
