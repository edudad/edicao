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
import wordsWatch from '../public/apple_watch_vs_garmin/voice_full.words.json';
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

const WORDS = wordsWatch as WordItem[];
const APPLE_IMG = 'apple_watch_vs_garmin/apple_watch_s10.webp';
const GARMIN_IMG = 'apple_watch_vs_garmin/garmin_265.webp';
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

export const ShortsWatchMotion: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  // 6 Kinetic V04 Scenes synced to exact Whisper timestamps:
  // S1: 0.0 -> 7.9s (Hook: R$ 590 difference + battery surprise)
  // S2: 7.9 -> 19.5s (Showroom studio reveal + rolling prices R$ 3.197 vs R$ 2.607 -18%)
  // S3: 19.5 -> 31.4s (Battery shock: 18h vs 13 dias circular SVG gauges + Android & iOS)
  // S4: 31.4 -> 40.6s (Technical scoreboard 5 vs 2: Apple Watch 4 staggered advantages)
  // S5: 40.6 -> 46.9s (Cost-benefit winner: Garmin 8,4 vs Apple 7,6 circular rings)
  // S6: 46.9 -> 51.07s (Interactive Poll CTA: Tela Apple vs 13 dias Garmin)
  const scene =
    t < 7.9 ? 1 : t < 19.5 ? 2 : t < 31.4 ? 3 : t < 40.6 ? 4 : t < 46.9 ? 5 : 6;

  const sceneStartSec = [0, 0, 7.9, 19.5, 31.4, 40.6, 46.9][scene];
  const localFrame = Math.max(0, Math.round((t - sceneStartSec) * fps));
  const localT = Math.max(0, t - sceneStartSec);

  const gridShift = (frame * 1.6) % 80;
  const glowPulse = 0.22 + Math.sin(frame / 18) * 0.06;

  const enter = spring({ frame: localFrame, fps, config: { damping: 14, stiffness: 150 } });
  const enter2 = spring({ frame: Math.max(0, localFrame - 8), fps, config: { damping: 14, stiffness: 150 } });
  const enter3 = spring({ frame: Math.max(0, localFrame - 16), fps, config: { damping: 14, stiffness: 150 } });

  return (
    <AbsoluteFill style={{ backgroundColor: C.bg, fontFamily, overflow: 'hidden' }}>
      <Audio src={staticFile('apple_watch_vs_garmin/voice_full.mp3')} />

      {/* ANIMATED DARK TECH TELEMETRY GRID */}
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
        <defs>
          <pattern id="watchGrid" width="80" height="80" patternUnits="userSpaceOnUse" patternTransform={`translate(0 ${gridShift})`}>
            <path d="M 80 0 L 0 0 0 80" fill="none" stroke="#4da3ff" strokeOpacity="0.08" strokeWidth="1.5" />
          </pattern>
        </defs>
        <rect width="1080" height="1920" fill="url(#watchGrid)" />
        <circle cx="180" cy="340" r="340" fill="#0071e3" opacity={glowPulse} />
        <circle cx="920" cy="1480" r="360" fill={scene === 4 ? '#0071e3' : '#1d9b4a'} opacity={glowPulse * 0.85} />
      </svg>

      {/* PERSISTENT TOP BRAND PILL (SAFE ZONE) */}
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
            comparadois.com.br/smartwatch
          </span>
        </div>
      </div>

      {/* ===================================================================
       * SCENE 1: KINETIC HOOK — R$ 590 DIFFERENCE + BATTERY SHOCK (0 - 7.9s)
       * =================================================================== */}
      {scene === 1 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            padding: '380px 52px 460px 52px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 32,
          }}
        >
          <div style={{ textAlign: 'center', transform: `scale(${interpolate(enter, [0, 1], [0.82, 1])})`, opacity: enter }}>
            <div style={{ fontSize: 25, fontWeight: 800, color: C.blueLight, letterSpacing: '0.1em' }}>
              DIFERENÇA DE PREÇO
            </div>
            <div style={{ fontSize: 122, fontWeight: 900, color: '#ffffff', lineHeight: 0.96, letterSpacing: '-0.04em', marginTop: 6 }}>
              <span style={{ color: C.greenBright, fontSize: 78 }}>R$ </span>
              {Math.round(
                interpolate(frame, [52, 92], [0, 590], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                  easing: Easing.out(Easing.cubic),
                }),
              )}
            </div>
          </div>

          {/* Watch Cards Face-Off */}
          <div style={{ width: '100%', display: 'flex', alignItems: 'center', gap: 18 }}>
            <div
              style={{
                flex: 1,
                backgroundColor: 'rgba(0,113,227,0.16)',
                border: `3px solid ${C.blue}`,
                borderRadius: 30,
                padding: '28px 20px',
                textAlign: 'center',
                transform: `translateX(${interpolate(enter2, [0, 1], [-180, 0])}px)`,
                opacity: enter2,
              }}
            >
              <div style={{ fontSize: 54 }}>⌚</div>
              <div style={{ fontSize: 32, fontWeight: 900, color: '#ffffff', marginTop: 8 }}>APPLE WATCH</div>
              <div style={{ fontSize: 22, fontWeight: 800, color: C.blueSoft, marginTop: 4 }}>Series 10 · 46 mm</div>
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
                backgroundColor: 'rgba(29,155,74,0.18)',
                border: `3px solid ${C.green}`,
                borderRadius: 30,
                padding: '28px 20px',
                textAlign: 'center',
                transform: `translateX(${interpolate(enter2, [0, 1], [180, 0])}px)`,
                opacity: enter2,
              }}
            >
              <div style={{ fontSize: 54 }}>🏃</div>
              <div style={{ fontSize: 32, fontWeight: 900, color: '#ffffff', marginTop: 8 }}>GARMIN</div>
              <div style={{ fontSize: 22, fontWeight: 800, color: C.greenBright, marginTop: 4 }}>Forerunner 265</div>
            </div>
          </div>

          {/* Pops at 4.7s ("e a bateria vai te surpreender!") */}
          <div
            style={{
              width: '100%',
              backgroundColor: C.orange,
              color: '#ffffff',
              borderRadius: 24,
              padding: '24px 30px',
              textAlign: 'center',
              fontSize: 35,
              fontWeight: 900,
              transform: `scale(${spring({ frame: Math.max(0, frame - 138), fps, config: { damping: 12, stiffness: 180 } })})`,
              boxShadow: '0 18px 44px rgba(255,122,26,0.35)',
            }}
          >
            🔋 A BATERIA VAI TE SURPREENDER!
          </div>
        </div>
      )}

      {/* ===================================================================
       * SCENE 2: V04 SHOWROOM STUDIO REVEAL + PRICES (7.9s - 19.5s)
       * =================================================================== */}
      {scene === 2 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            padding: '375px 44px 480px 44px',
            display: 'flex',
            flexDirection: 'column',
            gap: 24,
            justifyContent: 'center',
          }}
        >
          {/* Apple Watch Showroom Studio Card */}
          <div
            style={{
              flex: 1,
              borderRadius: 32,
              border: `3px solid ${C.blue}`,
              background: 'linear-gradient(130deg, #111b2e 0%, #162540 100%)',
              padding: '28px 30px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 22,
              transform: `translateX(${interpolate(enter, [0, 1], [-220, 0])}px)`,
              opacity: enter,
            }}
          >
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div
                style={{
                  alignSelf: 'flex-start',
                  backgroundColor: C.blue,
                  color: '#ffffff',
                  padding: '7px 18px',
                  borderRadius: RADIUS.pill,
                  fontSize: 19,
                  fontWeight: 900,
                }}
              >
                ⌚ APPLE · 5 DE 7 SPECS
              </div>
              <div style={{ fontSize: 38, fontWeight: 900, color: '#ffffff', lineHeight: 1.04 }}>
                Apple Watch Series 10
              </div>
              <div style={{ fontSize: 64, fontWeight: 900, color: C.blueLight, lineHeight: 1 }}>
                R$ {Math.round(interpolate(localT, [2.4, 4.2], [0, 3197], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })).toLocaleString('pt-BR')}
              </div>
              <div style={{ fontSize: 20, fontWeight: 700, color: C.muted }}>46 mm · OLED LTPO3 · iOS</div>
            </div>
            <div
              style={{
                width: 260,
                height: 260,
                borderRadius: 26,
                backgroundColor: '#ffffff',
                padding: 18,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <Img src={staticFile(APPLE_IMG)} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
            </div>
          </div>

          {/* Garmin Showroom Studio Card (slides in at 13.0s => localFrame 150) */}
          {(() => {
            const spG = spring({ frame: Math.max(0, localFrame - 145), fps, config: { damping: 14, stiffness: 150 } });
            const badgePop = spring({ frame: Math.max(0, localFrame - 280), fps, config: { damping: 12, stiffness: 180 } });
            return (
              <div
                style={{
                  flex: 1,
                  borderRadius: 32,
                  border: `3.5px solid ${C.green}`,
                  background: 'linear-gradient(130deg, #0d2219 0%, #111b2e 100%)',
                  padding: '28px 30px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 22,
                  transform: `translateX(${interpolate(spG, [0, 1], [220, 0])}px)`,
                  opacity: spG,
                }}
              >
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <div
                    style={{
                      alignSelf: 'flex-start',
                      backgroundColor: C.green,
                      color: '#ffffff',
                      padding: '7px 18px',
                      borderRadius: RADIUS.pill,
                      fontSize: 19,
                      fontWeight: 900,
                      transform: `scale(${interpolate(badgePop, [0, 1], [0.95, 1.05])})`,
                    }}
                  >
                    🏆 18% MAIS BARATO · - R$ 590
                  </div>
                  <div style={{ fontSize: 38, fontWeight: 900, color: '#ffffff', lineHeight: 1.04 }}>
                    Garmin Forerunner 265
                  </div>
                  <div style={{ fontSize: 64, fontWeight: 900, color: C.greenBright, lineHeight: 1 }}>
                    R$ {Math.round(interpolate(localT, [7.2, 9.0], [0, 2607], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })).toLocaleString('pt-BR')}
                  </div>
                  <div style={{ fontSize: 20, fontWeight: 700, color: '#dcfce7' }}>AMOLED · GPS · Android e iOS</div>
                </div>
                <div
                  style={{
                    width: 260,
                    height: 260,
                    borderRadius: 26,
                    backgroundColor: '#ffffff',
                    padding: 18,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <Img src={staticFile(GARMIN_IMG)} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                </div>
              </div>
            );
          })()}
        </div>
      )}

      {/* ===================================================================
       * SCENE 3: BATTERY SHOCK — 18H VS 13 DIAS + ANDROID/IOS (19.5s - 31.4s)
       * =================================================================== */}
      {scene === 3 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            padding: '375px 48px 480px 48px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: 26,
          }}
        >
          <div style={{ textAlign: 'center', opacity: enter }}>
            <div style={{ fontSize: 24, fontWeight: 800, color: C.greenBright, letterSpacing: '0.08em' }}>
              AUTONOMIA DE BATERIA
            </div>
            <div style={{ fontSize: 52, fontWeight: 900, color: '#ffffff', lineHeight: 1.04, marginTop: 6 }}>
              18 horas vs 13 dias!
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 22 }}>
            {/* Apple Watch 18h Gauge */}
            {(() => {
              const arcA = interpolate(localT, [3.0, 5.5], [0, 48], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
                easing: Easing.out(Easing.cubic),
              });
              return (
                <div
                  style={{
                    backgroundColor: C.card,
                    border: `2.5px solid ${C.orange}`,
                    borderRadius: 32,
                    padding: '30px 20px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 14,
                    transform: `scale(${enter})`,
                  }}
                >
                  <div style={{ fontSize: 21, fontWeight: 900, color: C.orange }}>🔌 CARREGA TODO DIA</div>
                  <svg width="240" height="240" viewBox="0 0 240 240">
                    <circle cx="120" cy="120" r="94" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="20" />
                    <circle
                      cx="120"
                      cy="120"
                      r="94"
                      fill="none"
                      stroke={C.orange}
                      strokeWidth="20"
                      strokeLinecap="round"
                      strokeDasharray={`${arcA} 590`}
                      transform="rotate(-90 120 120)"
                    />
                    <text x="120" y="114" textAnchor="middle" fill="#ffffff" fontSize="54" fontWeight="900" fontFamily="Inter, sans-serif">
                      18 h
                    </text>
                    <text x="120" y="148" textAnchor="middle" fill="#fdba74" fontSize="22" fontWeight="800" fontFamily="Inter, sans-serif">
                      0,75 dia
                    </text>
                  </svg>
                  <div style={{ fontSize: 26, fontWeight: 900, color: '#ffffff' }}>Apple Watch 10</div>
                </div>
              );
            })()}

            {/* Garmin 13 dias Gauge */}
            {(() => {
              const arcG = interpolate(localT, [7.0, 9.2], [0, 550], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
                easing: Easing.out(Easing.cubic),
              });
              return (
                <div
                  style={{
                    background: 'linear-gradient(160deg, #0d2b1c 0%, #111b2e 100%)',
                    border: `3.5px solid ${C.green}`,
                    borderRadius: 32,
                    padding: '30px 20px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 14,
                    transform: `scale(${enter2})`,
                    boxShadow: '0 20px 50px rgba(29,155,74,0.28)',
                  }}
                >
                  <div style={{ fontSize: 21, fontWeight: 900, color: C.greenBright }}>🔋 17× MAIS BATERIA</div>
                  <svg width="240" height="240" viewBox="0 0 240 240">
                    <circle cx="120" cy="120" r="94" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="20" />
                    <circle
                      cx="120"
                      cy="120"
                      r="94"
                      fill="none"
                      stroke={C.greenBright}
                      strokeWidth="20"
                      strokeLinecap="round"
                      strokeDasharray={`${arcG} 590`}
                      transform="rotate(-90 120 120)"
                    />
                    <text x="120" y="114" textAnchor="middle" fill="#ffffff" fontSize="54" fontWeight="900" fontFamily="Inter, sans-serif">
                      13
                    </text>
                    <text x="120" y="148" textAnchor="middle" fill="#86efac" fontSize="24" fontWeight="900" fontFamily="Inter, sans-serif">
                      DIAS
                    </text>
                  </svg>
                  <div style={{ fontSize: 26, fontWeight: 900, color: '#ffffff' }}>Garmin 265</div>
                </div>
              );
            })()}
          </div>

          {/* Compatibility Pill pops at 29.2s => localFrame 290 */}
          <div
            style={{
              backgroundColor: C.blue,
              color: '#ffffff',
              borderRadius: 24,
              padding: '20px 24px',
              textAlign: 'center',
              fontSize: 26,
              fontWeight: 900,
              transform: `scale(${spring({ frame: Math.max(0, localFrame - 285), fps, config: { damping: 12, stiffness: 180 } })})`,
            }}
          >
            ✓ Garmin funciona em Android e iPhone · 30 esportes!
          </div>
        </div>
      )}

      {/* ===================================================================
       * SCENE 4: TECHNICAL SCOREBOARD 5 vs 2 — APPLE WATCH WINS (31.4s - 40.6s)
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
            gap: 20,
          }}
        >
          {/* Scoreboard Bar */}
          <div
            style={{
              backgroundColor: C.card,
              border: `2.5px solid ${C.blue}`,
              borderRadius: 28,
              padding: '24px 28px',
              opacity: enter,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <span style={{ fontSize: 22, fontWeight: 900, color: C.blueSoft }}>PLACAR TÉCNICO (7 ITENS)</span>
              <span style={{ fontSize: 26, fontWeight: 900, color: '#ffffff' }}>Apple 5 × 2 Garmin</span>
            </div>
            <div style={{ display: 'flex', height: 22, borderRadius: 11, overflow: 'hidden', backgroundColor: '#1e293b' }}>
              <div style={{ width: `${interpolate(localT, [0.2, 1.4], [10, 71], { extrapolateRight: 'clamp' })}%`, backgroundColor: C.blue }} />
              <div style={{ flex: 1, backgroundColor: C.green }} />
            </div>
          </div>

          {/* 4 Staggered Apple Watch Technical Highlights synced to narration */}
          {[
            { delay: 105, icon: '☀️', title: 'Tela Maior + 2× Brilho', val: '1,96" · 2.000 nits' },
            { delay: 165, icon: '❤️', title: 'Eletrocardiograma', val: 'ECG integrado ✓' },
            { delay: 205, icon: '⚡', title: 'Recarga Mais Rápida', val: '60 min (vs 90 min)' },
            { delay: 240, icon: '🪶', title: 'Corpo Mais Leve', val: '36,4 g (vs 47 g)' },
          ].map((item, idx) => {
            const sp = spring({ frame: Math.max(0, localFrame - item.delay), fps, config: { damping: 14, stiffness: 170 } });
            return (
              <div
                key={idx}
                style={{
                  backgroundColor: C.card2,
                  border: `2px solid ${C.blue}`,
                  borderRadius: 24,
                  padding: '22px 26px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  opacity: sp,
                  transform: `translateX(${interpolate(sp, [0, 1], [-80, 0])}px)`,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <span style={{ fontSize: 34 }}>{item.icon}</span>
                  <span style={{ fontSize: 27, fontWeight: 900, color: '#ffffff' }}>{item.title}</span>
                </div>
                <span style={{ fontSize: 25, fontWeight: 900, color: C.blueLight }}>{item.val}</span>
              </div>
            );
          })}
        </div>
      )}

      {/* ===================================================================
       * SCENE 5: COST-BENEFIT WINNER — 8,4 vs 7,6 (40.6s - 46.9s)
       * =================================================================== */}
      {scene === 5 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            padding: '375px 48px 480px 48px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: 26,
          }}
        >
          <div style={{ textAlign: 'center', opacity: enter }}>
            <div style={{ fontSize: 24, fontWeight: 800, color: C.greenBright, letterSpacing: '0.08em' }}>
              NOTA DE CUSTO-BENEFÍCIO
            </div>
            <div style={{ fontSize: 50, fontWeight: 900, color: '#ffffff', lineHeight: 1.05, marginTop: 6 }}>
              Garmin leva a melhor! 🏆
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 22 }}>
            {/* Garmin 8,4 Winner */}
            <div
              style={{
                background: 'linear-gradient(160deg, #0d2b1c 0%, #111b2e 100%)',
                border: `4px solid ${C.green}`,
                borderRadius: 34,
                padding: '34px 22px',
                textAlign: 'center',
                transform: `scale(${enter})`,
                boxShadow: '0 22px 54px rgba(29,155,74,0.3)',
              }}
            >
              <div style={{ fontSize: 22, fontWeight: 900, color: C.greenBright }}>🏆 VENCEDOR</div>
              <div style={{ fontSize: 102, fontWeight: 900, color: '#ffffff', lineHeight: 1.05, marginTop: 10 }}>
                8,4
              </div>
              <div style={{ fontSize: 24, fontWeight: 800, color: '#86efac', marginTop: 10 }}>de 10</div>
              <div style={{ fontSize: 26, fontWeight: 900, color: '#ffffff', marginTop: 16 }}>Garmin 265</div>
              <div style={{ fontSize: 22, fontWeight: 800, color: C.greenBright, marginTop: 4 }}>R$ 2.607 (-18%)</div>
            </div>

            {/* Apple Watch 7,6 */}
            <div
              style={{
                backgroundColor: C.card,
                border: `2.5px solid ${C.blue}`,
                borderRadius: 34,
                padding: '34px 22px',
                textAlign: 'center',
                transform: `scale(${enter2})`,
              }}
            >
              <div style={{ fontSize: 22, fontWeight: 900, color: C.blueSoft }}>5/7 SPECS</div>
              <div style={{ fontSize: 102, fontWeight: 900, color: '#cbd5e1', lineHeight: 1.05, marginTop: 10 }}>
                7,6
              </div>
              <div style={{ fontSize: 24, fontWeight: 800, color: C.muted, marginTop: 10 }}>de 10</div>
              <div style={{ fontSize: 26, fontWeight: 900, color: '#ffffff', marginTop: 16 }}>Apple Watch 10</div>
              <div style={{ fontSize: 22, fontWeight: 800, color: C.blueLight, marginTop: 4 }}>R$ 3.197</div>
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================
       * SCENE 6: INTERACTIVE POLL CTA (46.9s - 51.07s)
       * =================================================================== */}
      {scene === 6 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            padding: '375px 48px 480px 48px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: 26,
          }}
        >
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 22 }}>
            <div
              style={{
                backgroundColor: '#ffffff',
                borderRadius: 30,
                border: `4px solid ${C.blue}`,
                height: 350,
                padding: 24,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transform: `scale(${enter})`,
              }}
            >
              <Img src={staticFile(APPLE_IMG)} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
            </div>
            <div
              style={{
                backgroundColor: '#ffffff',
                borderRadius: 30,
                border: `4px solid ${C.green}`,
                height: 350,
                padding: 24,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transform: `scale(${enter2})`,
              }}
            >
              <Img src={staticFile(GARMIN_IMG)} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
            </div>
          </div>

          <div
            style={{
              backgroundColor: C.card2,
              border: `2.5px solid ${C.blue}`,
              borderRadius: 30,
              padding: '28px 28px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 18,
              transform: `scale(${enter})`,
            }}
          >
            <div style={{ fontSize: 34, fontWeight: 900, color: '#ffffff', textAlign: 'center' }}>
              Qual você prefere no pulso? 👇
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, width: '100%' }}>
              <div
                style={{
                  backgroundColor: C.blue,
                  color: '#ffffff',
                  borderRadius: 20,
                  padding: '18px 16px',
                  textAlign: 'center',
                  fontSize: 26,
                  fontWeight: 900,
                }}
              >
                ⌚ TELA APPLE
              </div>
              <div
                style={{
                  backgroundColor: C.green,
                  color: '#ffffff',
                  borderRadius: 20,
                  padding: '18px 16px',
                  textAlign: 'center',
                  fontSize: 26,
                  fontWeight: 900,
                }}
              >
                🔋 13 DIAS GARMIN
              </div>
            </div>
          </div>
        </div>
      )}

      <KineticCaptions />
    </AbsoluteFill>
  );
};
